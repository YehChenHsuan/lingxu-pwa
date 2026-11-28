// 煉妖配方、境界、道具、區域、任務（lead 維護）
import { CAMPAIGN } from './campaign.js';
export const RECIPES = [
  { a: 'moss', b: 'bamboo', result: 'jadedeer' },
  { a: 'emberkit', b: 'bellfinch', result: 'azureqilin' },
  { a: 'pebble', b: 'magmashell', result: 'rockrhino' },
  { a: 'dewfrog', b: 'cloudkoi', result: 'tidalkoi' },
  { a: 'cloudsheep', b: 'cloudkoi', result: 'skywhale' },      // 第二回
  { a: 'ashmouse', b: 'sandtoad', result: 'sandscorp' },       // 第二回
];

// index 0 = 練氣一層。bonus：妖靈全屬性乘數；levelCap：妖靈等級上限
export const REALMS = [
  { id: 'qi1', name: '練氣一層', xpToNext: 30 },
  { id: 'qi2', name: '練氣二層', xpToNext: 50 },
  { id: 'qi3', name: '練氣三層', xpToNext: 75 },
  { id: 'qi4', name: '練氣四層', xpToNext: 105 },
  { id: 'qi5', name: '練氣五層', xpToNext: 140 },
  { id: 'qi6', name: '練氣六層', xpToNext: 180 },
  { id: 'qi7', name: '練氣七層', xpToNext: 225 },
  { id: 'qi8', name: '練氣八層', xpToNext: 275 },
  { id: 'qi9', name: '練氣九層', xpToNext: 330, gate: 'pill' },   // gate：突破到下一境界需要的道具
  { id: 'zhuji', name: '築基初期', xpToNext: 900 },        // index 9（id 沿用，舊存檔相容）
  { id: 'zhuji2', name: '築基中期', xpToNext: 1600 },
  { id: 'zhuji3', name: '築基後期', xpToNext: 2400, gate: 'jindanfruit' },   // 第三回：結丹靈果
  { id: 'jindan', name: '金丹初期', xpToNext: 3600 },     // index 12（id 沿用）
  { id: 'jindan2', name: '金丹中期', xpToNext: 4800 },
  { id: 'jindan3', name: '金丹後期', xpToNext: 6000, gate: 'yuanyingdew' },  // 第七回：元嬰仙露
  { id: 'yuanying', name: '元嬰初期', xpToNext: 7200 },
  { id: 'yuanying2', name: '元嬰中期', xpToNext: 8600 },
  { id: 'yuanying3', name: '元嬰後期', xpToNext: 10000, gate: 'huashenlotus' }, // 第十回：化神蓮
  { id: 'huashen', name: '化神期', xpToNext: Infinity },
].map((r, i) => ({ ...r, bonus: +(1 + i * .04).toFixed(2), levelCap: i < 9 ? (i + 1) * 2 + 4 : 26 + (i - 9) * 4 }));
export const BREAKTHROUGH_ITEM = 'pill';                  // 練氣九層 → 築基 需要

export const ITEMS = {
  heal_s:  { id: 'heal_s', name: '回春丹', kind: 'heal', value: .4, price: 20, desc: '回復一隻妖靈 40% 體力。' },
  heal_l:  { id: 'heal_l', name: '大還丹', kind: 'heal', value: 1, price: 60, desc: '回復一隻妖靈全部體力。' },
  tali:    { id: 'tali', name: '封靈符', kind: 'talisman', value: 1.3, price: 15, desc: '收服野生妖靈用的符籙。' },
  tali_hi: { id: 'tali_hi', name: '上品封靈符', kind: 'talisman', value: 1.8, price: 45, desc: '成功率大幅提升的封靈符。' },
  pill:    { id: 'pill', name: '築基丹', kind: 'key', value: 0, price: 0, desc: '練氣九層圓滿後，服下即可突破築基。' },
};

