# 靈墟萬妖錄（試玩版・第一回「青嵐初醒」）

手機直式 PWA 修仙收服 RPG。機制致敬仙劍式章回劇情、煉妖合成、收服夥伴與「系統宿主」修仙網文；世界觀、角色、妖靈與劇情全部原創。

## 怎麼玩
- 本機試玩：在上層資料夾執行 `python -m http.server 5180 --directory lingxu`，用瀏覽器開 `http://localhost:5180`。
- 安裝成 App：部署到 HTTPS 網址後，手機瀏覽器選「加入主畫面／安裝應用程式」；可離線遊玩。
- 本機測試離線與安裝：網址加 `?sw=1`（localhost 預設停用 Service Worker 避免快取舊檔）。

## 系統一覽
| 系統 | 位置 |
|---|---|
| 探索（點「探索」遇敵、撿道具、觸發事件） | 竹霧林、赤岩谷 |
| 1 對 1 回合戰鬥、五行相剋、換將、丹藥 | 戰鬥畫面 |
| 收服（血越少越好抓，封靈符／上品封靈符） | 戰鬥「收服」 |
| 太初煉妖鼎（兩隻煉成一隻，四條隱藏配方） | 下方「煉妖鼎」 |
| 境界修為（練氣一～九層 → 築基）、宿主任務 | 下方「系統」 |
| 萬靈錄圖鑑、隊伍與靈寵袋、背包、商店、藥鋪 | 下方選單、青嵐鎮 |
| 自動存檔（localStorage） | 戰鬥後、換場、煉妖後 |

## 專案結構
- `docs/GDD.md` 設計、`docs/STORY.md` 世界觀與十回大綱、`docs/INTERFACES.md` 模組介面
- `data/` 妖靈、技能、配方、境界、道具、區域、任務、劇本
- `js/logic/` 純邏輯（可在 node 測試）、`js/engine.js` 繪圖輸入音效、`js/main.js` 場景與介面
- `assets/raw/` AI 原圖（不需部署）、`assets/img/` 遊戲用 WebP
- `tools/`：`test.mjs` 邏輯與平衡測試、`build_assets.py` 素材轉檔＋產生 sw.js、`art_batch.py` 批次出圖、`playbot.js` 自動通關機器人

## 常用指令
```
node tools/test.mjs                 # 邏輯、平衡模擬
python tools/build_assets.py        # raw → WebP、PWA 圖示、更新 sw.js 快取清單與版本
```
部署時只需要：`index.html`、`manifest.webmanifest`、`sw.js`、`js/`、`data/`、`assets/img/`、`assets/audio/`、`icons/`。
