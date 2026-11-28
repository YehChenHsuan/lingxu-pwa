## 審查發現

1. **[P1] PWA 可能持續提供舊版程式**：目前 [sw.js](C:/Users/LENOVO/Downloads/消耗token專題/lingxu/sw.js:2) 仍使用舊快取版本，清單也未包含新增的戰役資料。既有安裝版可能繼續載入舊的 `main.js`。專案文件指出部署前要執行素材建置，更新快取版本與清單。[README.md](C:/Users/LENOVO/Downloads/消耗token專題/lingxu/README.md:40)

2. **[P2] 地圖無法選取第七至第十回**：[地圖版面](C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js:710) 把可用高度除以章節數，但每回都繪製據點與區域按鈕；十回內容會超出固定面板，且沒有捲動機制。後續章節的地圖按鈕因此無法點選。

3. **[P2] 新章節素材尚未轉成遊戲用 WebP**：抽查 `mirrorcrab`、`bg_village`、`pano_mirrorlake`，目前只有原始 PNG，沒有 `assets/img/*.webp`。例如 [鏡殼蟹資料](C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/campaign.js:27) 引用了新素材；載入失敗時會顯示佔位圖。[engine.js](C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/engine.js:75)

未修改檔案，未執行測試。