// 由 data/campaign_plan.json 產生第三～十回的遊戲資料 data/campaign.js，並把新美術加進 assets/art_list.json。
// 數值（等級帶、首領強度、修為門檻）集中在這支檔案的常數裡，平衡調整只改這裡再重跑。
// 用法：node tools/gen_campaign.mjs
import fs from 'node:fs';
const ROOT = new URL('..', import.meta.url);
const plan = JSON.parse(fs.readFileSync(new URL('data/campaign_plan.json', ROOT), 'utf8'));

const NUM = '零一二三四五六七八九十';
const BOSS_TUNE = fs.existsSync(new URL('tools/boss_tune.json', ROOT)) ? JSON.parse(fs.readFileSync(new URL('tools/boss_tune.json', ROOT), 'utf8')) : {};
const UTIL = { wood: 'photo', fire: 'rally', earth: 'harden', metal: 'gale', water: 'slime' };
const BASE = {   // 野生妖靈的屬性傾向
  metal: { hp: 44, atk: 12, def: 11, spd: 14 }, wood: { hp: 48, atk: 12, def: 11, spd: 11 }, earth: { hp: 54, atk: 11, def: 15, spd: 7 },
  water: { hp: 52, atk: 12, def: 11, spd: 10 }, fire: { hp: 42, atk: 15, def: 9, spd: 13 },
};
const G = { hp: 5, atk: 2.2, def: 2, spd: 1.8 }, GF = { hp: 6.2, atk: 2.8, def: 2.5, spd: 2.2 };
// 每回數值（k = 回數）
export const TUNE = {
  band: (k) => { const lo = 16 + (k - 3) * 4; return [lo, lo + 4]; },
  bossLevel: (k) => 25 + (k - 3) * 4,
  // 首領強度：基準 × tools/boss_tune.json 的倍率（由 tools/tune_bosses.mjs 自動調到無剋制隊伍約 80% 勝率）
  boss: (k) => { const m = BOSS_TUNE[k] || 1, r = Math.sqrt(m); return { base: { hp: Math.round((210 + (k - 3) * 10) * m), atk: +(17 * r).toFixed(1), def: 16, spd: 13 }, growth: { hp: +(15 * m).toFixed(1), atk: +(3.4 * r).toFixed(2), def: 2.5, spd: 1.9 } }; },
  catchKinds: (k) => 13 + (k - 2) * 4,
};
// 第三回起的主線結尾目標：境界 index，或其他類型
const END_GOAL = { 3: { type: 'realm', count: 12 }, 4: { type: 'realm', count: 13 }, 5: { type: 'realm', count: 14 }, 6: { type: 'defeat', count: 30 },
  7: { type: 'realm', count: 15 }, 8: { type: 'realm', count: 16 }, 9: { type: 'realm', count: 17 }, 10: { type: 'realm', count: 18 } };
const END_TITLE = { 3: '凝結金丹', 4: '丹心漸固', 5: '金丹大成', 6: '淬鍊心性', 7: '元嬰初成', 8: '元嬰漸固', 9: '元嬰大成', 10: '化神歸一' };
// 首領獎勵的突破道具（境界關卡）
const GATE_REWARD = { 3: 'jindanfruit', 7: 'yuanyingdew', 10: 'huashenlotus' };

