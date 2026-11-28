# 《靈墟萬妖錄》手機直式 PWA 深度體驗與遊戲設計評論報告

> **評論基準**：基於專案完整原始碼與資料檔唯讀審閱（涵蓋 [README.md](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/README.md)、[GDD.md](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/docs/GDD.md)、[STORY.md](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/docs/STORY.md)、[main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js)、[monsters.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/monsters.js)、[world.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/world.js)、[chapters.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/chapters.js)、[skills.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/skills.js)、[campaign.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/campaign.js)、[story.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/story.js)～[story10.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/story10.js) 及 `js/logic/*` 全模組）。

---

## 一、六大核心面向深度評析

### 1. 前 10 分鐘新手體驗（Onboarding & First 10 Minutes）
* **教學與目標清晰度**：開場從後山書堆甦醒、綁定器靈「錄錄」到三選一初始妖靈（苔丸／焰尾狸／露珠蛙，見 [main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L366-L383)），節奏明快。進入青嵐鎮後，蘇瑤直接口頭交代「削血再丟封靈符」與「金→木→土→水→火」單環相剋（[story.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/story.js#L48-L53)），搭配上方常駐的**主線任務追蹤條 (`tracker`)** 與據點下方巨大的脈衝按鈕**「出發：竹霧林」**（[main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L329-L335)、[main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L415-L416)），玩家完全不會迷路。
* **第一場戰鬥與第一次收服的成就感**：
  * 第一場戰鬥在選招介面直接標示「剋制！」並讓按鈕發光脈衝（[main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L514)），命中時有五行粒子爆發、震屏與浮動字，正回饋極強。
  * 第一次點開「道具」準備收服時，封靈符按鈕直接算出並顯示 `收服率約 X%`（[main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L519-L522)），將敵人打到殘血後看到高達 70%～95% 的成功率，符紙飛出搖晃三下收服，並立即觸發 `first_catch` 與解鎖「太初煉妖鼎」（[story.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/story.js#L67-L88)），前 5 分鐘的心流與爽感非常到位。
* **前 10 分鐘最容易讓人想關掉的勸退點**：
  1. **赤岩谷探索度「乾按按鈕」的疲乏**：完成第一次煉妖與練氣四層後進入赤岩谷（`step: 7`，見 [world.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/world.js#L49)），需要連續點擊「探索」15 次才能集滿 100% 叫出蝕心蛟。由於探索過程沒有路線選擇或互動抉擇，純粹是「點按鈕 → 等 1.1 秒走路 → 打怪 → 結算」的單調循環。
  2. **跨級合成或與低等怪合成的「降級陷阱」**：新手解鎖煉妖鼎做 `m3`（開爐煉妖）時，若沒湊到古方，拿主力 Lv.6 與剛抓的 Lv.2 合成，產物等級公式為 `round((6+2)/2)+2 = Lv.6`（若差距更大甚至比原主力等級還低，見 [fusion.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/fusion.js#L13)），會讓新手覺得「虧了一隻怪」。

### 2. 劇情與「系統宿主」表現（Narrative & System Host）
* **主角與 NPC 魅力**：本作最大的亮點在於**溫柔不戾氣的修仙基調**。沈青禾看到狂化妖靈的第一反應永遠是「牠很痛、牠不是壞人」；師姐蘇瑤刀子嘴豆腐心；第六回加入的音律少女笛兒（[story6.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/story6.js#L27-L40)）補上了感性傾聽的視角；各回驻點 NPC（愛收下船費的老錨、划槳少女阿漪、為奶奶買藥騙開爐費的小丹師丹丹、怕人折書角的墨老、只敢點九十九盞燈的星老、講話疊字的小柱）個性鮮明、台詞精煉（每句嚴格控制在 38 字內）。
* **「系統宿主」叮聲提示用法**：器靈「錄錄」把網文常見的 `【叮！】` 系統音變成了有血有肉的吐槽搭檔（如「扣除零點零一分好感」、「糖被吃掉了，不是本系統」、「宿主，你才是我的筆記本」）。尤其第九回黑衣人提議兩書合一補全記憶時，錄錄第一次沉默、青禾回答「你是我的夥伴，缺一角，也是完整的」（[story9.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/story9.js#L149-L154)），成功把搞笑系統昇華為全篇情感核心。
* **各回結局鉤子與重複感／矛盾**：
  * **結局鉤子完整**：從黑衣人留鱗片（一回）→ 書頁浮現陌生字跡（二、三回）→ 半張丹方喚醒雙書記憶（四、五回）→ 假築基丹與養黑霧的陶罈（六、七回）→ 天柱是被切走的（八回）→ 觀星台拒合書（九回）→ 天柱重立與「第一根，只是第一根」（十回，見 [story10.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/story10.js#L150)），主線懸疑推進流暢。
  * **結構重複感與劇本矛盾**（詳見下方「問題」區塊）：第三～十回的章節流程完全套用同一模板（到據點 → NPC 講兩條古方 → 蘇瑤講首領五行弱點 → 探索滿 100% 淨化首領 → 服丹／突破），且多處劇本演出（如第四回靈石被騙光、第六回結尾突破、第一回結尾吃築基丹）與實際遊戲數值狀態矛盾。

### 3. 戰鬥與收服（Combat & Capture）
* **五行相剋與傷害回饋**：五行單環相剋（×1.5／×0.67）搭配招式按鈕上的「剋制！」文字與顏色，一眼就能看懂；打擊時的粒子、震屏、閃白與會心字樣回饋感極佳。
* **勝利獎勵與換人時機**：
  * **換人時機失衡**：主動換人會白白挨對手一招（[battle.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/battle.js#L185-L194)），且**只有戰鬥結束時站在場上的那一隻妖靈能獲得經驗值**（[main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L245-L247)），後備隊員完全分不到經驗，導致玩家傾向一隻主力站到底或等倒下才強制無傷換人。
  * **收服無經驗與靈石獎勵**：收服成功時直接結束戰鬥（[main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L253-L260)），**不給任何經驗值、修為與靈石**。這使「花錢買符＋花回合挨打抓怪」在數值成長上反而不如直接打死敵人。
* **跟寶可夢式收服比，缺少什麼讓人想一直收服？**
  1. **個體差異與詞條／性格**：同物種妖靈數值 100% 固定（`base + growth * (level - 1)`，見 [monster.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/monster.js#L7-L11)），沒有性格、天賦詞條、異色（閃光）或技能變異，抓到第一隻後就沒有再抓第二隻的期待感。
  2. **第三～十回妖靈數值與技能完全同質化**：查閱 [campaign.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/campaign.js#L4-L1899)，第三～十回所有同屬性的野生妖靈基礎能力值與成長率**完全相同**，第一招威力一律是 `52`（命中 `0.95`），第二招一律是固定的五系基礎輔助技；所有配方限定妖靈三圍更全部一模一樣（`hp:64, atk:17, def:15, spd:13`，第一招威力一律 `70`）。換言之，第三回的配方怪跟第十回的配方怪除了外觀和屬性外，性能毫無差異！

### 4. 養成與長期目標（Progression & Endgame）
* **煉妖鼎配方**：全十回共 22 條古方（[world.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/world.js#L3-L10)、[campaign.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/campaign.js#L3587-L3668)）。然而跨章節古方（例如第四回需用第一回 Lv.2~5 的「焰尾狸」配第四回 Lv.20 的「銅錢貓」）煉出後的等級取兩者平均+2（約 Lv.14），遠低於第四回野生怪（Lv.18~22），煉出來反而不能直接上場打首領，還得回頭農經驗。
* **境界突破**：練氣一層至化神期共 19 階（[world.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/world.js#L13-L33)），四個大境界關卡（築基丹、結丹靈果、元嬰仙露、化神蓮）綁定主線首領掉落，節奏明確，但「修為滿時在有 gate 的境界直接封頂截斷」（[realm.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/realm.js#L19)）會讓玩家在打贏首領前溢出的修為全部蒸發。
* **圖鑑 76 隻的蒐集動機與十回後終局內容（Endgame）**：
  * 目前圖鑑共 76 隻（含 10 隻不可收服的首領，即玩家最多只能收服 66 隻，永遠無法達成 `76/76` 全收服！）。
  * 第十回通關後，除了把剩餘未抓的野生怪與配方補齊外，**完全沒有終局玩法**（無二周目、無高難度爬塔／鎮妖塔、無首領再戰、無圖鑑全滿獎勵）。

### 5. 介面與手機可用性（UI & Mobile Usability）
* **優點**：1080×1920 直式 Canvas 縮放、底部四大導航鈕（246×160px）與戰鬥雙欄大按鈕（505×150px）非常適合拇指單手操作；探索畫面的全景無縫捲動與前景光點氛圍極佳。
* **可用性痛點**：
  * **萬靈錄圖鑑（`sheetDex`）無法點擊查看詳情**：在 [main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L620-L637) 中，圖鑑格子只是靜態繪圖，不能點開看妖靈介紹（`desc`）、能力值、技能、出沒地圖或合成配方。全遊戲 76 隻精心撰寫的妖靈設定文字，有 73 隻在遊戲內完全看不到！
  * **世界地圖（`sheetMap`）10 回塞在同一頁無分頁**：在 [main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L720-L738) 中，10 個章節共 21 個地點全部硬塞在單一面板內，`per` 高度被壓縮到極限，按鈕高度僅約 90px 且字體縮小，在較短螢幕比例下非常擁擠。
  * **背包（`sheetBag`）使用道具時名單往下疊加易超出面板**：當擁有較多關鍵突破道具時，點擊回春丹「使用」會在下方展開 3 張隊伍卡片（[main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L676-L679)），無捲動或彈窗機制，極易頂到底部邊界。

---

## 二、做得好的地方（5 點）

1. **極致順暢的手機直式單手操作與「零迷路」導航閉環**
   頂部 HUD 結合「線上遊戲式主線追蹤條 (`tracker`)」與「可突破！(`brk_quick`)」脈衝快捷鈕，加上據點畫面自動判斷進度的巨型「出發 (`go_next`)」按鈕（[main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L329-L335)、[main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L394-L417)），讓玩家在通勤、單手握持時無須思考「現在該去哪張圖」，每 1～2 分鐘就能獲得一次「叮！」的任務完成正回饋。
2. **打破套路的溫暖修仙敘事與靈魂角色「錄錄」**
   將網文「系統提示音」人格化為碎嘴、愛邀功卻重情義的器靈錄錄，與溫柔替妖靈著想的主角沈青禾形成極佳化學反應（[STORY.md](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/docs/STORY.md#L19-L29)、[story9.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/story9.js#L149-L154)）。每句對白控制在 38 字以內，極度契合手機閱讀習慣。
3. **零記憶負擔的戰鬥資訊透明化（相剋提示＋即時收服率）**
   戰鬥選招時直接顯示 `剋制！` 並脈衝發光（[main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L514)），選符籙時直接顯示當前血量下的 `收服率約 X%`（[main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L519-L522)），敵方名牌還會標記「已收服星號」（[main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L548)），大幅降低新手挫敗感。
4. **煉妖鼎「未知古方預覽」兼具防呆與驚喜感**
   放入兩隻妖靈時，若命中尚未收服的古方，介面會以紅字提示 `預覽：？？？（配方！）Lv.X`（[main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L659-L660)），並搭配據點 NPC 對話與探索事件自然釋出當回配方線索，兼顧解謎樂趣與操作安全感。
5. **輕量高質感的前端工程與存檔防損毀設計**
   零外部框架、Canvas 2D 程序化走路動畫（擠壓伸展、跳躍、揚塵、全景地面取色延伸，見 [main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L424-L470)），加上 `.bak` 雙存檔自動備份回退與 `catchUpChapters` 冪等章節遷移（[state.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/state.js#L23-L31)），技術穩定度極高。

---

## 三、問題清單（依嚴重度排序：具體位置與玩家感受）

### 【嚴重 P0】影響核心玩法樂趣與中後期留存

1. **敵方 AI 邏輯漏洞：全遊戲所有野怪與 10 大首領永遠不會施放第二招（輔助／減益／回血技）**
   * **具體位置**：[js/logic/battle.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/battle.js#L61-L70) 的 `enemyAction()`。
   * **原因與玩家感受**：程式碼寫了 `const dmg = list.filter((s) => s.power > 0); const pool = dmg.length ? dmg : list;`。因為每隻妖靈與首領都有一招 `power > 0` 的攻擊技與一招 `power: 0` 的輔助技（例如所有首領都配了 `miasma`「黑霧侵蝕：防禦下降一階」），`dmg.length` 永遠為 1，導致**全遊戲所有敵人與首領 100% 只會無腦普攻第一招**，精心設計的 `miasma`、`harden`、`photo`、`slime` 在敵方身上完全成為死碼，戰鬥缺乏變化與策略張力。
2. **第三～十回妖靈數值完全複製貼上，且技能描述與實際效果不符（假技能效果）**
   * **具體位置**：[data/campaign.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/campaign.js#L4-L1899) 的 `CAMPAIGN.MONSTERS` 與 `CAMPAIGN.SKILLS`。
   * **原因與玩家感受**：
     * 第三～十回共 56 隻妖靈中，所有同屬性野生怪的三圍完全相同，所有 16 隻配方限定怪的三圍也完全一致（皆為 `hp:64, atk:17, def:15, spd:13`，第一招威力皆為 `70`）。玩家到了第八回費盡心力煉出的「古柱龍」，跟第三回煉出的「稜光蟹」底子一模一樣，失去收集高階妖靈的成長驚喜。
     * 更嚴重的是，`CAMPAIGN.SKILLS` 中多招技能文字描述寫有特殊效果，如 `dewBloom`（露華雨：「灑下露珠並回復己方」）、`steamTea`（暖茶香：「暖茶香氣回復體力」）、`porcelainGuard`（瓷盞護：「瓷盞護體提升防禦」）（見 [campaign.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/campaign.js#L1518-L1589)），但技能物件卻**漏寫 `effect` 欄位**，實際在戰鬥中只是純傷害招式，玩家看描述選招會感到受騙。
3. **第三～十回任務與探索流程高度模板化，中後期極易審美疲勞**
   * **具體位置**：[data/campaign.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/campaign.js#L2529-L3586)（`m14`～`m61`）、[js/logic/explore.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/explore.js#L26-L54)。
   * **原因與玩家感受**：連著八個章節，每回固定 6 個主線（探索 15% → 圖鑑收服 +4 種 → 煉出 1 隻配方怪 → 探索 100% → 打首領 → 升境界）與 2 個支線（打 15 隻怪、圖鑑收服 +4 種），且每回探索 `step: 5` 固定要點 20 次「探索」按鈕。沒有任何章節專屬機制（例如第四回傳聞的「三妖合鼎」、第六回音律節拍、第七回黑市交易都只停留在對話，沒變成玩法）。

### 【中度 P1】打斷敘事沉浸感或造成養成挫折

4. **劇本演出與遊戲實際狀態多處脫節／矛盾**
   * **具體位置**：
     * [data/story4.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/story4.js#L35-L40) 與 [data/story7.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/story7.js#L38)：劇情演丹丹騙走青禾「所有靈石」、之後歸還一半，但實際上 `hero().stones` 一顆都沒扣也沒加，玩家看著 HUD 上千顆靈石看主角哭窮十分出戲。
     * [data/story.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/story.js#L132-L138)：第一回 `ending` 在玩家完成 `m7`（**已經手動吃下築基丹突破後**）才播放，劇本卻又重演一次「這就是築基丹？→ 丹藥入口 → 突破成功！」。
     * [data/story6.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/story6.js#L142-L143)：第六回 `ch6_ending` 錄錄宣布「境界提升！金丹更穩」，但第六回最後主線 `m37`（[campaign.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/campaign.js#L3008-L3023)）目標是擊敗 30 隻妖靈，獎勵只有靈石與符籙，實際上玩家在該時間點根本沒有提升境界。
5. **跨章節煉妖配方的「等級平均懲罰」與非配方合成的降級陷阱**
   * **具體位置**：[js/logic/fusion.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/fusion.js#L13) `Math.round((monA.level + monB.level) / 2) + 2`、[data/campaign.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/campaign.js#L3587-L3668)。
   * **原因與玩家感受**：第三～九回每回都有一條配方需要「當回新怪＋舊章節低等怪」（例如第九回 Lv.42 的星砂兔＋第二回 Lv.12 的雲絨羊），合成後產物「沙雲獸」只有 Lv.29，在第九回（敵方 Lv.40~49）完全無法上場作戰！此外若玩家缺該隻舊怪，還得開地圖傳送回第二回低等區抓怪。
6. **戰鬥經驗值僅場上單隻獨享，且「收服成功」無任何經驗與修為獎勵**
   * **具體位置**：[js/main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L244-L260)。
   * **原因與玩家感受**：1 對 1 戰鬥只有最後站在場上的妖靈拿得到 XP，導致第 2、3 隻隊員與新煉出的低等配方怪極難練級；而收服妖靈耗費符籙與回合挨打，成功後卻拿不到半點 XP、修為與靈石，變相懲罰愛抓怪的玩家。
7. **萬靈錄圖鑑（76 隻）完全無法點擊查看詳情，且首領計入分母導致永遠無法全收服**
   * **具體位置**：[js/main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L620-L637) `sheetDex()`、[js/main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L694)。
   * **原因與玩家感受**：圖鑑面板只畫出小圖示與名字，點擊毫無反應，玩家無法閱讀 76 隻妖靈的趣味圖鑑描述（`desc`）、技能與出沒地；且因為 10 隻首領不可收服，修煉面板顯示的 `萬靈錄 已收服 X / 76` 最高只能停在 `66 / 76`，逼死收集強迫症玩家。

### 【輕微 P2】介面細節與操作摩擦

8. **煉妖鼎缺乏「已解鎖古方錄」與靈寵袋「放生／化靈」功能**
   * **具體位置**：[js/main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L590-L609) `sheetParty()`、[js/main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L638-L666) `sheetFuse()`。
   * **原因與玩家感受**：NPC 講過的古方若沒記住，進煉妖鼎只能兩兩盲點試湊；而為了湊任務或抓錯的重複妖靈塞滿靈寵袋後，沒有「放生換修為／靈石」的管道。
9. **世界地圖面板（10 回 21 地點）與背包目標選單在小比例螢幕上過度擁擠**
   * **具體位置**：[js/main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L667-L680) `sheetBag()`、[js/main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L720-L738) `sheetMap()`。
   * **原因與玩家感受**：`sheetMap` 未套用 `pager()` 分頁，10 回一次排開導致按鈕高度被壓扁；`sheetBag` 點擊使用丹藥時直接往下方附加 3 張隊伍大卡片，當持有突破道具較多時會逼近甚至超出面板下緣。
10. **境界突破關卡（Gate）修為溢出直接歸零浪費**
    * **具體位置**：[js/logic/realm.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/realm.js#L19)、[js/logic/realm.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/realm.js#L33)。
    * **原因與玩家感受**：在練氣九層、築基後期、金丹後期、元嬰後期修為滿時，`addCultivation` 會強制 `Math.min` 卡死上限，且 `breakthrough()` 後 `cultivation` 直接歸 0，首領戰給的高額修為（如 `m18` 給 400、`m60` 給 1800）在尚未手動點突破前全部白白蒸發！

---

## 四、優先改善清單（最值得優先做的 8 項改善）

| 優先序 | 改善項目 | 為什麼要做（Why） | 怎麼做（How - 簡短實作方案） | 工作量 |
| :--- | :--- | :--- | :--- | :---: |
| **1** | **修正首領戰後突破修為蒸發＋敵方 AI 施放輔助技** | 目前首領戰結算給的數百～上千修為會被 `gate` 截斷蒸發；且所有敵人與首領因 `power > 0` 過濾漏洞永遠不放第二招，嚴重影響戰鬥與數值體驗。 | 1. 在 [realm.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/realm.js#L19) 允許 `gate` 境界暫存溢出修為，突破時保留溢出值。<br>2. 在 [battle.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/battle.js#L61-L70) 讓敵方在自身無 Buff／玩家無 Debuff 或殘血時有 30%～40% 機率施放第二招。 | **小** |
| **2** | **實作「萬靈錄圖鑑詳情彈窗」與「古方筆記」** | 遊戲內 76 隻妖靈都有寫好的可愛 `desc` 與設定，卻完全沒地方看；且玩家聽完 NPC 古方線索後在煉妖鼎沒有紀錄可查。 | 1. 在 [main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L626-L633) 將圖鑑格改為 `button`，點擊彈出詳情卡（顯示立繪、`desc`、三圍、技能、出沒地／合成來源）。<br>2. 在煉妖鼎旁加一顆「古方錄」小按鈕，列出已聽過線索或已煉成的 22 條配方（可一鍵帶入材料）。 | **小** |
| **3** | **收服給予經驗／修為＋隊伍後備共享經驗＋跨章煉妖保底等級** | 解決「抓怪沒經驗反被懲罰」、「後備隊員永遠長不大」與「跨章節古方煉出低等怪不能上場」三大養成痛點。 | 1. [main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L253-L260) 收服成功時同享 100% 戰鬥經驗與修為；出戰隊伍後備成員獲得 50% 經驗。<br>2. [fusion.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/fusion.js#L13) 將配方合成等級改為 `Math.max(monA.level, monB.level) + 2`，確保新煉出的配方妖靈能立即成為即戰力。 | **小** |
| **4** | **差異化第 3～10 回妖靈數值並補齊技能特殊效果（`effect`）** | 消除第 3～10 回 56 隻妖靈「同屬性同三圍、同威力」的換皮感，並修復描述寫回血／加防卻沒效果的假技能。 | 修改 `tools/gen_campaign.mjs` 與 [campaign.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/campaign.js)，依妖靈定位區分「速攻／重甲／高血」成長模板，並為 `dewBloom`、`steamTea`、`porcelainGuard` 等技能補上對應的 `heal` / `defUp` / `spdUp` 複合 `effect`。 | **中** |
| **5** | **修正劇本與狀態不一致＋地圖／背包面板分頁優化** | 消除丹丹騙靈石沒扣錢、第一回重複演築基、第六回假突破的出戲感，並解決 10 回地圖塞滿一頁的擁擠問題。 | 1. 在 [main.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/main.js#L108) `stepCmd()` 支援 `{ cmd: 'stones', delta }` 讓第四回真的暫扣並歸還靈石（附利息或謝禮），並修正第 1、6 回劇本台詞。<br>2. 在 `sheetMap` 與 `sheetBag` 套用 `pager()` 分頁。 | **小** |
| **6** | **探索加入「二選一奇遇事件」與妖靈「天賦詞條／異色」** | 打破每回點 20 次「探索」按鈕的機械枯燥感，並賦予玩家「重複收服同一隻妖靈」的刷寶樂趣。 | 1. 在 [explore.js](file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/js/logic/explore.js) 新增 15% 互動抉擇事件（如：遇到發抖的妖靈選「餵靈果直接高機率收服」或「切磋得雙倍修為」）。<br>2. 收服時隨機賦予 1 個被動詞條（如「靈敏：速度+10%」、「厚甲：減傷10%」）及 5% 機率出現「靈光異色」外觀與加成。 | **中** |
| **7** | **新增「萬靈成就榜」與「錄錄每日簽到／懸賞任務」** | GDD 5.6 節曾規劃每日簽到但尚未實作；加入成就與每日任務能大幅提升次日留存與資源循環。 | 在「修煉・宿主系統」面板新增分頁：包含「每日靈氣簽到」（送上品封靈符、靈石）、「每日三項隨機委託」，以及里程碑成就（如「五行宗師」、「古方全解」、「無傷淨化首領」並頒發稱號與全局加成）。 | **中** |
| **8** | **十回通關後終局玩法：「鎮妖幻境（無盡爬塔／三妖合鼎）」＋「萬靈名片分享」** | 十回通關後目前無事可做；且第四回鋪陳的「三妖合鼎煉傳說妖靈」伏筆若能成真，將是極佳的終局驚喜與社群傳播點。 | 1. 第十回通關後開放「天柱幻境（或鎮妖塔）」，可挑戰強化版歷代首領並解鎖 3 隻終局「三妖合鼎」傳說妖靈。<br>2. 在圖鑑與通關畫面加入「生成宿主名片」按鈕，將 Canvas 繪製出主角境界、收集率、最愛的三隻夥伴與 QR Code，一鍵匯出 PNG 供玩家分享至社群。 | **大** |

評論完畢
