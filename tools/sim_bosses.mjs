// 各回首領勝率：以「打到首領時的預期隊伍」（三隻不剋制首領的妖靈、等級＝該回等級帶上限＋3、該回預期境界加成、3 顆回春丹）模擬。
// 目標：無剋制隊伍 50–92%；帶剋制屬性的隊伍應明顯更高。用法：node tools/sim_bosses.mjs
import { MONSTERS, BEATS } from '../data/monsters.js';
import { SKILLS } from '../data/skills.js';
import { AREAS, REALMS } from '../data/world.js';
import { CHAPTERS } from '../data/chapters.js';
import { stats, createMonster } from '../js/logic/monster.js';
import { startBattle, resolveTurn } from '../js/logic/battle.js';

function mulberry32(a) { return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const EXPECT_REALM = { 3: 11, 4: 12, 5: 13, 6: 14, 7: 14, 8: 15, 9: 16, 10: 17 };
export function bossRate(k, counter, N = 800, seed = 5) {
  if (k < 3) return { rate: NaN, team: [], lv: 0, bossLv: 0 };
  const c = CHAPTERS.find((x) => x.n === k), B = AREAS[c.boss.area].boss, be = MONSTERS[B.species].element, bonus = REALMS[EXPECT_REALM[k]].bonus;
  const lv = AREAS[c.boss.area].levels[1] + 1, rng = mulberry32(seed + k);
  // 代表性隊伍：近兩回的兩隻配方妖靈＋一隻本回野生妖靈（無剋制版排除剋制與被剋屬性）
  const isCounter = (m) => BEATS[m.element] === be, neutral = (m) => !isCounter(m) && BEATS[be] !== m.element;
  const fus = Object.values(MONSTERS).filter((m) => m.fusionOnly && (m.chapter || 1) <= k && (m.chapter || 1) >= k - 2).reverse();
  const wild = Object.values(MONSTERS).filter((m) => !m.boss && !m.fusionOnly && (m.chapter || 1) === k);
  const team = counter ? [wild.find(isCounter), ...fus.filter(neutral).slice(0, 2)] : [...fus.filter(neutral).slice(0, 2), wild.find(neutral)];
  let wins = 0;
  for (let i = 0; i < N; i++) {
    const party = team.map((m, j) => { const x = createMonster(m.id, lv, j + 1); x.hp = stats(x, bonus).hp; return x; });
    let st = startBattle({ party, enemy: createMonster(B.species, B.level, 99), realmBonus: bonus, isBoss: true, canFlee: false }), pills = 3, n = 0;
    while (!st.over && n++ < 300) {
      const me = st.ally.party[st.ally.active]; let act;
      if (me.hp <= 0) act = { type: 'switch', to: st.ally.party.findIndex((m) => m.hp > 0) };
      else if (me.hp < stats(me, bonus).hp * .3 && pills > 0) { act = { type: 'item', item: 'heal_s', target: st.ally.active }; pills--; }
      else { const sk = MONSTERS[me.species].skills.map((id) => SKILLS[id]).filter((s) => s.power).sort((a, b) => b.power * (BEATS[b.element] === be ? 1.5 : BEATS[be] === b.element ? .67 : 1) - a.power * (BEATS[a.element] === be ? 1.5 : BEATS[be] === a.element ? .67 : 1))[0]; act = { type: 'skill', skill: sk.id }; }
      st = resolveTurn(st, act, rng).state;
    }
    if (st.result === 'win') wins++;
  }
  return { rate: wins / N, team: team.map((m) => m.id), lv, bossLv: B.level };
}
if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}` || process.argv[1].endsWith('sim_bosses.mjs')) {
  for (const c of CHAPTERS.filter((x) => x.n >= 3)) {
    const a = bossRate(c.n, false), b = bossRate(c.n, true);
    console.log(`第${c.n}回 ${c.boss.name} Lv.${a.bossLv} vs 隊伍 Lv.${a.lv}｜無剋制 ${(a.rate * 100).toFixed(0)}%（${a.team.join(',')}）｜帶剋制 ${(b.rate * 100).toFixed(0)}%`);
  }
}
