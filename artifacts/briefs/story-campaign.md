# 第三～十回劇本 brief（編劇共用）

專案：`C:\Users\LENOVO\Downloads\消耗token專題\lingxu`（手機直式修仙收服 RPG，繁體中文，原創）。

先讀：
- `docs/STORY.md`（世界觀、角色、十回大綱）
- `data/story.js`、`data/story2.js`（語氣、格式、輔助函式寫法；第二回結尾 `ch2_ending`）
- `data/campaign_plan.json`（每回 summary、npc、monsters、fusions、boss、hintLine、mechanicNote）
- `data/campaign.js`（`CAMPAIGN.CHAPTERS` 每回的場景 id、`CAMPAIGN.QUESTS` 任務標題、`CAMPAIGN.RECIPES` 配方、`CAMPAIGN.AREAS` 等級）

## 你要寫的檔案
每一回一個檔案：`data/story{回數}.js`，內容 `export const STORY{回數} = { [sceneId]: [ ...lines ] }`（例如 `data/story3.js` 匯出 `STORY3`）。只能建立你負責的那幾個檔案，不可修改其他任何檔案。

每行 `{ who, text }`。who 只能是：`'hero' | 'lulu' | 'suyao' | 'narr' | 'mystery' | 'boss'`，或任何一回 NPC 的 id（見 campaign_plan 的 `npc.id`，例如 `ayi`、`dandan`、`dier`）。系統訊息由 lulu 說，以「【叮！】」開頭。每行 text 不超過 38 個中文字（可用 `{hero}` 代表主角名）。

## 每一回必須提供的場景（k = 回數，npc = 該回 npc.id）
| 場景 id | 行數 | 內容 |
|---|---|---|
| `ch{k}_intro` | 8–14 | 接上一回結局，啟程前往本回據點；錄錄發布本回第一個主線任務（任務標題見 QUESTS） |
| `ch{k}_hub_first` | 8–12 | 抵達據點，初見本回 NPC |
| `ch{k}_area_enter` | 4–8 | 第一次進入探索區 |
| `npc_{npc}_1`、`npc_{npc}_2`、`npc_{npc}_3` | 各 4–6 | 可重複對話；**要自然帶出本回兩條配方提示**（妖靈中文名＋妖靈中文名） |
| `npc_suyao_ch{k}` | 4–6 | 蘇瑤提示首領弱點（五行：金剋木、木剋土、土剋水、水剋火、火剋金；參考 hintLine） |
| `ev_ch{k}_1`、`ev_ch{k}_2`、`ev_ch{k}_3` | 各 2–5 | 探索小事件 |
| `boss{k}_unlock` | 3–5 | 探索度滿、首領出現的預兆 |
| `boss{k}_before` | 6–9 | 首領戰前（首領用 who:'boss' 說話） |
| `boss{k}_after` | 8–12 | 淨化首領、劇情推進 |
| `ch{k}_ending` | 10–16 | 本回結局；**最後一行**是 narr 旁白「第{中文數字}回　{標題}　完」 |

特別規則：
- **第三、七、十回**的首領會掉落突破道具（第三回「結丹靈果」→ 凝結金丹；第七回「元嬰仙露」→ 孕育元嬰；第十回「化神蓮」→ 化神）。`boss{k}_after` 要由錄錄提醒「打開『修煉』服下＿＿突破」；`ch{k}_ending` 在突破之後播放，要描寫突破的那一刻。
- 第四、五、六、八、九回的 ending 在主線最後一個任務完成時播放（境界自然提升，或第六回累計擊敗 30 隻妖靈），描寫成長與下一段旅程。
- 第九回首領是黑衣人的妖靈；「合書」只作劇情呈現。第十回 ending 可到 24 行：完整結局、天柱重立、黑衣人退場說「第一根，只是第一根」，最後一行旁白「第十回　天柱重立　全篇完」。
- 第四回「三妖合鼎」、第六回新同伴笛兒、第九回合書：都只作劇情呈現，不要叫玩家去操作遊戲裡沒有的功能。
- 風格明亮溫暖幽默、適合大人小孩；**完全原創**，不得出現仙劍、軒轅劍、寶可夢的人名、地名、招式名或招牌台詞（例如「就決定是你了」「效果拔群」）。

## 自我檢查（修到 too long 0、缺場景 0）
```
node --input-type=module -e "const k=K;const m=await import('file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/story'+k+'.js');const S=m['STORY'+k];const c=(await import('file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/campaign.js')).CAMPAIGN.CHAPTERS.find(x=>x.n===k);const p=(await import('file:///C:/Users/LENOVO/Downloads/消耗token專題/lingxu/data/campaign.js')).CAMPAIGN.HUBS[c.hub].npcs[0].id;const need=[c.intro,c.hubFirst,c.ending,...c.areas.map(a=>a.enter),...c.boss.scenes,'npc_suyao_ch'+k,'ev_ch'+k+'_1','ev_ch'+k+'_2','ev_ch'+k+'_3','npc_'+p+'_1','npc_'+p+'_2','npc_'+p+'_3'];let bad=0;for(const n of need)if(!S[n]){bad++;console.log('missing',n)}for(const[id,v]of Object.entries(S))for(const l of v)if(l.text&&[...l.text.replace('{hero}','沈青禾')].length>38){bad++;console.log('long',id,l.text)}console.log('chapter',k,'scenes',Object.keys(S).length,'bad',bad)"
```
（把 `K` 換成回數。）

回報：每個檔案的場景數與檢查輸出、每回兩條配方提示寫在哪些場景。
