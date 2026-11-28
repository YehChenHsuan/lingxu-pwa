// 全劇情模擬：直接驅動 js/logic/* 純邏輯，從新遊戲打到最後一回結束（不需瀏覽器）。
// 策略近似一般玩家：跟著主線走、血少回據點補血、有錢就補符與丹、收服沒見過的妖靈、看到配方就煉、能突破就突破。
// 用法：node tools/sim_campaign.mjs [seed] [--quiet]
import { MONSTERS, BEATS } from '../data/monsters.js';
import { SKILLS } from '../data/skills.js';
import { AREAS, QUESTS, RECIPES, REALMS } from '../data/world.js';
import { CHAPTERS } from '../data/chapters.js';
import { stats, createMonster, gainXp } from '../js/logic/monster.js';
import { startBattle, resolveTurn } from '../js/logic/battle.js';
import { fuse } from '../js/logic/fusion.js';
import { addCultivation, canBreakthrough, breakthrough, realmBonus, levelCap } from '../js/logic/realm.js';
import { notify } from '../js/logic/quests.js';
import { explore } from '../js/logic/explore.js';
import { newGame, addMonster, healAll, buyItem } from '../js/logic/state.js';

const seed0 = +process.argv[2] || 7, quiet = process.argv.includes('--quiet');
function mulberry32(a) { return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const rng = mulberry32(seed0);

let g = newGame('模擬'); g = addMonster({ ...g, nextUid: 2 }, createMonster('emberkit', 5, 1)); g.dex.caught.emberkit = g.dex.seen.emberkit = true;
const Q = (ev) => { g = notify(g, ev).state; };
const allQ = () => { Q({ type: 'realm' }); Q({ type: 'party' }); Q({ type: 'catchKinds' }); for (const a of Object.keys(AREAS)) Q({ type: 'explore', target: a }); };
const chOpen = (c) => !c.unlock || g.flags[c.unlock];
const cur = () => [...CHAPTERS].reverse().find(chOpen);
const bonus = () => realmBonus(g.hero);
const maxHp = (m) => stats(m, bonus()).hp;
function pickArea() {
  const c = cur(), boss = AREAS[c.boss.area].boss;
  const open = c.areas.filter((a) => (!a.unlock || g.flags[a.unlock])).map((a) => a.id);
  return (g.flags[boss.unlock] && !g.flags[boss.defeated]) ? c.boss.area : open[open.length - 1];
}
function bestSkill(me, foe) {
  const fe = MONSTERS[foe.species].element;
  const sc = (s) => s.power ? s.power * (BEATS[s.element] === fe ? 1.5 : BEATS[fe] === s.element ? .67 : 1) : (s.effect?.type === 'heal' && me.hp < maxHp(me) * .4 ? 80 : 5);
  return MONSTERS[me.species].skills.map((id) => SKILLS[id]).sort((a, b) => sc(b) - sc(a))[0].id;
}
function arrange() { const all = [...g.party, ...g.bag].sort((a, b) => b.level - a.level); g = { ...g, party: all.slice(0, 3), bag: all.slice(3) }; }
function shop() {
  g = healAll(g);
  for (let k = 0; k < 6 && (g.items.tali_hi || 0) < 4 && g.hero.stones >= 200; k++) { const r = buyItem(g, 'tali_hi'); if (r.ok) g = r.state; }
  for (let k = 0; k < 8 && (g.items.tali || 0) < 6 && g.hero.stones >= 40; k++) { const r = buyItem(g, 'tali'); if (r.ok) g = r.state; }
  for (let k = 0; k < 4 && (g.items.heal_s || 0) < 4 && g.hero.stones >= 60; k++) { const r = buyItem(g, 'heal_s'); if (r.ok) g = r.state; }
}
function tryFuse() {
  if (!g.flags.cauldron) return false;
  const all = [...g.party, ...g.bag];
  for (const r of RECIPES) {
    if (g.dex.caught[r.result] && !g.quests.active.some((q) => QUESTS[q].goal.type === 'recipe')) continue;
    const a = all.find((m) => m.species === r.a), b = all.find((m) => m.species === r.b && m !== a);
    if (a && b && all.length > 2) { const res = fuse(g, a.uid, b.uid, rng); if (res.mon) { g = res.state; g.dex.caught[res.mon.species] = g.dex.seen[res.mon.species] = true; allQ(); return true; } }
  }
  if (g.quests.active.includes('m3') && all.length > 2) { const w = all.slice().sort((x, y) => x.level - y.level); const res = fuse(g, w[0].uid, w[1].uid, rng); if (res.mon) { g = res.state; allQ(); return true; } }
  return false;
}
function battle(species, level, isBoss) {
  g.dex.seen[species] = true;
  let bs = startBattle({ party: g.party, enemy: createMonster(species, level, -1), realmBonus: bonus(), isBoss, canFlee: !isBoss });
  const f0 = bs.ally.party.findIndex((m) => m.hp > 0); bs = { ...bs, ally: { ...bs.ally, active: f0 } };
  let n = 0;
  while (!bs.over && n++ < 200) {
    const me = bs.ally.party[bs.ally.active], foe = bs.foe.mon; let act;
    if (me.hp <= 0) act = { type: 'switch', to: bs.ally.party.findIndex((m) => m.hp > 0) };
    else if (!isBoss && !g.dex.caught[species] && (foe.hp / stats(foe, 1).hp < .5 || me.level > foe.level + 4) && ((g.items.tali_hi || 0) + (g.items.tali || 0)) > 0) act = { type: 'catch', item: (g.items.tali_hi || 0) > 0 ? 'tali_hi' : 'tali' };
    else if (me.hp < maxHp(me) * .3 && (g.items.heal_s || 0) > 0) act = { type: 'item', item: 'heal_s', target: bs.ally.active };
    else act = { type: 'skill', skill: bestSkill(me, foe) };
    const r = resolveTurn(bs, act, rng); if (r.invalid) { act = { type: 'skill', skill: bestSkill(me, foe) }; bs = resolveTurn(bs, act, rng).state; } else bs = r.state;
    if (act.type === 'catch' || act.type === 'item') g.items[act.item]--;
  }
  const byUid = Object.fromEntries(bs.ally.party.map((m) => [m.uid, m]));
  g = { ...g, party: g.party.map((m) => byUid[m.uid] ? { ...m, hp: byUid[m.uid].hp } : m) };
  if (bs.result === 'win') {
    const foe = bs.foe.mon, act = bs.ally.party[bs.ally.active], i = g.party.findIndex((m) => m.uid === act.uid);
    const xp = Math.round(MONSTERS[foe.species].xpYield * foe.level / 4);
    if (i >= 0) { const r = gainXp(g.party[i], xp, levelCap(g.hero)); g.party[i] = { ...r.mon, hp: Math.min(maxHp(r.mon), g.party[i].hp) }; }
    g.hero = addCultivation({ ...g.hero, stones: g.hero.stones + foe.level * 3 + (isBoss ? 120 : 0) }, foe.level * 4).hero;
    Q({ type: 'defeat' });
    if (isBoss) { const b = AREAS[Object.keys(AREAS).find((a) => AREAS[a].boss?.species === species)].boss; g.flags[b.defeated] = true; Q({ type: 'boss', flag: b.defeated }); }
    allQ(); return 'win';
  }
  if (bs.result === 'caught') { const mon = { ...bs.foe.mon, uid: g.nextUid }; g = addMonster({ ...g, nextUid: g.nextUid + 1 }, mon); g.dex.caught[species] = true; Q({ type: 'catch' }); allQ(); return 'caught'; }
  g = healAll({ ...g, hero: { ...g.hero, stones: Math.floor(g.hero.stones / 2) } }); return 'lose';
}

const per = {}; let step = 0;
const stat = () => per[cur().n] || (per[cur().n] = { explores: 0, wins: 0, loses: 0, catches: 0, boss: 0, hubTrips: 0 });
const finalLast = CHAPTERS[CHAPTERS.length - 1].last;
while (!g.quests.done[finalLast] && step++ < 20000) {
  if (canBreakthrough(g.hero, g.items)) { const r = breakthrough(g.hero, g.items); g = { ...g, hero: r.hero, items: r.items }; allQ(); }
  arrange(); tryFuse(); arrange();
  const hurt = g.party.reduce((s, m) => s + m.hp, 0) < g.party.reduce((s, m) => s + maxHp(m), 0) * .55;
  if (hurt || step % 25 === 0) { shop(); stat().hubTrips++; }
  const area = pickArea(), st = stat(); const res = explore(g, area, rng); g = res.state; st.explores++; allQ();
  const e = res.event || {};
  if (e.t === 'battle') { const r = battle(e.species, e.level, false); if (r === 'win') st.wins++; else if (r === 'caught') st.catches++; else st.loses++; }
  else if (e.t === 'boss') { st.boss++; const r = battle(e.species, e.level, true); if (r === 'win') st.wins++; else st.loses++; }
  for (const c of CHAPTERS) if (g.quests.done[c.last] && !per[c.n]?.end) { (per[c.n] || (per[c.n] = {})).end = { realm: REALMS[g.hero.realm].name, party: g.party.map((m) => m.level).join('/'), kinds: Object.keys(g.dex.caught).length, step }; }
}
const rows = Object.entries(per).map(([n, p]) => `第${n}回 探索 ${p.explores} 勝 ${p.wins} 收服 ${p.catches} 敗 ${p.loses} 首領嘗試 ${p.boss} 回城 ${p.hubTrips}｜結束：${p.end ? p.end.realm + ' 隊伍 Lv.' + p.end.party + ' 圖鑑 ' + p.end.kinds : '未完成'}`);
if (!quiet) console.log(rows.join('\n'));
const stuck = !g.quests.done[finalLast];
console.log(stuck ? `✗ 卡在：${g.quests.active.filter((q) => QUESTS[q].kind === 'main').map((q) => q + ' ' + QUESTS[q].title + ' ' + JSON.stringify(QUESTS[q].goal)).join('；')}（境界 ${REALMS[g.hero.realm].name} 修為 ${g.hero.cultivation}、隊伍 ${g.party.map((m) => m.species + m.level).join(',')}）` : `✓ 全篇通關，總探索 ${Object.values(per).reduce((s, p) => s + (p.explores || 0), 0)} 次`);
process.exitCode = stuck ? 1 : 0;
