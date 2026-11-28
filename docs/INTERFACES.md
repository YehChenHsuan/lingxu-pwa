# 模組介面契約（所有 worker 必須遵守）

全部是 ES modules。`js/logic/*.js` 只能 import `data/*.js` 與其他 logic 檔，**不得**使用 DOM、window、localStorage、Math.random（亂數一律由參數 `rng` 傳入，`rng()` 回傳 [0,1)）。

## 資料（data/*.js，由 lead 撰寫）
```js
// data/monsters.js
export const ELEMENTS = ['metal','wood','earth','water','fire'];   // 金 木 土 水 火
export const BEATS = { metal:'wood', wood:'earth', earth:'water', water:'fire', fire:'metal' }; // key 剋 value
export const MONSTERS = { [id]: { id, name, element, base:{hp,atk,def,spd}, growth:{hp,atk,def,spd}, skills:[skillId,skillId], catchRate /*0..1*/, xpYield, fusionOnly?:true, boss?:true, desc, img } };
// data/skills.js
export const SKILLS = { [id]: { id, name, element, power, acc /*0..1*/, effect?: {type:'heal'|'atkUp'|'defDown'|'spdUp', value, target:'self'|'foe'}, desc } };
// data/recipes.js
export const RECIPES = [ { a, b, result } ];  // 無順序：a+b 等於 b+a
// data/realms.js
export const REALMS = [ { id, name, xpToNext, bonus /*乘數*/, levelCap } ];   // index 0 = 練氣一層
// data/items.js
export const ITEMS = { [id]: { id, name, kind:'heal'|'talisman'|'key', value, price, desc } };
// data/quests.js
export const QUESTS = { [id]: { id, kind:'main'|'side', title, desc, goal:{type, target?, count}, reward:{stones?, cultivation?, items?:{[itemId]:n}, unlock?}, next? } };
// goal.type: 'catch' | 'defeat' | 'fuse' | 'explore' | 'realm' | 'talk' | 'boss' | 'party'
```

## 執行時狀態
```js
// 妖靈實例
{ uid, species, level, xp, hp, buffs:{atk:0,def:0,spd:0} }   // 能力值由 stats() 推導，不存
// 存檔根物件 GameState
{ v:1, hero:{ name, realm, cultivation, stones }, party:[mon...], bag:[mon...], items:{[id]:n},
  dex:{ seen:{[species]:true}, caught:{[species]:true} }, quests:{ active:[id], done:{[id]:true}, progress:{[id]:n} },
  flags:{}, location:'town', explore:{ forest:0, valley:0 }, nextUid }
```

## 邏輯模組（js/logic/*.js，worker 實作）
```js
// monster.js
export function stats(mon, realmBonus=1) -> {hp,atk,def,spd}          // base + growth*(level-1)，乘 realmBonus，取整
export function createMonster(species, level, uid) -> mon               // 滿血、無 buff
export function xpToLevel(level) -> number                               // 升到下一級所需經驗
export function gainXp(mon, amount, levelCap) -> { mon, levelsGained }   // 不可超過 levelCap；新物件，不改輸入

// battle.js  —— 1 對 1，可換將；純函式，回傳新狀態與事件清單
export function startBattle({ party, enemy, realmBonus, isBoss, canFlee }) -> BattleState
// BattleState: { turn, ally:{ party:[mon], active:idx }, foe:{ mon }, realmBonus, isBoss, canFlee, over:false, result:null /*'win'|'lose'|'flee'|'caught'*/ }
export function resolveTurn(state, action, rng) -> { state, events }
// action: {type:'skill', skill} | {type:'item', item, target?} | {type:'switch', to} | {type:'catch', item} | {type:'flee'}
// events（給畫面播放）：
//  {t:'msg', text} {t:'attack', side:'ally'|'foe', skill, damage, eff /*'super'|'weak'|'normal'*/, miss, crit}
//  {t:'heal', side, amount} {t:'buff', side, stat, value} {t:'faint', side} {t:'switch', side, to}
//  {t:'catchTry', chance, shakes /*0-3*/, success} {t:'flee', success} {t:'end', result}
// 規則：換將、用道具、收服都會讓敵方照常行動；我方妖靈倒下時若還有可戰者，事件 {t:'needSwitch'}，
//      呼叫方再送 {type:'switch'} 且此回合敵方不行動。
export function enemyAction(state, rng) -> action                        // 簡單 AI：有剋制技優先，否則威力最大
export function damage(attacker, defender, skill, realmAtk, realmDef, rng) -> { damage, eff, crit }

// capture.js
export function catchChance(mon, itemMult) -> number                      // 見 GDD 5.3
// fusion.js
export function fusionResult(monA, monB) -> { species, level }            // 依 RECIPES，否則規則
export function fuse(state, uidA, uidB, rng) -> { state, mon }            // 移除兩隻、加入新的到 party（滿則 bag）
// realm.js
export function addCultivation(hero, amount) -> { hero, events }          // events: {t:'levelUp', realm} ；九層滿了停在 xpToNext
export function canBreakthrough(hero, items) -> boolean
export function breakthrough(hero, items) -> { hero, items }
export function realmBonus(hero) -> number ; export function levelCap(hero) -> number
// quests.js  —— 宿主系統
export function notify(state, ev) -> { state, completed:[questId] }       // ev: {type, target?, count?} 與 goal.type 對應
export function claim(state, questId) -> { state, reward }               // 發獎勵並接續 next 任務
// explore.js
export function explore(state, area, rng) -> { state, event }            // event: {t:'battle', species, level} | {t:'item', item, n} | {t:'stones', n} | {t:'story', id} | {t:'boss'}
```

## 測試
`tools/test.mjs` 以 node 執行（`node tools/test.mjs`），不依賴瀏覽器。