const M = {}, SK = {}, AREAS = {}, QUESTS = {}, RECIPES = [], CHAIN = [], HUBS = {}, CHAPTERS = [], SPEAKERS = {}, art = [];
let prevLast = 'm13';
for (const c of plan) {
  const k = c.chapter, hub = c.hubId || ['', '', '', 'village', 'market', 'library', 'windpass', 'blackmarket', 'ruincamp', 'starobs', 'pillarbase'][k];
  const area = ['', '', '', 'mirrorlake', 'fogalley', 'scrollcave', 'windcanyon', 'lanternalley', 'pillarruins', 'starsea', 'skysummit'][k];
  const hubName = ['', '', '', '映月村', '雲市', '藏書閣', '風笛驛', '黑市', '遺跡營地', '觀星台', '天柱基座'][k];
  const areaName = ['', '', '', '鏡湖', '霧市迴廊', '殘卷洞', '風笛山口', '燈火暗巷', '天柱遺跡', '星海雲原', '天柱之巔'][k];
  const title = '第' + NUM[k] + '回　' + c.title;
  // ── 妖靈與技能 ──
  for (const m of c.monsters) {
    SK[m.skill.id] = { id: m.skill.id, name: m.skill.name, element: m.element, power: 52, acc: .95, desc: m.skill.desc };
    M[m.id] = { id: m.id, name: m.name, element: m.element, base: BASE[m.element], growth: G, skills: [m.skill.id, UTIL[m.element]], catchRate: .42, xpYield: 30 + k * 2, desc: m.desc, img: m.id, chapter: k };
    art.push({ id: m.id, provider: 'codex', out: `assets/raw/${m.id}.png`, prompt: m.art.replace(/plain light background|white background/gi, 'transparent background') });
  }
  for (const f of c.fusions) {
    SK[f.skill.id] = { id: f.skill.id, name: f.skill.name, element: f.element, power: 70, acc: .92, desc: f.skill.desc };
    M[f.id] = { id: f.id, name: f.name, element: f.element, base: { hp: 64, atk: 17, def: 15, spd: 13 }, growth: GF, skills: [f.skill.id, UTIL[f.element]], catchRate: 0, xpYield: 50 + k * 2, fusionOnly: true, desc: f.desc, img: f.id, chapter: k };
    RECIPES.push({ a: f.a, b: f.b, result: f.id });
    art.push({ id: f.id, provider: 'codex', out: `assets/raw/${f.id}.png`, prompt: f.art });
  }
  const b = c.boss, bt = TUNE.boss(k);
  SK[b.skill.id] = { id: b.skill.id, name: b.skill.name, element: b.element, power: 64, acc: .95, desc: b.skill.desc };
  M[b.id] = { id: b.id, name: b.name, element: b.element, base: bt.base, growth: bt.growth, skills: [b.skill.id, 'miasma'], catchRate: 0, xpYield: 160 + k * 10, boss: true, desc: b.desc, img: b.id, chapter: k };
  art.push({ id: b.id, provider: 'codex', out: `assets/raw/${b.id}.png`, prompt: b.art });
  // ── 區域 ──
  const prevWild = Object.values(M).filter((x) => x.chapter === k - 1 && !x.fusionOnly && !x.boss).map((x) => x.id);
  AREAS[area] = { id: area, name: areaName, bg: 'bg_' + area, levels: TUNE.band(k), step: 5, odds: { battle: .72, item: .18, story: .1 },
    table: [...c.monsters.map((m) => [m.id, 3]), ...prevWild.slice(0, 2).map((id) => [id, 1])],
    loot: [['tali', 2], ['tali_hi', 2], ['heal_s', 1], ['heal_l', 2], ['stones', 3]], stories: [1, 2, 3].map((i) => `ev_ch${k}_${i}`),
    boss: { species: b.id, level: TUNE.bossLevel(k), at: 100, unlock: 'boss' + k, defeated: 'boss' + k + 'Defeated' } };
  art.push({ id: 'bg_' + hub, provider: 'antigravity', out: `assets/raw/bg_${hub}.png`, prompt: c.hubDesc });
  art.push({ id: 'bg_' + area, provider: 'antigravity', out: `assets/raw/bg_${area}.png`, prompt: c.areaDesc });
  art.push({ id: 'pano_' + area, provider: 'antigravity', out: `assets/raw/pano_${area}.png`, pano: true, prompt: c.panoDesc });
  art.push({ id: c.npc.id, provider: 'codex', out: `assets/raw/${c.npc.id}.png`, prompt: c.npc.art });
  // ── 任務 ──
  const m0 = 14 + (k - 3) * 6, q = (i) => 'm' + (m0 + i), s0 = 7 + (k - 3) * 2, sq = (i) => 's' + (s0 + i);
  const ck = TUNE.catchKinds(k), endG = END_GOAL[k];
  QUESTS[q(0)] = { id: q(0), kind: 'main', title: '啟程' + hubName.slice(0, 2), desc: `前往${hubName}，${areaName}探索 15%。`, goal: { type: 'explore', target: area, count: 15 }, reward: { stones: 100 + k * 20, items: { tali_hi: 2 } }, next: q(1) };
  QUESTS[q(1)] = { id: q(1), kind: 'main', title: '萬靈再錄', desc: `萬靈錄收服數達到 ${ck} 種。`, goal: { type: 'catchKinds', count: ck }, reward: { cultivation: 150 * (k - 1), items: { heal_l: 1 } }, next: q(2) };
  QUESTS[q(2)] = { id: q(2), kind: 'main', title: '鼎中新篇', desc: '用煉妖鼎煉出一隻配方妖靈。', goal: { type: 'recipe', count: 1 }, reward: { stones: 120 + k * 20 }, next: q(3) };
  QUESTS[q(3)] = { id: q(3), kind: 'main', title: areaName + '深處', desc: `${areaName}探索度達到 100%。`, goal: { type: 'explore', target: area, count: 100 }, reward: { items: { heal_l: 2 }, unlock: 'boss' + k }, next: q(4) };
  QUESTS[q(4)] = { id: q(4), kind: 'main', title: '淨化' + b.name.replace(/^蝕/, ''), desc: `擊敗被黑霧侵染的${b.name}。`, goal: { type: 'boss', count: 1 }, reward: { cultivation: 200 * (k - 1), stones: 200 + k * 30, ...(GATE_REWARD[k] ? { items: { [GATE_REWARD[k]]: 1 } } : {}) }, next: q(5) };
  QUESTS[q(5)] = { id: q(5), kind: 'main', title: END_TITLE[k], desc: endG.type === 'realm' ? '修煉境界繼續提升。' : '累計擊敗 30 隻妖靈，淬鍊心性。', goal: endG, reward: { stones: 200 + k * 30, items: { tali_hi: 3 } } };
  QUESTS[sq(0)] = { id: sq(0), kind: 'side', title: c.npc.name + '的委託', desc: '累計擊敗 15 隻妖靈。', goal: { type: 'defeat', count: 15 }, reward: { stones: 150 + k * 20, items: { heal_l: 1 } } };
  QUESTS[sq(1)] = { id: sq(1), kind: 'side', title: '萬靈長卷', desc: `萬靈錄收服數達到 ${ck + 3} 種。`, goal: { type: 'catchKinds', count: ck + 3 }, reward: { items: { tali_hi: 3 }, cultivation: 100 * (k - 1) } };
  CHAIN.push({ chapter: k, last: prevLast, first: q(0), sides: [sq(0), sq(1)], unlock: hub });
  const prevTitle = '第' + NUM[k - 1] + '回';
  // ── 據點、章節 ──
  SPEAKERS[c.npc.id] = [c.npc.name, c.npc.id];
  HUBS[hub] = { name: hubName, bg: 'bg_' + hub, npcs: [
    { id: c.npc.id, name: c.npc.name, img: c.npc.id, x: 760, y: 1150, h: 440, talk: { rotate: [1, 2, 3].map((i) => `npc_${c.npc.id}_${i}`) } },
    { id: 'suyao_ch' + k, name: '蘇瑤', img: 'suyao', x: 250, y: 1120, h: 380, talk: { story: 'npc_suyao_ch' + k } },
    { id: 'healer_ch' + k, name: '藥鋪', icon: '藥', x: 300, y: 700, talk: { heal: 'npc_healer' } },
    { id: 'shop_ch' + k, name: '雜貨攤', icon: '商', x: 820, y: 700, talk: { shop: true } } ] };
  CHAPTERS.push({ n: k, title, hub, unlock: hub, lockText: `完成${prevTitle}後開放`, travel: '前往' + hubName,
    first: q(0), last: q(5), clearFlag: `ch${k}Clear`, ending: `ch${k}_ending`, intro: `ch${k}_intro`, introSeen: `ch${k}IntroSeen`, hubFirst: `ch${k}_hub_first`, hubSeen: hub + 'Seen',
    areas: [{ id: area, enter: `ch${k}_area_enter`, seen: area + 'Seen' }],
    boss: { area, name: b.name, img: b.id, scenes: [`boss${k}_unlock`, `boss${k}_before`, `boss${k}_after`], unlockStory: `boss${k}_unlock`, before: `boss${k}_before`, after: `boss${k}_after`, label: '迎戰' + b.name, appear: '黑霧翻湧' },
    summary: c.summary, hint: c.hintLine, npcName: c.npc.name, npcRole: c.npc.role, npcPersonality: c.npc.personality });
  prevLast = q(5);
}
// 每回最後一個主線接到下一回的第一個主線（讀檔補發與任務鏈都靠這個）
for (const ch of CHAIN.slice(1)) QUESTS[ch.last].next = ch.first;
const ITEMS = {
  jindanfruit: { id: 'jindanfruit', name: '結丹靈果', kind: 'key', value: 0, price: 0, desc: '築基後期圓滿後服下，凝結金丹。' },
  yuanyingdew: { id: 'yuanyingdew', name: '元嬰仙露', kind: 'key', value: 0, price: 0, desc: '金丹後期圓滿後服下，孕育元嬰。' },
  huashenlotus: { id: 'huashenlotus', name: '化神蓮', kind: 'key', value: 0, price: 0, desc: '元嬰後期圓滿後服下，化神歸一。' },
};
const out = `// 由 tools/gen_campaign.mjs 依 data/campaign_plan.json 自動產生，請勿手改；要調整請改產生器後重跑。
export const CAMPAIGN = ${JSON.stringify({ MONSTERS: M, SKILLS: SK, AREAS, QUESTS, RECIPES, CHAIN, HUBS, CHAPTERS, SPEAKERS, ITEMS }, null, 1)};
`;
fs.writeFileSync(new URL('data/campaign.js', ROOT), out);
// 美術清單：加入尚未存在的項目
const listP = new URL('assets/art_list.json', ROOT), list = JSON.parse(fs.readFileSync(listP, 'utf8')), have = new Set(list.map((x) => x.id));
for (const a of art) if (!have.has(a.id)) list.push(a);
fs.writeFileSync(listP, JSON.stringify(list, null, 1));
console.log(`怪物 ${Object.keys(M).length}、技能 ${Object.keys(SK).length}、區域 ${Object.keys(AREAS).length}、任務 ${Object.keys(QUESTS).length}、配方 ${RECIPES.length}、美術新增 ${art.filter((a) => !have.has(a.id)).length}`);
