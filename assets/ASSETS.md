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

## 轉檔
`python tools/build_assets.py`：清除淡雜點與漂浮碎片 → 裁透明邊 → 縮到顯示尺寸（角色 480–640px 高、背景 720×1290）→ 加白色貼紙描邊 → WebP（角色 q84、alpha 無損；背景 q74）。
原圖 19.8 MB → 遊戲用 1.11 MB（5.6%）。PWA 圖示為 256 色 PNG（108 KB）。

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
