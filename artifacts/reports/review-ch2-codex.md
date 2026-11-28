發現 3 項真實問題：

- **高｜部分舊存檔會載入成功，但物品與任務資料變空。** [state.js:102](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/state.js:102) 只檢查 `hero` 和 `party`；缺少 `items`、`quests` 時會分別變成空物品表、空任務清單，[state.js:111](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/state.js:111) [state.js:113](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/state.js:113)。玩家會失去存貨或任務進度，且不會回退備份。建議逐版補齊欄位，或拒絕不完整存檔以觸發備份回退。
- **高｜載入時不會修復已存在的重複 UID。** [state.js:117](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/state.js:117) 只把 `nextUid` 調高；若舊版已產生重複 UID，戰鬥回寫會把同 UID 妖靈的 HP 混在一起，[main.js:215](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js:215)，煉妖還可能一次刪掉多隻同 UID 妖靈，[fusion.js:39](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/fusion.js:39)。建議載入時為重複 UID 重新編號，再重算 `nextUid`。
- **中｜升級補血少於境界倍率下的最大 HP 增幅。** [monster.js:34](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/monster.js:34) 用倍率 `1` 計算升級補血，但遊戲最大 HP 會乘宿主境界倍率；[main.js:221](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js:221) 只限制不超過上限，沒有補回差額。境界越高，升級後玩家獲得的 HP 越少。建議用當前境界倍率計算升級前後的最大 HP 差。

戰鬥的 `invalid`、`needSwitch`、`end` 與收服時讀取 `foe.mon` 的呼叫流程目前對得上，未發現會卡死或重複行動的真實錯誤。僅靜態審查；未修改檔案、未執行測試。

審查完畢