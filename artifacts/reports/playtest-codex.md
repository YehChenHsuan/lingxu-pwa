# 靈墟萬妖錄審查報告

## 確定的問題

1. **指定的「不額外收服」路線會卡在第二回主線。**  
   重現：完成必要的首次收服與一次合成後，不再收服妖靈。此時圖鑑遠低於 m9 要求的 13 種，無法接續 m10；後續還有 17 種、45 種門檻。玩家會一直停在收集任務。建議改成當回可達成的收集數，或提供替代目標與明確可捕捉名單。[world.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/world.js:77) [campaign.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/campaign.js:2552) [campaign.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/campaign.js:3475)

2. **損壞存檔若隊伍為空，仍會被接受並造成軟鎖。**  
   重現：載入有效 JSON，但 `party: []`、`bag: []`。`deserialize` 只檢查 `party` 是陣列；進入區域後探索因沒有存活隊員而被拒絕，也沒有可招募隊員。建議拒絕這種存檔，或提供可用隊員的恢復流程。[state.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/state.js:115) [main.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js:142)  
   我以唯讀 Node 呼叫確認：`EMPTY_PARTY_ACCEPTED true 0`。

3. **部分格式損壞會讓備份存檔也無法讀取。**  
   重現：主存檔是可解析 JSON，但缺少 `quests.done`，同時 `.bak` 存檔有效。`catchUpChapters` 會因讀取 `q.done` 而丟出例外；`readSave` 的單一 `try/catch` 隨即結束，不會繼續檢查 `.bak`。建議逐份存檔捕捉錯誤，並驗證巢狀欄位後再遷移。[main.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js:52) [state.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/state.js:22) [state.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/state.js:119)  
   我以唯讀 Node 呼叫確認：缺少 `done` 時，`deserialize` 會丟出 `TypeError`。

4. **最終章中途關閉，可能永久遺失結局標記與剩餘劇情。**  
   重現：完成 m61 後，在結局對話播完前關閉遊戲。任務狀態先被存檔，但 `ch10Clear` 只在結局對話結束時的 callback 設定；對話佇列不會保存或重播。重開後 m61 已完成，結局不再觸發，玩家看不到全篇完成標記。建議先持久化待播結局與完成旗標，再播放對話。[main.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js:72) [main.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js:717)

5. **第三至第五回的區域等級提示都比實際遭遇低 2 級。**  
   玩家進入鏡湖會看到 14–18 級，實際資料是 16–20；霧市迴廊顯示 18–22，實際 20–24；殘卷洞顯示 22–26，實際 24–28。玩家可能因此低估難度。建議同步修正開場提示。[story3.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/story3.js:45) [campaign.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/campaign.js:1941) [story4.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/story4.js:45) [campaign.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/campaign.js:2008) [story5.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/story5.js:44) [campaign.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/campaign.js:2083)

6. **戰鬥中關閉會回到前一份存檔，重置當場戰鬥。**  
   重現：戰鬥中使用道具或與首領交戰時關閉頁面，再按繼續。道具消耗與戰鬥狀態尚未存檔，玩家會回到戰前狀態；首領進度仍在 100%，可重新觸發。這會造成戰鬥重播與道具退款。建議明確保存戰鬥快照，或設計一致的戰鬥中斷恢復規則。[main.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js:176) [main.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js:265)

## 可能的問題

7. **第二回首領有難度尖峰，之後首領又偏容易。**  
   固定種子 7 的全劇情模擬中，第二回首領共打 7 次、敗 6 次；模擬會回城治療並購買道具。另一方面，首領模擬中第三、四回的無剋制隊伍勝率為 95%、94%，帶剋制隊伍約 99%。樣本是自動策略，不能代表所有玩家，但曲線值得再調整。[sim_campaign.mjs](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/tools/sim_campaign.mjs:91) [sim_campaign.mjs](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/tools/sim_campaign.mjs:95) [sim_bosses.mjs](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/tools/sim_bosses.mjs:37)

