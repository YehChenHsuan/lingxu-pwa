# 多模型分工紀錄（2026-11-28）

| 任務 | 擔任角色 | 引擎／模型 | 模式 | 產出 | 狀態 |
|---|---|---|---|---|---|
| 總監：GDD、介面契約、數值資料、引擎與畫面、整合與實測 | 主控（lead） | Claude Opus 5.5（本 session） | write | `docs/GDD.md`、`docs/INTERFACES.md`、`data/monsters.js`、`data/skills.js`、`data/world.js`、`js/engine.js`、`js/main.js`、PWA 外殼、工具 | 完成 |
| 遊戲系統程式（戰鬥、收服、煉妖、境界、任務、探索、存檔）＋ node 測試 | 系統工程師 | Claude Sonnet 子代理 | write（限 `js/logic/*`、`tools/test.mjs`） | 8 個純邏輯模組、22 項測試 | 完成；lead 依建議調整平衡 |
| 世界觀、角色、十回大綱、第一回全腳本 | 編劇 | Claude Sonnet 子代理 | write（限 `docs/STORY.md`、`data/story.js`） | 24 個場景 | 完成 |
| 免費音樂／音效授權調查 | 音訊研究員 | Claude Sonnet 子代理（WebSearch） | read，只寫報告 | `artifacts/reports/music.md` | 完成；下載待使用者同意 |
| 角色、妖靈、煉妖鼎 17 張透明素材 | 角色美術 | Codex（gpt-image，經 sprite-gen；主角定稿後以 `--ref` 保持風格） | write（`assets/raw/`） | PNG＋原始檔 | 完成（見 ASSETS.md） |
| 4 張直式場景背景 | 場景美術 | Antigravity `gemini-3.8-flash-medium` | write（`assets/raw/`） | PNG | 完成 |
| 跨廠商程式審查 | 審查員 | Codex（預設模型，read-only） | read | `artifacts/reports/review-logic-codex.md` | 回報 3 項，皆已修正（舊存檔 UID、煉妖等級上限、升級補血重複） |
| 劇本與任務一致性審查 | 審查員 | Antigravity `gemini-3.8-flash-medium`（read-only） | read | `artifacts/reports/review-story-agy.md` | 回報 6 項：3 項已修正（煉妖鼎提前被提及、師姐稱呼、難字），3 項經 lead 核對為誤判 |
| 設計檢查 | lead | gamedev `router`、`multi-model-team`、`game-art-imagegen`、`rpg`、`save-systems` | — | 依 save-systems 補上 .bak 備份與損壞回退；RPG 擊倒回合、等級分區、升級補血規則符合建議 | 完成 |
| 驗收 | lead | 瀏覽器實測 | — | 自動通關機器人 3 次通關、真實觸控點擊全流程、離線重新載入、壞存檔回退 | 完成 |

## 第二回／正式版（2026-11-28 下午）

| 任務 | 擔任角色 | 引擎／模型 | 產出 | 狀態 |
|---|---|---|---|---|
| 第二回資料、存檔 v2 遷移、分層選單 UX、探索捲動動畫、整合與實測 | 主控 | Claude Opus 5.5 | `data/*`、`js/main.js`、`js/logic/*`、`tools/test_ch2.mjs`、存檔樣本 | 完成 |
| 第二回劇本（14 場景） | 編劇 | Claude Sonnet 子代理 | `data/story2.js` | 完成 |
| 新角色與妖靈 8 張 | 角色美術 | Codex gpt-image（sprite-gen，native alpha） | `assets/raw/` | 完成 |
| 新場景 2 張、探索全景 3 張 | 場景美術 | Antigravity gemini-3.8-flash-medium／gemini-4-argon-medium | `assets/raw/` | 完成（棧道全景首次失敗，換模型重生） |
| 連續動作圖試點（焰尾狸） | 動畫 | Codex sprite-gen（compose-atlas、inspect） | `assets/anim/emberkit/` | 通過驗收 |
| 連續動作圖批次（17 隻） | 動畫 | Codex gpt-image 經本機 sprite-gen（`tools/anim_batch.py`：橫條圖→依透明間隙切格→腳底對齊） | `assets/anim/<物種>/` → `assets/img/anim_*.webp` | 完成；Codex 工作環境內 CLI 未登入，三個 Codex 代理批次改由本機流程完成 |
| 第二回與存檔遷移審查 | 審查員 | Codex（read-only） | `artifacts/reports/review-ch2-codex.md` | 3 項，全部修正 |

## 第三～十回（完整篇章，2026-11-28 晚）

| 任務 | 擔任角色 | 引擎／模型 | 產出 | 狀態 |
|---|---|---|---|---|
| 章節資料化重構、境界延伸到化神期、延遲載入、分頁、整合與實測 | 主控 | Claude Opus 5.5 | `data/chapters.js`、`js/logic/realm.js`、`js/main.js`、`js/engine.js` | 完成 |
| 第三～十回企劃（世界觀推進、NPC、妖靈陣容、首領） | 企劃 | Claude Sonnet 子代理 | `data/campaign_plan.json` | 完成 |
| 第三～十回劇本（每回 14 場景，三位編劇分段寫） | 編劇 | Claude Sonnet 子代理 ×3 | `data/story3.js`～`story10.js` | 完成 |
| 資料產生器與首領自動調參 | 主控 | Claude Opus 5.5 | `tools/gen_campaign.mjs`、`tools/tune_bosses.mjs`、`tools/boss_tune.json` | 完成；無剋制隊伍勝率約 80%、帶剋制約 97% |
| 新角色與妖靈 64 張 | 角色美術 | Codex gpt-image（sprite-gen） | `assets/raw/` | 完成 |
| 場景與全景 24 張 | 場景美術 | Antigravity → 13 張由 Codex 備援 | `assets/raw/` | 完成（Antigravity 疑似額度用盡，連續未產出） |
| 新妖靈連續動作圖 48 組 | 動畫 | Codex gpt-image 經本機 sprite-gen | `assets/anim/` | 完成 |
| 全篇章審查 | 審查員 | Codex（read-only） | `artifacts/reports/review-campaign-codex.md` | 回報項目已修正（SW 舊快取、缺 WebP、地圖溢出→分頁） |
| 全篇驗收 | 主控 | `tools/sim_campaign.mjs`（3 組種子全篇通關）、`tools/sim_bosses.mjs`、瀏覽器機器人 `tools/playbot.js` | — | 完成 |

- Antigravity 出圖失敗時不要一直重試：改走 `tools/bg_codex.py`，Codex 直接出不去背的背景圖。
- 新章節不用升存檔版本：`catchUpChapters` 每次讀檔都會補發已解鎖章節的任務與旗標。

## 學到的事（下次照做）
- Codex sprite-gen 附參考圖時預設改用洋紅去背，會把整張圖去光；要加 `--alpha-mode native`（已寫進 `tools/art_batch.py`）。
- Windows 主控台是 cp950，Python 批次腳本印出含特殊字元的路徑會崩潰；背景執行一律加 `PYTHONIOENCODING=utf-8`。
- 開發時 Service Worker 會快取舊檔；localhost 預設不註冊 SW，測試離線用 `?sw=1`。
- 預覽面板隱藏時 rAF 停止；測試用 `__LX.step(秒)` 手動推進，畫面用 canvas `toBlob` 傳回本機。
