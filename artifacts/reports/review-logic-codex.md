### 發現

- **高｜舊存檔載入後可能重複 UID、失去任務**：[state.js:88](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/state.js:88) 接受缺少欄位的 v1 存檔，但 `items` 會回填成空物件、任務回填成空清單，缺少 `nextUid` 時則沿用新遊戲的 `1`。若舊存檔已有 UID 1 的妖靈，之後收服會重複 UID；[main.js:196](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js:196) 依 UID 回寫戰鬥血量時，可能把兩隻妖靈的血量混在一起。建議依存檔版本補欄位，並將 `nextUid` 設為現有妖靈最大 UID 加一。

- **中｜煉妖結果可超過境界等級上限**：[fusion.js:13](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/fusion.js:13) 直接套用平均等級加二，沒有套用 [world.js:21](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/world.js:21) 的境界上限。例如練氣一層上限為 6，Lv.5 妖靈與森林捕獲的 Lv.4 妖靈煉成 Lv.7 產物。這會讓玩家突破顯示的等級限制；建議煉妖結果與畫面預覽都套用目前境界上限。

- **中｜升級補血被重複計算**：[monster.js:34](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/monster.js:34) 已在升級時增加血量；[main.js:202](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js:202) 又加上新舊最大血量差。受傷妖靈升級時會多回復一份血量增幅。建議只在一處補血，並以升級前後的境界加成最大血量差計算。

我未發現戰鬥倒下換將、收服、逃跑或首領戰有卡死或重複行動的呼叫流程錯配。未修改檔案；未執行測試。

審查完畢