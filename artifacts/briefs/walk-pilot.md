直接執行，不要只回計畫、不要反問。

任務：用你的 `sprite-gen` skill，為遊戲妖靈「焰尾狸」製作一組**側面朝右的走路連續動作圖**，作為品質試點。

- 參考立繪（風格、配色、五官必須一致）：`assets/raw/emberkit.png.raw.png`（3/4 正面立繪；請改成側面朝右的走路姿勢）。
- 規格：4 格走路循環（左腳前 → 併步 → 右腳前 → 併步），每格同一畫布大小、角色腳底對齊同一條基線、角色大小一致；透明背景（native alpha，不要用洋紅或綠幕去背）；無地面、無陰影、無文字。
- 另外做 2 格「開心跳躍」姿勢（起跳、空中），同樣側面朝右、同一畫布。
- 輸出：`assets/anim/emberkit/walk_0.png`～`walk_3.png`、`assets/anim/emberkit/hop_0.png`、`hop_1.png`；再輸出一張預覽 `assets/anim/emberkit/preview.gif`（若工具支援）。
- 只能在 `assets/anim/` 底下建立或修改檔案；不要動其他任何檔案。

回報：每個輸出檔案的路徑與尺寸、用了哪些 sprite-gen 指令、你自己檢查到的品質問題（例如腳步不連貫、畫風偏差、某格裁切）。
