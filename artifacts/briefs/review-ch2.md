你是資深遊戲程式審查員。直接回答，不要計畫、不要反問、不要修改任何檔案。

這次改動（請讀目前檔案）：
- 存檔 v1→v2 遷移：`js/logic/state.js`（SAVE_VERSION、MIGRATIONS、deserialize）。
- 第二回資料：`data/world.js`（REALMS 延伸到金丹、AREAS.cloudpath、TOWNS、QUESTS m7→m8…m13、s5、s6、CH2_SIDE_QUESTS）、`data/monsters.js`、`data/skills.js`、`data/story2.js`。
- 邏輯：`js/logic/realm.js`（築基後繼續升級）、`js/logic/explore.js`（首領旗標依區域）、`js/logic/quests.js`（boss flag、m8 時發布支線）。
- 介面：`js/main.js`（toHub/toTown/toArea、據點 NPC、地圖、探索動畫與 pendingFight、戰鬥分層選單、第二回劇情觸發 ch2_intro/dock_first/boss2_*/ch2_ending、標題章節文字）。

只回報**真實會發生的錯誤**（不要風格建議），每項：檔案:行號、問題、玩家可見後果、建議修法。重點：
1. 舊存檔（v1，含第一回已通關與未通關）讀入後會不會卡關、任務重複、劇情重播或跳過。
2. 第二回任務鏈與首領旗標：有沒有可能永遠打不到蝕羽鵬、或打完首領任務沒完成。
3. 據點／區域切換：戰敗、逃跑、讀檔後回到正確據點；雲渡口未解鎖時不會被傳送過去。
4. 探索 pendingFight／alert：有沒有可能在對話、轉場或面板開啟時觸發戰鬥而卡住。

最多 10 項，依嚴重度排序。最後一行寫「審查完畢」。
