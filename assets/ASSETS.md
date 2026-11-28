# 素材來源（全部為 AI 生成，2026-11-28）

> 上架 Steam 等平台時需揭露 AI 生成內容。提示詞見 `assets/art_list.json` 與 `assets/prompts/`，風格契約見 `assets/STYLE.md`。

| 檔案 | 用途 | Provider／模型 | 備註 |
|---|---|---|---|
| hero | 主角沈青禾（風格基準圖） | Codex gpt-image（sprite-gen） | 其餘 Codex 圖皆以它為 `--ref` |
| lulu、suyao | 器靈錄錄、師姐蘇瑤 | Codex gpt-image | |
| moss、emberkit、dewfrog、pebble、bellfinch、bamboo、magmashell、cloudkoi | 8 隻野生妖靈 | Codex gpt-image | |
| jadedeer、azureqilin、rockrhino、tidalkoi | 4 隻配方限定妖靈 | Codex gpt-image | |
| blightjiao | 首領蝕心蛟 | Codex gpt-image | |
| cauldron | 太初煉妖鼎（亦用於 PWA 圖示） | Codex gpt-image | |
| bg_title、bg_town、bg_forest、bg_valley | 直式場景背景 | Antigravity gemini-3.8-flash-medium | |
| boatman | 第二回 船老大老錨 | Codex gpt-image（sprite-gen，native alpha） | |
| cloudsheep、ashmouse、vinegecko、sandtoad | 第二回野生妖靈 | Codex gpt-image | |
| skywhale、sandscorp | 第二回配方限定妖靈 | Codex gpt-image | |
| blightroc | 第二回首領蝕羽鵬 | Codex gpt-image | |
| bg_dock、bg_cloudpath | 第二回直式場景 | Antigravity gemini-3.8-flash-medium | |
| pano_forest、pano_valley | 探索橫向全景 | Antigravity gemini-3.8-flash-medium | 建置時左右交叉淡化成無縫 |
| pano_cloudpath | 探索橫向全景 | Antigravity gemini-4-argon-medium | 同上（第一個模型未產出，換模型） |
| anim_<物種>_walk／_hop（18 組） | 探索連續動作圖：走路 4 格、跳躍 2 格 | Codex gpt-image（焰尾狸由 Codex 代理經 sprite-gen；其餘 17 組經本機 `tools/anim_batch.py` 呼叫 sprite-gen） | 以原立繪為參考圖，側面朝右 |

## 第三～十回（正式版完整篇章，2026-11-28）
| 素材 | 內容 | 來源 | 備註 |
|---|---|---|---|
| 8 位新 NPC（ayi、dandan、moelder、dier、aqi、shiqing、starelder、xiaozhu） | 各回據點角色 | Codex gpt-image（sprite-gen native alpha，`--ref hero.png` 統一畫風） | |
| 48 隻野生／配方妖靈、8 隻首領 | 第三～十回妖靈（每回野生 4、配方 2、首領 1） | Codex gpt-image | 由 `data/campaign_plan.json` 的外觀描述產生 |
| 8 個據點背景、8 個區域背景、8 張探索全景 | 第三～十回場景 | Antigravity gemini-3.8-flash-medium／gemini-4-argon-medium；其中 13 張 Antigravity 連續「沒有產出圖片」，改由 Codex 備援重畫（`tools/bg_codex.py`） | Codex 備援：bg_blackmarket、bg_lanternalley、bg_pillarbase、bg_pillarruins、bg_ruincamp、bg_skysummit、bg_starobs、bg_starsea、pano_lanternalley、pano_pillarruins、pano_skysummit、pano_starsea、pano_windcanyon |
| anim_<物種>_walk／_hop（新增 48 組） | 新妖靈探索動作圖 | Codex gpt-image 經本機 sprite-gen（`tools/anim_follow.py` 跟著立繪產出接著做） | 首領不做動作圖（只在首領戰出現） |

延遲載入：開機只載入第一回所需的核心圖（Service Worker 預快取），其餘章節圖在進入據點時預先下載，之後由 SW 執行期快取，離線可玩已去過的章節。

## 轉檔
`python tools/build_assets.py`：清除淡雜點與漂浮碎片 → 裁透明邊 → 縮到顯示尺寸（角色 480–640px 高、背景 720×1290）→ 加白色貼紙描邊 → WebP（角色 q84、alpha 無損；背景 q74）。
原圖 39.2 MB → 遊戲用靜態圖 1.93 MB（4.9%）；連續動作圖集 18 組共 2.7 MB。PWA 圖示為 256 色 PNG（108 KB）。

## 音樂（全部 CC0，可免費商用、不需署名；以下為致謝）
| 遊戲用途 | 曲名 | 作者 | 來源 |
|---|---|---|---|
| 標題／城鎮 | asianoriental1 | Tozan | https://opengameart.org/content/asianoriental1 |
| 探索 | Forest Exploration（loop） | Tsorthan Grove | https://opengameart.org/content/forest-exploration |
| 一般戰鬥 | Battle Theme B | cynicmusic | https://opengameart.org/content/battle-theme-b-for-rpg |
| 首領戰 | Battle RPG Theme（Var） | Cleyton Kauffman | https://opengameart.org/content/boss-battle-theme |
| 勝利短曲 | Just a random fanfare | Spring Spring | https://opengameart.org/content/just-a-random-fanfare |

下載日 2026-11-28，授權頁存證保存在本機 `lingxu_audio_dl/license_pages/`。
轉檔 `python tools/build_audio.py <資料夾>`：響度統一 -18 LUFS → Opus 48 kbps（.webm）＋ AAC 64 kbps（.m4a，舊版 iOS 備援）。
來源 24.7 MB → Opus 2.6 MB。音效仍為 Web Audio 即時合成（0 KB）。