// 探索區域。step：每次探索增加的探索度（%）；odds：遇敵／道具／事件機率
export const AREAS = {
  forest: { id: 'forest', name: '竹霧林', bg: 'bg_forest', levels: [1, 4], step: 8, odds: { battle: .7, item: .2, story: .1 },
    table: [['moss', 3], ['bamboo', 3], ['bellfinch', 2], ['pebble', 2], ['dewfrog', 1], ['emberkit', 1]],
    loot: [['tali', 3], ['heal_s', 3], ['stones', 4]], stories: ['ev_forest_1', 'ev_forest_2', 'ev_forest_3'] },
  valley: { id: 'valley', name: '赤岩谷', bg: 'bg_valley', levels: [5, 8], step: 7, odds: { battle: .72, item: .18, story: .1 },
    table: [['magmashell', 3], ['cloudkoi', 3], ['pebble', 2], ['bellfinch', 2], ['emberkit', 1], ['bamboo', 1]],
    loot: [['tali', 2], ['tali_hi', 1], ['heal_s', 3], ['heal_l', 1], ['stones', 3]], stories: ['ev_valley_1', 'ev_valley_2', 'ev_valley_3'],
    boss: { species: 'blightjiao', level: 10, at: 100, unlock: 'boss', defeated: 'bossDefeated' } },
  // ── 第二回 ──
  cloudpath: { id: 'cloudpath', name: '浮雲棧道', bg: 'bg_cloudpath', levels: [10, 14], step: 6, odds: { battle: .72, item: .18, story: .1 },
    table: [['cloudsheep', 3], ['ashmouse', 3], ['vinegecko', 3], ['sandtoad', 2], ['cloudkoi', 1], ['bellfinch', 1]],
    loot: [['tali', 2], ['tali_hi', 2], ['heal_s', 2], ['heal_l', 2], ['stones', 3]], stories: ['ev_cloud_1', 'ev_cloud_2', 'ev_cloud_3'],
    boss: { species: 'blightroc', level: 19, at: 100, unlock: 'boss2', defeated: 'boss2Defeated' } },
};
// 據點（城鎮）
export const TOWNS = {
  town: { id: 'town', name: '青嵐鎮', bg: 'bg_town', chapter: 1 },
  dock: { id: 'dock', name: '雲渡口', bg: 'bg_dock', chapter: 2 },
};
export const SHOP = ['heal_s', 'heal_l', 'tali', 'tali_hi'];

