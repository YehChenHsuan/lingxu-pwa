直接執行，不要只回計畫、不要反問。

任務：用你的 `sprite-gen` skill，替下列每一隻遊戲妖靈各做一組**側面朝右**的連續動作圖。這是已通過品質驗收的試點「焰尾狸」（`assets/anim/emberkit/`）的批次延伸：做法、尺寸、規格都比照它（可以先看那幾張圖）。

妖靈清單（物種 id → 參考立繪）：
- `moss` → `assets/raw/moss.png.raw.png`（若不存在就用 `assets/raw/moss.png`）
- `dewfrog` → `assets/raw/dewfrog.png.raw.png`（若不存在就用 `assets/raw/dewfrog.png`）
- `pebble` → `assets/raw/pebble.png.raw.png`（若不存在就用 `assets/raw/pebble.png`）
- `bellfinch` → `assets/raw/bellfinch.png.raw.png`（若不存在就用 `assets/raw/bellfinch.png`）
- `bamboo` → `assets/raw/bamboo.png.raw.png`（若不存在就用 `assets/raw/bamboo.png`）
- `magmashell` → `assets/raw/magmashell.png.raw.png`（若不存在就用 `assets/raw/magmashell.png`）

每隻的規格：
- 走路 4 格循環（左腳前 → 併步 → 右腳前 → 併步）；沒有腳的妖靈（魚、鯨、球形、會飄的）改做 4 格「漂浮／彈跳前進」循環，身體有上下或擺尾的變化。
- 開心跳躍 2 格（起跳、空中）。
- 每格 512×512、透明背景（native alpha，不可用洋紅或綠幕去背）、腳底（或身體最低點）對齊同一條基線、角色大小一致、不可裁切；無地面、無陰影、無文字。
- 風格、配色、五官、配件必須與參考立繪一致。
- 輸出：`assets/anim/<物種 id>/walk_0.png`～`walk_3.png`、`hop_0.png`、`hop_1.png`。

只能在 `assets/anim/` 底下建立或修改檔案；不要動其他任何檔案。一隻失敗就跳過繼續下一隻。

回報：每隻完成與否、輸出路徑、你自己看到的品質問題。
