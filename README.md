# 靈墟萬妖錄

線上遊玩：https://yehchenhsuan.github.io/lingxu-pwa/ （手機開啟後可「加入主畫面」安裝）

全十回完整開放：從「第一回　青嵐初醒」到「第十回　天柱重立」。

手機直式 PWA 修仙收服 RPG。機制致敬仙劍式章回劇情、煉妖合成、收服夥伴與「系統宿主」修仙網文；世界觀、角色、妖靈與劇情全部原創。

## 怎麼玩
- 本機執行：在上層資料夾執行 `python -m http.server 5180 --directory lingxu`，用瀏覽器開 `http://localhost:5180`。
- 安裝成 App：部署到 HTTPS 網址後，手機瀏覽器選「加入主畫面／安裝應用程式」；可離線遊玩。
- 本機測試離線與安裝：網址加 `?sw=1`（localhost 預設停用 Service Worker 避免快取舊檔）。

## 系統一覽
| 系統 | 位置 |
|---|---|
| 探索（點「探索」遇敵、撿道具、觸發事件） | 竹霧林、赤岩谷、浮雲棧道 |
| 1 對 1 回合戰鬥、五行相剋、換將、丹藥 | 戰鬥畫面 |
| 收服（血越少越好抓，封靈符／上品封靈符） | 戰鬥「道具」 |
| 太初煉妖鼎（兩隻煉成一隻，六條隱藏配方） | 下方「夥伴」→ 煉妖鼎 |
| 境界修為（練氣一～九層 → 築基 → 金丹）、宿主任務 | 下方「修煉」、上方任務追蹤條 |
| 世界地圖與傳送 | 下方「地圖」 |
| 萬靈錄圖鑑、隊伍與靈寵袋、煉妖鼎 | 下方「夥伴」分頁 |
| 背包、商店、藥鋪 | 下方「背包」、據點 NPC |
| 自動存檔（localStorage） | 戰鬥後、換場、煉妖後 |

## 專案結構
- `docs/GDD.md` 設計、`docs/STORY.md` 世界觀與十回大綱、`docs/INTERFACES.md` 模組介面
- `data/` 妖靈、技能、配方、境界、道具、區域、任務、劇本
- `js/logic/` 純邏輯（可在 node 測試）、`js/engine.js` 繪圖輸入音效、`js/main.js` 場景與介面
- `assets/raw/` AI 原圖（不需部署）、`assets/img/` 遊戲用 WebP
- `tools/`：`test.mjs` 邏輯與平衡測試、`build_assets.py` 素材轉檔＋產生 sw.js、`art_batch.py` 批次出圖、`playbot.js` 自動通關機器人

## 常用指令
```
node tools/test.mjs                 # 邏輯、平衡、舊存檔遷移、章節資料完整性（35 項）
node tools/sim_campaign.mjs 7       # 全劇情模擬：新遊戲一路打到第十回
node tools/sim_bosses.mjs           # 各回首領勝率
node tools/gen_campaign.mjs         # 由企劃產生第三～十回資料
python tools/build_assets.py        # raw → WebP、PWA 圖示、更新 sw.js 快取清單與版本
```
部署時只需要：`index.html`、`manifest.webmanifest`、`sw.js`、`js/`、`data/`、`assets/img/`、`assets/audio/`、`icons/`。