8. **目前測試無法發現畫面缺少按鈕的回歸。**  
   `test.mjs` 測純邏輯；`playbot.js` 直接呼叫 `S.api` 和 `A.act`，不透過畫布點擊或確認實際繪製按鈕。類似先前的戰鬥換人畫面問題，邏輯模擬可能照樣通過。建議新增各選單狀態的畫面與點擊測試。[test.mjs](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/tools/test.mjs:1) [playbot.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/tools/playbot.js:41)

## 優化建議

9. **收服引導**  
   現況：主線多次使用圖鑑種數作為門檻。建議：在任務中列出尚缺數量、可遇到的妖靈與推薦封靈符，並提供合理替代目標。工作量：中。

10. **戰鬥難度曲線**  
    現況：第二回自動模擬多次敗北，後續部分首領勝率接近必勝。建議：以「只有起始隊伍、一般補給」作基準逐回調整首領血量、傷害與獎勵。工作量：中。

11. **存檔與新遊戲保護**  
    現況：已有存檔時仍顯示新遊戲按鈕，存檔只有主檔與單份輪替備份。建議：新遊戲前加覆蓋確認，並提供可選存檔欄位。工作量：小至中。[main.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js:361) [main.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js:49)

12. **章節中斷恢復**  
    現況：章末 callback 與對話佇列只存在記憶體中。建議：存下待播場景與章節完成狀態，重開後可繼續或安全略過。工作量：中。

13. **全篇結束後的長期目標**  
    現況：十回結束後沒有明確的後續目標。建議：加入圖鑑收集獎勵、首領重戰或高難度挑戰，讓玩家可繼續培養隊伍。工作量：大。

## 操作狀態盤點

| 狀態 | 目前離開方式 |
|---|---|
| 載入、標題、序章、選初始妖靈 | 載入完成進標題；新遊戲／繼續；對話點擊、Enter 或略過；選妖靈後確認 |
| 城鎮、區域 | 城鎮可前往下一站、開地圖或找 NPC；區域可探索、返回據點或開功能面板 |
| 戰鬥主選單 | 攻擊、道具、換人、逃跑；技能與道具子選單有返回；自願換人可返回；強制換人時需選存活候補，無候補會結算戰敗 |
| 戰鬥結算 | 勝利、收服、戰敗都有確認按鈕；逃跑成功直接返回區域 |
| 功能面板 | 隊伍、圖鑑、煉妖鼎、背包、任務、商店、地圖都有關閉按鈕；隊伍／圖鑑／煉妖鼎可切分頁 |
| 劇情、更新與存檔 | 對話可點擊、按 Enter 或略過；更新提示可點擊重載；損壞存檔在標題仍可開始新遊戲 |

程式繪製路徑中，戰鬥技能／道具返回、換人候補、結算確認及各面板關閉按鈕都有分支；全滅會結算，不會留在空的強制換人畫面。[main.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js:506) [main.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js:525) [main.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js:557) [main.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js:569) [battle.js](/C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/battle.js:121)

## 執行結果與限制

- `node tools/test.mjs`：**35 passed，0 failed**。
- `node tools/sim_campaign.mjs 7`：十回通關，583 次探索；第二回首領 7 次嘗試、敗 6 次。
- 種子 1、42、2026：皆十回通關，分別探索 593、560、498 次。
- `node tools/sim_bosses.mjs`：第三至十回皆可通關；無剋制勝率約 80%–95%，帶剋制約 97%–99%。
- 自動模擬會收服新妖靈、補給與治療，不能證明不額外收服的路線可通關。瀏覽器控制服務無法使用，因此未完成實際畫布點擊驗收。
- 本次唯讀檢查未修改專案檔案；`git status` 顯示 5 個未追蹤的 artifacts（包含 brief），我未觸碰。

審查完畢