// 宿主系統任務。goal.type: catch | defeat | fuse | explore | realm | boss | party | catchKinds | recipe
export const QUESTS = {
  m1: { id: 'm1', kind: 'main', title: '初試身手', desc: '在竹霧林擊敗 1 隻狂化妖靈。', goal: { type: 'defeat', count: 1 }, reward: { stones: 30, items: { tali: 3 } }, next: 'm2' },
  m2: { id: 'm2', kind: 'main', title: '萬靈歸錄', desc: '用封靈符收服 1 隻妖靈。', goal: { type: 'catch', count: 1 }, reward: { cultivation: 20, unlock: 'cauldron' }, next: 'm3' },
  m3: { id: 'm3', kind: 'main', title: '開爐煉妖', desc: '使用煉妖鼎煉化 1 次。', goal: { type: 'fuse', count: 1 }, reward: { stones: 50, items: { heal_s: 2 } }, next: 'm4' },
  m4: { id: 'm4', kind: 'main', title: '凝氣四層', desc: '修煉至練氣四層。', goal: { type: 'realm', count: 3 }, reward: { items: { tali_hi: 1 }, unlock: 'valley' }, next: 'm5' },
  m5: { id: 'm5', kind: 'main', title: '深入赤岩', desc: '赤岩谷探索度達到 100%。', goal: { type: 'explore', target: 'valley', count: 100 }, reward: { items: { heal_l: 2 }, unlock: 'boss' }, next: 'm6' },
  m6: { id: 'm6', kind: 'main', title: '寒潭之主', desc: '擊敗谷底的蝕心蛟。', goal: { type: 'boss', count: 1 }, reward: { cultivation: 9999, items: { pill: 1 } }, next: 'm7' },
  m7: { id: 'm7', kind: 'main', title: '一念築基', desc: '服下築基丹，突破築基期。', goal: { type: 'realm', count: 9 }, reward: { stones: 200, unlock: 'dock' }, next: 'm8' },
  // ── 第二回 浮陸渡口 ──
  m8: { id: 'm8', kind: 'main', title: '雲舟啟航', desc: '搭雲舟到雲渡口，浮雲棧道探索 15%。', goal: { type: 'explore', target: 'cloudpath', count: 15 }, reward: { stones: 80, items: { tali_hi: 2 } }, next: 'm9' },
  m9: { id: 'm9', kind: 'main', title: '浮陸新識', desc: '萬靈錄收服數達到 13 種。', goal: { type: 'catchKinds', count: 13 }, reward: { cultivation: 120, items: { heal_l: 1 } }, next: 'm10' },
  m10: { id: 'm10', kind: 'main', title: '鼎煉雲鯨', desc: '用煉妖鼎煉出一隻配方妖靈。', goal: { type: 'recipe', count: 1 }, reward: { stones: 120 }, next: 'm11' },
  m11: { id: 'm11', kind: 'main', title: '棧道盡頭', desc: '浮雲棧道探索度達到 100%。', goal: { type: 'explore', target: 'cloudpath', count: 100 }, reward: { items: { heal_l: 2 }, unlock: 'boss2' }, next: 'm12' },
  m12: { id: 'm12', kind: 'main', title: '鐵羽蔽天', desc: '擊敗航道上的蝕羽鵬。', goal: { type: 'boss', count: 1 }, reward: { cultivation: 300, stones: 300 }, next: 'm13' },
  m13: { id: 'm13', kind: 'main', title: '道基漸穩', desc: '修煉至築基中期。', goal: { type: 'realm', count: 10 }, reward: { stones: 200, items: { tali_hi: 3 } } },
  s5: { id: 's5', kind: 'side', title: '老錨的委託', desc: '累計擊敗 12 隻妖靈。', goal: { type: 'defeat', count: 12 }, reward: { stones: 150, items: { heal_l: 1 } } },
  s6: { id: 's6', kind: 'side', title: '雲中奇珍', desc: '萬靈錄收服數達到 16 種。', goal: { type: 'catchKinds', count: 16 }, reward: { items: { tali_hi: 3 }, cultivation: 80 } },
  s1: { id: 's1', kind: 'side', title: '圖鑑新頁', desc: '收服 3 種不同的妖靈。', goal: { type: 'catchKinds', count: 3 }, reward: { items: { tali_hi: 2 } } },
  s2: { id: 's2', kind: 'side', title: '淨化黑霧', desc: '累計擊敗 10 隻妖靈。', goal: { type: 'defeat', count: 10 }, reward: { stones: 80, cultivation: 30 } },
  s3: { id: 's3', kind: 'side', title: '三人成行', desc: '讓隊伍湊滿 3 隻妖靈。', goal: { type: 'party', count: 3 }, reward: { items: { heal_l: 1 } } },
  s4: { id: 's4', kind: 'side', title: '鼎中奇緣', desc: '用配方煉出一隻配方限定妖靈。', goal: { type: 'recipe', count: 1 }, reward: { stones: 100, cultivation: 40 } },
};
export const START_QUESTS = ['m1', 's1', 's2', 's3', 's4'];
export const CH2_SIDE_QUESTS = ['s5', 's6'];        // 進入第二回（m8 發布）時一併發布
// 章節鏈：last 完成後發布 first 與 sides、開放 unlock（quests.js 與讀檔補發共用）
export const CHAPTER_CHAIN = [
  { chapter: 2, last: 'm7', first: 'm8', sides: CH2_SIDE_QUESTS, unlock: 'dock' },
];

// ── 第三～十回（data/campaign.js，由 tools/gen_campaign.mjs 產生）──
Object.assign(AREAS, CAMPAIGN.AREAS);
Object.assign(QUESTS, CAMPAIGN.QUESTS);
Object.assign(ITEMS, CAMPAIGN.ITEMS);
RECIPES.push(...CAMPAIGN.RECIPES);
CHAPTER_CHAIN.push(...CAMPAIGN.CHAIN);
QUESTS.m13.next = CAMPAIGN.CHAIN[0].first;     // 第二回結尾接第三回
