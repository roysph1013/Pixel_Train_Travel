#!/usr/bin/env python3
"""抓臺鐵開放資料未來 7 天的時刻表，轉成 trains.json。

由 GitHub Actions 每天執行。任何一步不對勁就直接失敗、不覆蓋舊檔，App 會繼續用上一份。
也可以離線測試：python3 tools/update_trains.py --local 資料夾（裡面放 YYYYMMDD.json）
"""
import collections, datetime, json, pathlib, re, ssl, sys, time, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
HOST = "https://ods.trc.com.tw"
LIST = HOST + "/tra-ods-web/ods/download/dataResource/railway_schedule/JSON/list"
NAMES = ["區間車", "區間快", "普悠瑪", "自強3000", "自強", "莒光"]
# 車種代碼 → 種類；觀光列車、試運轉等不在表內的一律略過
TYPES = {"1131": 0, "1132": 1, "1107": 2, "1102": 4, "110G": 3, "110H": 3, "1101": 4, "1108": 4,
         "110A": 4, "1109": 4, "110F": 4, "110K": 4, "110M": 4, "1110": 5, "1111": 5}


def get(url):
    for n in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 station-trip"})
            with urllib.request.urlopen(req, timeout=90, context=ssl.create_default_context()) as r:
                return r.read().decode("utf-8-sig")
        except Exception as e:  # noqa: BLE001
            print("重試", n + 1, url[-40:], e, file=sys.stderr)
            time.sleep(8 * (n + 1))
    raise SystemExit("下載失敗：" + url)


def stations():
    text = (ROOT / "st.js").read_text(encoding="utf-8")
    rows = json.loads(text[text.index("["):text.index("];") + 1])
    return {r[11]: i for i, r in enumerate(rows)}, rows


def minutes(s):
    return int(s[:2]) * 60 + int(s[3:5])


def convert(days, idx):
    """days: [(date, 官方 JSON)]，回傳壓縮後的列車清單"""
    trains, unknown, skipped = {}, collections.Counter(), collections.Counter()
    for date, data in days:
        bit = 1 << (date.isoweekday() % 7)  # 0 = 星期日，和網頁一致
        for t in data["TrainInfos"]:
            kind = TYPES.get(t["CarClass"])
            if kind is None:
                skipped[t["CarClass"]] += 1
                continue
            stops, last = [], 0
            for x in sorted(t["TimeInfos"], key=lambda x: int(x["Order"])):
                i = idx.get(x["Station"])
                if i is None:
                    unknown[x["Station"]] += 1
                    continue
                a, b = minutes(x["ARRTime"]), minutes(x["DEPTime"])
                while a < last - 60:
                    a += 1440
                while b < a:
                    b += 1440
                last = b
                stops += [i, a, b]
            if len(stops) > 5:
                k = (t["Train"], kind, tuple(stops))
                trains[k] = trains.get(k, 0) | bit
    out = []
    for (no, kind, s), mask in trains.items():
        row, p = [], 0
        for q in range(0, len(s), 3):
            row += [s[q], s[q + 1] - p, s[q + 2] - s[q + 1]]
            p = s[q + 2]
        out.append([no, kind, mask] + row)
    return out, unknown, skipped


def main():
    idx, rows = stations()
    today = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=8)).date()
    if len(sys.argv) > 2 and sys.argv[1] == "--local":
        files = sorted(pathlib.Path(sys.argv[2]).glob("*.json"))
        days = [(datetime.datetime.strptime(f.stem, "%Y%m%d").date(), json.loads(f.read_text(encoding="utf-8-sig"))) for f in files]
    else:
        page = get(LIST)
        links = dict((d, h) for h, d in re.findall(r'href="([^"]*exceptionDataResource/[0-9a-f]+)"[^>]*>\s*(\d{8})\.json', page))
        want = [today + datetime.timedelta(days=n) for n in range(7)]
        miss = [d.isoformat() for d in want if d.strftime("%Y%m%d") not in links]
        if miss:
            raise SystemExit("清單裡缺少日期：" + "、".join(miss))
        days = []
        for d in want:
            h = links[d.strftime("%Y%m%d")]
            days.append((d, json.loads(get(h if h.startswith("http") else HOST + h))))
    if len(days) != 7:
        raise SystemExit("需要剛好 7 天的資料")
    for d, j in days:
        if len(j.get("TrainInfos", [])) < 600:
            raise SystemExit(f"{d} 只有 {len(j.get('TrainInfos', []))} 班車，資料不完整")
    out, unknown, skipped = convert(days, idx)
    served = {x for r in out for x in r[3::3]}
    if len(out) < 800 or len(served) < 225:
        raise SystemExit(f"結果不合理：{len(out)} 班、{len(served)} 站")
    print(f"{days[0][0]}～{days[-1][0]}：{len(out)} 班，{len(served)} 站有車")
    if unknown:
        print("不認得的車站代碼（可能有新站，要更新 st.js 和 places.js）：", dict(unknown))
    if skipped:
        print("略過的車種：", dict(skipped))
    q = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":"))
    out.sort(key=lambda r: (r[0].zfill(5), r[2]))
    (ROOT / "trains.json").write_text("[\n" + ",\n".join(map(q, out)) + "\n]\n", encoding="utf-8")
    meta = {"from": days[0][0].isoformat(), "to": days[-1][0].isoformat(), "updated": today.isoformat(), "trains": len(out), "exact": True}
    (ROOT / "trains-meta.json").write_text(json.dumps(meta, ensure_ascii=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
