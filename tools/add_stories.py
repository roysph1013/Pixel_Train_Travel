#!/usr/bin/env python3
"""把一批查證好的車站故事加進 stories.js，並更新進度表、版本號。

用法：python3 tools/add_stories.py 新故事.txt
格式同 stories.js：「#站名」一行，之後每行「老|內容|網址」「冷|內容|網址」「文|內容」。
任何一行格式不對就整批不寫入。
"""
import json, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
read = lambda p: (ROOT / p).read_text(encoding="utf-8")
write = lambda p, s: (ROOT / p).write_text(s, encoding="utf-8")


def parse(text):
    out = {}
    for block in re.split(r"(?m)^#", text)[1:]:
        name, *rows = block.strip().split("\n")
        out[name.strip()] = [r.split("|") for r in rows if r.strip()]
    return out


def main():
    new_text = pathlib.Path(sys.argv[1]).read_text(encoding="utf-8").strip()
    new, js = parse(new_text), read("stories.js")
    a, b = js.index("of `") + 4, js.index("\n`.split(")
    old = parse(js[a:b])
    t = read("st.js")
    county = {r[0]: r[2] for r in json.loads(t[t.index("["):t.index("];") + 1]) if r[10]}
    err, seen = [], {r[1] for v in old.values() for r in v}
    for n, rows in new.items():
        if n not in county or n in old:
            err.append(f"站名不對或已經寫過：{n}")
        for r in rows:
            if r[0] not in "老冷文" or len(r) != (2 if r[0] == "文" else 3) or (r[0] != "文" and not r[2].startswith("http")):
                err.append(f"{n} 格式不對：{'|'.join(r)[:40]}")
            elif r[1] in seen or len(r[1]) > 50 or re.search(r"台(?=[灣北中南東鐵])|[`$\\]", r[1]):
                err.append(f"{n} 重複、太長或用字不對：{r[1][:40]}")
            seen.add(r[1])
    if err or not new:
        raise SystemExit("\n".join(err) or "沒有內容")
    write("stories.js", js[:b] + "\n" + new_text + js[b:])
    done = {**old, **new}

    doc = read("docs/車站故事進度.md")
    table = doc.index("| 批次 | 車站 |")
    rest = [(i, [x.split("（")[0] for x in r.split("、")]) for i, r in re.findall(r"\| (\d+) \| (.+?) \|\n", doc[table:])]
    rest = [(i, [x for x in q if x not in done]) for i, q in rest]
    rest = [(i, q) for i, q in rest if q]
    left = sum(len(q) for _, q in rest)
    assert left + len(done) == len(county), (left, len(done), len(county))
    doc = re.sub(r"已完成 \d+ 站，還有 \d+ 站，分 \d+ 批", f"已完成 {len(done)} 站，還有 {left} 站，分 {len(rest)} 批", doc)
    table = doc.index("| 批次 | 車站 |")
    top, mid = doc.index("| 車站 | 縣市 | 則數 |"), doc.index("## 接下來")
    doc = (doc[:top] + "| 車站 | 縣市 | 則數 |\n| --- | --- | --- |\n"
           + "".join(f"| {n} | {county[n]} | {len(v)} |\n" for n, v in done.items()) + "\n" + doc[mid:table]
           + "| 批次 | 車站 |\n| --- | --- |\n"
           + "".join(f"| {i} | {'、'.join(f'{x}（{county[x][:2]}）' for x in q)} |\n" for i, q in rest))
    write("docs/車站故事進度.md", doc)

    app = read("app.js")
    ver = re.search(r"APP_VERSION='([\d.]+)'", app).group(1)
    v = ver.split(".")
    nv = ".".join(v[:2] + [str(int(v[2]) + 1)])
    note = f"有專屬故事的車站增加到 {len(done)} 站，這次加了{'、'.join(new)}。"
    # 故事更新只留最新一條，更新紀錄才不會太長
    app = re.sub(r"\['[\d.]+','有專屬故事的車站[^\]]*\],", "", app).replace(f"APP_VERSION='{ver}',CHANGELOG=[", f"APP_VERSION='{nv}',CHANGELOG=[['{nv}','{note}'],")
    write("app.js", app)
    write("sw.js", read("sw.js").replace("v" + ver, "v" + nv))
    md = re.sub(r"- \*\*[\d.]+\*\*：有專屬故事的車站[^\n]*\n", "", read("README.md"))
    write("README.md", re.sub(r"(## 版本紀錄\n\n)", lambda m: m.group(1) + f"- **{nv}**：{note}\n", md))
    subprocess.run(["node", str(ROOT / "tools/build_db.mjs")], check=True)
    print(nv, {n: len(v) for n, v in new.items()}, f"完成 {len(done)}，剩 {left}")
    if rest:
        print("下一批：", "、".join(rest[0][1]))


if __name__ == "__main__":
    main()
