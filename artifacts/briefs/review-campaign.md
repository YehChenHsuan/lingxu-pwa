你是資深遊戲程式審查員。直接回答，不要計畫、不要反問、不要修改任何檔案。

這次改動（請讀目前檔案）：
- 章節資料化：`data/chapters.js`（HUBS、CHAPTERS、SPEAKERS）、`data/campaign.js`（由 `tools/gen_campaign.mjs` 產生的第三～十回資料）、`data/world.js`（REALMS 延伸到化神期、gate 突破道具、CHAPTER_CHAIN、合併 CAMPAIGN）、`data/stories.js`。
- 邏輯：`js/logic/realm.js`（通用 gate）、`js/logic/quests.js`（章節鏈發布支線、開放下一回據點）、`js/logic/state.js`（catchUpChapters 讀檔補發）。
- 介面：`js/main.js`（chapterCleared、toHub/toArea、talk、nextDestination、sheetMap、doBreakthrough、延遲載入 img()/prefetchChapter、deferStory/flushAfterBattle）、`js/engine.js`（img 延遲載入）。

只回報**真實會發生的錯誤**（不要風格建議），每項：檔案:行號、問題、玩家可見後果、建議修法。重點：
1. 從第一回一路玩到第十回：任何一回會不會卡關（任務無法完成、首領不出現、據點打不開、突破道具拿不到或拿到後無法突破）。
2. 章節結局與下一回開場的播放時機：會不會重複、跳過、在戰鬥結算面板上方播放、或在突破前就播結局（第三、七、十回）。
3. 舊存檔（v1／v2）讀檔後能否接上；catchUpChapters 與 quests.js 的章節鏈會不會重複發布任務。
4. 延遲載入：圖片還沒載好時會不會報錯或永遠顯示佔位。

最多 10 項，依嚴重度排序。最後一行寫「審查完畢」。
