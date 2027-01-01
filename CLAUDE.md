# 抽一站，去走走（Pixel_Train_Travel）— 給 Claude 的專案說明

## 溝通規則
- 一律用繁體中文（臺灣）回覆，包含長時間工作後的總結。一律寫「臺灣」「臺北」「臺鐵」。
- 使用者是柏翰，會用手機截圖回報問題（三星手機，寬 360px）。

## 部署
GitHub Pages：<https://roysph1013.github.io/Pixel_Train_Travel/>（branch `main`、根目錄）。沒有建置工具、沒有框架，檔案直接就是網站。

## 檔案
- `index.html` 版面與樣式；`app.js` 主程式（篩選、抽站、火車、故事框、蓋章、收集冊、安裝、備份）
- `st.js` 車站資料：`[站名, 英文, 縣市, 鄉鎮, 區域0-3, 大站, 地圖x, 地圖y, 緯度, 經度, 每日班次, 車站代碼]`，`ED` 是相鄰車站
- `places.js` 每站的場景設定與一句介紹；`scene.js` 畫場景；`pixel.js` 地圖、小人、時段判斷
- `tunes.js` 25 首曲子的譜；`sound.js` 合成器與音效；`talk.js` 旅人臺詞；`facts.js` 由時刻表算出的小檔案
- `stories.js` 查證後寫好的車站故事（一次做三站，進度在 `docs/車站故事進度.md`，用 `tools/add_stories.py` 加入）；沒寫到的站才用 `web.js` 找
- `bag.js` 抽到站後選三張車票的過場、背包、說明書 `RULES`（兩版共用；規則改了要一起改說明書）
- `data/` 車站資料庫：`stations-db.json`（240 站，含故事、來源、備用資料）和 `station-stories.csv`（Excel 可開）由 `tools/build_db.mjs` 產生，不要手改；`data/notes.txt` 放查到但沒寫成故事的資料。**要用車站資料先查這裡，有就不要重新上網查**
- `tale.js` 收集冊的車站故事書（三版共用）：封面、翻頁動畫、自動排版。蓋過章才能打開；沒抽過也沒去過的車站是問號，不能看故事也不能進車站頁
- `game.js` 火車大富翁的規則、任務與機會命運卡
- `web.js` 維基百科與 OpenStreetMap；`route.js` 轉乘規劃
- `trains.json`、`trains-meta.json` 由 `tools/update_trains.py` 產生，不要手改

## 改版流程
1. 版本號改兩處：`app.js` 的 `APP_VERSION`（同時在 `CHANGELOG` 最前面加一行）、`sw.js` 的 `CACHE`。
2. `README.md` 的版本紀錄加一行。新增檔案時要加進 `sw.js` 的 `FILES`。
3. commit 訊息用中文。

## 使用者確認過的設計
- 像素露營旅行風、簡約柔和，像在玩掌機遊戲；**不能用寶可夢的角色或素材**。第一版的大橘色塊被嫌俗。
- 天色看手機時間，不看深色模式。旅人閒聊在畫面裡的小對話框，站名下面那格只講車站故事。
- 所有文字都用像素字（俐方體），不要混一般字型。
- 每首曲子要聽得出不同。臺詞要多變、不重複，也不能在半夜講白天的事。

## 測試
用 Playwright 在 320／360／412 px 三種寬度檢查，文字不能超出框，全部 240 站的場景都要畫得出來。
