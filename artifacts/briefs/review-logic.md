你是資深遊戲程式審查員。專案在目前資料夾（手機 PWA 修仙收服 RPG，純前端 ES modules）。直接回答，不要計畫、不要反問、不要修改任何檔案。

請審查 `js/logic/*.js`（純邏輯）以及它們在 `js/main.js` 裡的呼叫方式，對照 `docs/INTERFACES.md` 與 `data/*.js`。

只回報**真實會發生的錯誤**（不要風格建議），每項包含：檔案:行號、問題、會造成什麼玩家可見的後果、建議修法。重點：
1. 戰鬥 resolveTurn：我方倒下換將、道具、收服、逃跑、首領戰的流程是否會卡死或重複行動。
2. main.js 的 act()/nextEvent()/finishTurn()/battleOver() 與 battle.js 回傳結構是否對得上（invalid、needSwitch、end 事件、caught 時 foe.mon）。
3. 任務 notify 鏈、境界突破、煉妖 fuse 後隊伍與靈寵袋是否可能出現空隊伍、重複 uid、或妖靈消失。
4. 存檔 serialize/deserialize 是否會遺失欄位或在舊存檔上崩潰。

最多列 10 項，依嚴重度排序。最後一行寫「審查完畢」。
