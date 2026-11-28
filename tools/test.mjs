// node tools/test.mjs —— 純邏輯測試與平衡模擬（不依賴瀏覽器）
import assert from 'node:assert/strict';
import { ELEMENTS, BEATS, MONSTERS } from '../data/monsters.js';
import { SKILLS } from '../data/skills.js';
import { RECIPES, REALMS, ITEMS, AREAS, QUESTS, START_QUESTS } from '../data/world.js';
import { stats, createMonster, xpToLevel, gainXp } from '../js/logic/monster.js';
import { startBattle, resolveTurn, enemyAction, damage, elementMult, effStats, DMG_DIV } from '../js/logic/battle.js';
import { catchChance } from '../js/logic/capture.js';
import { fusionResult, fuse } from '../js/logic/fusion.js';
import { addCultivation, canBreakthrough, breakthrough, realmBonus, levelCap } from '../js/logic/realm.js';
import { notify, claim } from '../js/logic/quests.js';
import { explore } from '../js/logic/explore.js';
import { newGame, addMonster, healAll, useItem, buyItem, serialize, deserialize } from '../js/logic/state.js';

let passed = 0, failed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log(`  ok   ${name}`); } catch (e) { failed++; console.log(`  FAIL ${name}\n       ${e.message.split('\n').join('\n       ')}`); }
}
const J = (o) => JSON.stringify(o);
function mulberry32(a) {
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const SP_OF = { metal: 'bellfinch', wood: 'moss', earth: 'pebble', water: 'dewfrog', fire: 'emberkit' };
const SK_OF = { metal: 'featherBlade', wood: 'vine', earth: 'rock', water: 'bubble', fire: 'spark' };

console.log('== 基礎 ==');
test('stats / xp / gainXp', () => {
  const m = createMonster('moss', 4, 1);
  assert.deepEqual(stats(m), { hp: 61, atk: 17, def: 17, spd: 13 });
  assert.ok(stats(m, 1.16).hp > stats(m).hp);
  const before = J(m);
  const r = gainXp(m, 500, 6);
  assert.equal(J(m), before);
  assert.equal(r.mon.level, 6);
  assert.ok(r.levelsGained === 2 && r.mon.hp > m.hp);
  assert.ok(r.mon.xp < xpToLevel(6));
});
test('realm: 練氣九層停住、突破需丹藥', () => {
  let h = { name: 'x', realm: 0, cultivation: 0, stones: 0 };
  let r = addCultivation(h, 30);
  assert.equal(r.hero.realm, 1); assert.equal(r.events[0].t, 'levelUp');
  r = addCultivation(h, 999999);
  assert.equal(r.hero.realm, 8);
  assert.equal(r.hero.cultivation, REALMS[8].xpToNext);
  assert.ok(Number.isFinite(r.hero.cultivation));
  assert.equal(canBreakthrough(r.hero, { pill: 0 }), false);
  assert.equal(canBreakthrough(r.hero, { pill: 1 }), true);
  const b = breakthrough(r.hero, { pill: 1 });
  assert.equal(b.hero.realm, 9); assert.equal(b.items.pill, 0);
  assert.equal(realmBonus(r.hero), REALMS[8].bonus); assert.equal(levelCap(r.hero), REALMS[8].levelCap);
  const z = addCultivation(b.hero, 500);
  assert.ok(Number.isFinite(z.hero.cultivation));
});

console.log('== 1. 五行相剋 ==');
test('五組相剋與反向', () => {
  assert.equal(ELEMENTS.length, 5);
  for (const e of ELEMENTS) {
    const v = BEATS[e];
    assert.deepEqual(elementMult(e, v), { mult: 1.5, eff: 'super' }, `${e}>${v}`);
    assert.deepEqual(elementMult(v, e), { mult: 0.67, eff: 'weak' }, `${v}<${e}`);
    // 經 damage() 與實際物種驗證
    const atk = createMonster('moss', 10, 1), def = createMonster(SP_OF[v], 10, 2);
    assert.equal(damage(atk, def, SK_OF[e], 1, 1, () => 0.5).eff, 'super');
    const atk2 = createMonster(SP_OF[v], 10, 1), def2 = createMonster(SP_OF[e], 10, 2);
    assert.equal(damage(atk2, def2, SK_OF[v], 1, 1, () => 0.5).eff, 'weak');
  }
  assert.deepEqual(BEATS, { metal: 'wood', wood: 'earth', earth: 'water', water: 'fire', fire: 'metal' });
  assert.equal(elementMult('metal', 'metal').eff, 'normal');
});
test('傷害公式', () => {
  const a = createMonster('moss', 10, 1), d = createMonster('pebble', 10, 2);
  const sa = stats(a), sd = stats(d);
  const r = damage(a, d, 'vine', 1, 1, () => 0.5); // 無暴擊、變異 1.0、木剋土
  assert.equal(r.damage, Math.max(1, Math.floor(sa.atk * 40 / DMG_DIV * 1.5 - sd.def / 4)));
  assert.equal(r.crit, false);
  const c = damage(a, d, 'vine', 1, 1, () => 0.01); // 暴擊
  assert.equal(c.crit, true); assert.ok(c.damage > r.damage);
  a.buffs.atk = 2; assert.ok(damage(a, d, 'vine', 1, 1, () => 0.5).damage > r.damage);
  assert.equal(effStats({ ...a, buffs: { atk: 9, def: -9, spd: 0 } }).atk, stats(a).atk * 1.5);
});

console.log('== 2. 合成表 ==');
test('配方封閉', () => {
  const fo = Object.values(MONSTERS).filter((m) => m.fusionOnly).map((m) => m.id);
  for (const r of RECIPES) {
    assert.ok(MONSTERS[r.a] && MONSTERS[r.b], `配方素材存在 ${r.a}+${r.b}`);
    assert.ok(MONSTERS[r.result], `產物存在 ${r.result}`);
    assert.ok(MONSTERS[r.result].fusionOnly, `${r.result} 應為 fusionOnly`);
  }
  for (const id of fo) assert.ok(RECIPES.some((r) => r.result === id), `${id} 至少一條配方`);
});
test('fusionResult 無序與規則', () => {
  const a = createMonster('moss', 6, 1), b = createMonster('bamboo', 4, 2);
  assert.equal(fusionResult(a, b).species, 'jadedeer');
  assert.equal(fusionResult(b, a).species, 'jadedeer');
  assert.equal(fusionResult(a, b).level, 7);
  const c = createMonster('pebble', 5, 3), d = createMonster('bellfinch', 8, 4);
  assert.deepEqual(fusionResult(c, d), { species: 'bellfinch', level: 9, recipe: false });
  assert.equal(fusionResult(d, c).species, 'bellfinch');
  const e = createMonster('pebble', 5, 5), f = createMonster('bellfinch', 5, 6);
  assert.equal(fusionResult(e, f).species, 'pebble'); // 同級取 monA
});

function gameWith(...specs) {
  let s = newGame('青禾');
  for (const [sp, lv] of specs) s = addMonster(s, createMonster(sp, lv, s.nextUid));
  return s;
}

console.log('== fuse / state ==');
test('fuse：配方、dex、任務、位置', () => {
  let s = gameWith(['moss', 5], ['bamboo', 5], ['pebble', 5]);
  s.quests.active = ['m3', 's4'];
  const [a, b] = [s.party[0].uid, s.party[1].uid];
  const r = fuse(s, a, b, mulberry32(1));
  assert.ok(!r.error);
  assert.equal(r.mon.species, 'jadedeer'); assert.equal(r.mon.level, 6); // 平均 5+2=7，但練氣一層上限 6
  assert.equal(r.state.party.length, 2);
  assert.equal(r.state.party[0].uid, r.mon.uid);
  assert.ok(r.state.dex.caught.jadedeer && r.state.dex.seen.jadedeer);
  assert.ok(r.state.quests.done.m3 && r.state.quests.done.s4);
  assert.ok(r.completed.includes('m3') && r.completed.includes('s4'));
  assert.equal(fuse(s, a, a, mulberry32(1)).error, 'same');
  assert.equal(fuse(s, a, 999, mulberry32(1)).error, 'notFound');
  // 只剩兩隻時仍可煉，產物在 party
  let t = gameWith(['moss', 3], ['pebble', 3]);
  const r2 = fuse(t, t.party[0].uid, t.party[1].uid, mulberry32(1));
  assert.equal(r2.state.party.length, 1);
  // party 滿 + bag：產物進 party
  let u = gameWith(['moss', 3], ['pebble', 3], ['dewfrog', 3], ['emberkit', 3]);
  assert.equal(u.bag.length, 1);
  const r3 = fuse(u, u.party[0].uid, u.bag[0].uid, mulberry32(1));
  assert.equal(r3.state.party.length, 3); assert.equal(r3.state.bag.length, 0);
});
test('state：newGame / addMonster / healAll / useItem / buyItem', () => {
  const s = newGame('青禾');
  assert.deepEqual(s.items, { tali: 3, heal_s: 3 });
  assert.equal(s.hero.stones, 50); assert.deepEqual(s.quests.active, START_QUESTS); assert.equal(s.location, 'town');
  let g = gameWith(['moss', 4], ['pebble', 4], ['dewfrog', 4], ['emberkit', 4]);
  assert.equal(g.party.length, 3); assert.equal(g.bag.length, 1);
  g.party[0].hp = 10;
  const u = useItem(g, 'heal_s', g.party[0].uid);
  assert.ok(u.ok && u.state.party[0].hp > 10 && u.state.items.heal_s === 2);
  assert.equal(useItem(g, 'tali', g.party[0].uid).ok, false);
  assert.equal(useItem(u.state, 'heal_s', u.state.party[1].uid).error, 'full');
  const h = healAll(g);
  assert.equal(h.party[0].hp, stats(h.party[0]).hp);
  const b = buyItem(g, 'tali');
  assert.ok(b.ok && b.state.hero.stones === 35 && b.state.items.tali === 4);
  const poor = { ...g, hero: { ...g.hero, stones: 1 } };
  assert.equal(buyItem(poor, 'tali').ok, false);
});

console.log('== 3. 不變性 ==');
test('resolveTurn / fuse / notify / explore 不改輸入', () => {
  const rng = mulberry32(7);
  const party = [createMonster('moss', 6, 1), createMonster('emberkit', 6, 2)];
  const enemy = createMonster('bamboo', 5, 99);
  const st = startBattle({ party, enemy, realmBonus: 1.04 });
  const actions = [{ type: 'skill', skill: 'vine' }, { type: 'skill', skill: 'photo' }, { type: 'item', item: 'heal_s' },
    { type: 'switch', to: 1 }, { type: 'catch', item: 'tali' }, { type: 'flee' }, { type: 'bogus' }];
  for (const a of actions) {
    const before = J(st);
    resolveTurn(st, a, rng);
    assert.equal(J(st), before, `resolveTurn ${a.type}`);
  }
  const pj = J(party), ej = J(enemy); startBattle({ party, enemy }); assert.equal(J(party), pj); assert.equal(J(enemy), ej);
  const g = gameWith(['moss', 5], ['bamboo', 5]);
  let before = J(g); fuse(g, g.party[0].uid, g.party[1].uid, rng); assert.equal(J(g), before);
  before = J(g); notify(g, { type: 'defeat' }); assert.equal(J(g), before);
  before = J(g); claim(g, 'm1'); assert.equal(J(g), before);
  before = J(g); explore(g, 'forest', rng); assert.equal(J(g), before);
  before = J(g); addMonster(g, createMonster('pebble', 3, 77)); healAll(g); useItem(g, 'heal_s', 1); buyItem(g, 'tali'); assert.equal(J(g), before);
  const hero = g.hero, hj = J(hero); addCultivation(hero, 99); assert.equal(J(hero), hj);
});

console.log('== 戰鬥規則 ==');
function runSkillTurn(s, skill, seed = 3) { return resolveTurn(s, { type: 'skill', skill }, mulberry32(seed)); }
test('勝利事件、xp、cultivation、fainted 不再行動', () => {
  const m = createMonster('emberkit', 10, 1);
  const foe = createMonster('moss', 3, 2); foe.hp = 1;
  const st = startBattle({ party: [m], enemy: foe });
  const r = runSkillTurn(st, 'spark');
  const end = r.events.find((e) => e.t === 'end');
  assert.equal(r.state.over, true); assert.equal(r.state.result, 'win');
  assert.equal(end.xp, Math.floor(MONSTERS.moss.xpYield * 3 / 4)); assert.equal(end.cultivation, 12);
  assert.equal(resolveTurn(r.state, { type: 'skill', skill: 'spark' }, mulberry32(1)).events.length, 0);
});
test('我方倒下：needSwitch、換人時敵方不行動、全滅 lose', () => {
  const a = createMonster('moss', 3, 1); a.hp = 1;
  const b = createMonster('pebble', 3, 2);
  const foe = createMonster('blightjiao', 10, 3);
  const st = startBattle({ party: [a, b], enemy: foe, isBoss: true });
  const r = runSkillTurn(st, 'vine');
  assert.ok(r.events.some((e) => e.t === 'needSwitch'));
  assert.equal(r.state.over, false);
  assert.equal(resolveTurn(r.state, { type: 'skill', skill: 'rock' }, mulberry32(1)).invalid, true);
  const sw = resolveTurn(r.state, { type: 'switch', to: 1 }, mulberry32(1));
  assert.deepEqual(sw.events.map((e) => e.t), ['switch']);
  assert.equal(sw.state.ally.active, 1);
  const solo = startBattle({ party: [{ ...a }], enemy: foe, isBoss: true });
  const lost = runSkillTurn(solo, 'vine');
  assert.equal(lost.state.result, 'lose');
});
test('換下場清 buff；boss 不可逃不可收', () => {
  const a = createMonster('moss', 8, 1), b = createMonster('pebble', 8, 2);
  const foe = createMonster('blightjiao', 10, 3);
  let st = startBattle({ party: [a, b], enemy: foe, isBoss: true });
  assert.equal(st.canFlee, false);
  st.ally.party[0].buffs.atk = 2;
  const sw = resolveTurn(st, { type: 'switch', to: 1 }, mulberry32(2));
  assert.equal(sw.state.ally.party[0].buffs.atk, 0);
  assert.equal(resolveTurn(st, { type: 'flee' }, mulberry32(1)).invalid, true);
  assert.equal(resolveTurn(st, { type: 'catch', item: 'tali' }, mulberry32(1)).invalid, true);
});
test('技能效果：heal / atkUp / defDown', () => {
  const a = createMonster('moss', 8, 1); a.hp = 20;
  const foe = createMonster('dewfrog', 3, 2);
  const st = startBattle({ party: [a], enemy: foe });
  const r = runSkillTurn(st, 'photo', 5);
  assert.ok(r.events.some((e) => e.t === 'heal' && e.amount > 0));
  const e = createMonster('emberkit', 8, 3);
  const r2 = runSkillTurn(startBattle({ party: [e], enemy: createMonster('moss', 3, 4) }), 'rally', 5);
  assert.equal(r2.state.ally.party[0].buffs.atk, 1);
  const d = createMonster('dewfrog', 8, 5);
  const r3 = runSkillTurn(startBattle({ party: [d], enemy: createMonster('moss', 3, 4) }), 'slime', 5);
  assert.ok(r3.state.foe.mon.buffs.def <= 0);
});
test('收服：成功→caught；失敗→敵方行動', () => {
  const foe = createMonster('moss', 3, 2); foe.hp = 1;
  const st = startBattle({ party: [createMonster('moss', 8, 1)], enemy: foe });
  const ok = resolveTurn(st, { type: 'catch', item: 'tali_hi' }, () => 0);
  assert.equal(ok.state.result, 'caught'); assert.equal(ok.events[0].shakes, 3);
  const bad = resolveTurn(st, { type: 'catch', item: 'tali' }, () => 0.99);
  assert.equal(bad.events[0].success, false); assert.ok(bad.events[0].shakes <= 2);
  assert.ok(bad.events.some((e) => e.t === 'attack' && e.side === 'foe'));
  assert.equal(bad.state.over, false);
});
test('enemyAction：剋制技優先', () => {
  const foe = createMonster('emberkit', 5, 1); // spark(fire) rally
  const st = startBattle({ party: [createMonster('bellfinch', 5, 2)], enemy: foe }); // 火剋金
  assert.equal(enemyAction(st, () => 0).skill, 'spark');
  const boss = startBattle({ party: [createMonster('moss', 5, 2)], enemy: createMonster('blightjiao', 10, 3), isBoss: true });
  assert.equal(enemyAction(boss, () => 0).skill, 'blightWave');
});

test('enemyAction：偶爾使用有用的輔助招，且只在合理時機', () => {
  const foe = createMonster('moss', 8, 1); foe.hp = 5;   // photo（回復）：血量低時才會用
  const st = startBattle({ party: [createMonster('bellfinch', 8, 2)], enemy: foe });
  assert.equal(enemyAction(st, () => 0.9).skill, 'photo');        // 骰到輔助、血量低 → 回復
  assert.equal(enemyAction(st, () => 0.1).skill, 'vine');         // 沒骰到 → 照常攻擊
  const full = startBattle({ party: [createMonster('bellfinch', 8, 2)], enemy: createMonster('moss', 8, 3) });
  assert.equal(enemyAction(full, () => 0.9).skill, 'vine');       // 血量滿了不浪費回合回復
});
test('古方煉妖：等級不低於材料中較高者；一般合成維持平均＋2', () => {
  const r = RECIPES[0], a = createMonster(r.a, 30, 1), b = createMonster(r.b, 4, 2);
  assert.equal(fusionResult(a, b).level, 30);
  assert.equal(fusionResult(a, b).recipe, true);
});
test('境界：關卡境界溢出的修為突破後帶到下一境界', () => {
  const gi = REALMS.findIndex((x) => x.gate), h = { realm: gi, cultivation: 0, stones: 0 };
  const r = addCultivation(h, REALMS[gi].xpToNext + 100);
  assert.equal(r.hero.cultivation, REALMS[gi].xpToNext);
  assert.ok(r.hero.overflow > 0 && r.hero.overflow <= 100);
  const b = breakthrough(r.hero, { [REALMS[gi].gate]: 1 });
  assert.equal(b.hero.realm, gi + 1); assert.equal(b.hero.cultivation, r.hero.overflow); assert.equal(b.hero.overflow, 0);
});
test('存檔：空隊伍拒絕、缺巢狀欄位不拋例外', () => {
  const g = newGame('測'); const ok = { ...g, party: [createMonster('moss', 5, 1)], nextUid: 2 };
  const J = (x) => JSON.parse(JSON.stringify(x));
  assert.equal(deserialize(serialize({ ...ok, party: [], bag: [] })), null);
  const rescued = deserialize(serialize({ ...ok, party: [], bag: [createMonster('moss', 5, 1)] }));
  assert.equal(rescued.party.length, 1);
  const noDone = J(ok); delete noDone.quests.done; delete noDone.flags;
  assert.ok(deserialize(JSON.stringify(noDone)));
});

console.log('== 任務 / 探索 ==');
test('quests：鏈式、自動領獎、unlock、狀態型', () => {
  let g = gameWith(['moss', 4], ['pebble', 4]);
  let r = notify(g, { type: 'defeat' });
  assert.ok(r.completed.includes('m1'));
  assert.ok(r.state.quests.active.includes('m2') && r.state.quests.done.m1);
  assert.equal(r.state.items.tali, 6); assert.equal(r.state.hero.stones, 80);
  r = notify(r.state, { type: 'catch' });
  assert.deepEqual(r.completed, ['m2']); assert.equal(r.state.flags.cauldron, true);
  assert.ok(r.state.quests.active.includes('m3'));
  // s3 party 3 隻
  const g3 = addMonster(g, createMonster('dewfrog', 3, undefined));
  r = notify(g3, { type: 'talk' });
  assert.ok(r.completed.includes('s3'));
  // realm 狀態型
  let h = { ...g, quests: { active: ['m4'], done: {}, progress: {} }, hero: { ...g.hero, realm: 3 } };
  r = notify(h, { type: 'realm' });
  assert.deepEqual(r.completed, ['m4']); assert.equal(r.state.flags.valley, true); assert.ok(r.state.quests.active.includes('m5'));
  // explore 目標
  let e = { ...g, quests: { active: ['m5'], done: {}, progress: {} }, explore: { forest: 0, valley: 99 } };
  assert.equal(notify(e, { type: 'explore' }).completed.length, 0);
  e.explore.valley = 100; r = notify(e, { type: 'explore' });
  assert.equal(r.state.flags.boss, true);
  // boss 獎勵：修為走 addCultivation，九層上限
  let b = { ...g, quests: { active: ['m6'], done: {}, progress: {} } };
  r = notify(b, { type: 'boss' });
  assert.equal(r.state.hero.realm, 8); assert.equal(r.state.hero.cultivation, REALMS[8].xpToNext);
  assert.equal(r.state.items.pill, 1); assert.equal(r.state.flags.bossDefeated, true);
  assert.ok(r.state.quests.active.includes('m7'));
  assert.ok(r.rewards.m6.levelUps.length > 0);
  // catchKinds：dex
  let k = { ...g, quests: { active: ['s1'], done: {}, progress: {} } };
  k.dex.caught = { a: true, b: true, c: true };
  assert.deepEqual(notify(k, { type: 'catch' }).completed, ['s1']);
  // claim
  const c = claim(g, 'm1'); assert.ok(c.reward && c.state.quests.done.m1);
  assert.equal(claim(g, 'm5').reward, null);
});
test('explore：探索度、事件、boss、story 序列', () => {
  const rng = mulberry32(11);
  let g = newGame('x');
  const seen = { battle: 0, item: 0, stones: 0, story: 0 };
  for (let i = 0; i < 400; i++) {
    const r = explore(g, 'forest', rng);
    g = r.state;
    const ev = r.event;
    seen[ev.t]++;
    if (ev.t === 'battle') {
      assert.ok(ev.level >= AREAS.forest.levels[0] && ev.level <= AREAS.forest.levels[1]);
      assert.ok(AREAS.forest.table.some(([s]) => s === ev.species));
    }
    if (ev.t === 'story') assert.match(ev.id, /^ev_forest_[123]$/);
    if (ev.t === 'stones') assert.ok(ev.n >= 10 && ev.n <= 30);
  }
  assert.equal(g.explore.forest, 100);
  assert.equal(g.flags.story_forest, 3);
  assert.equal(seen.story, 3);
  assert.ok(seen.battle > 200 && seen.item > 40 && seen.stones > 0);
  // boss
  let v = { ...newGame('x'), explore: { forest: 0, valley: 95 }, flags: { boss: true } };
  const r = explore(v, 'valley', rng);
  assert.equal(r.event.t, 'boss'); assert.equal(r.state.explore.valley, 100);
  v.flags.bossDefeated = true;
  assert.notEqual(explore(v, 'valley', rng).event.t, 'boss');
  v.flags = {}; assert.notEqual(explore(v, 'valley', rng).event.t, 'boss');
});
test('serialize / deserialize', () => {
  let g = gameWith(['moss', 5], ['bamboo', 5], ['pebble', 4], ['dewfrog', 4]);
  g = notify(g, { type: 'defeat' }).state;
  g = addCultivation(g.hero, 99999) && { ...g, hero: addCultivation(g.hero, 99999).hero };
  const str = serialize(g);
  assert.ok(!str.includes('Infinity')); assert.ok(!str.includes('null')); assert.ok(!str.includes('xpToNext'));
  assert.equal(J(deserialize(str)), J(g));
  assert.equal(serialize(deserialize(str)), str);
  assert.equal(deserialize('not json'), null);
  assert.equal(deserialize('{"v":2}'), null);
  assert.ok(!serialize(newGame('a')).includes('Infinity'));
});

// ───────────────────────── 平衡模擬 ─────────────────────────
console.log('== 4. 平衡模擬（固定種子） ==');
const warns = [];
function weightedPick(list, rng) {
  const total = list.reduce((a, [, w]) => a + w, 0);
  let r = rng() * total;
  for (const [v, w] of list) { r -= w; if (r < 0) return v; }
  return list.at(-1)[0];
}
const bestPower = (mon) => MONSTERS[mon.species].skills.map((id) => SKILLS[id]).filter((s) => s.power > 0).sort((a, b) => b.power - a.power)[0].id;

const STARTER_LV = 5, BOSS_PARTY_LV = 12; // 試玩預期：起始 lv5；打首領時約練氣五層、隊伍 lv12
function simWild(starter, N, seed) {
  const rng = mulberry32(seed);
  let wins = 0, turns = 0;
  for (let i = 0; i < N; i++) {
    const sp = weightedPick(AREAS.forest.table, rng);
    const [lo, hi] = AREAS.forest.levels; const lv = lo + Math.floor(rng() * (hi - lo + 1));
    let st = startBattle({ party: [createMonster(starter, STARTER_LV, 1)], enemy: createMonster(sp, lv, 99), realmBonus: 1 });
    let n = 0;
    while (!st.over && n < 100) { st = resolveTurn(st, { type: 'skill', skill: bestPower(st.ally.party[st.ally.active]) }, rng).state; n++; }
    if (st.result === 'win') wins++;
    turns += n;
  }
  return { rate: wins / N, avgTurns: turns / N };
}

function simBoss(team, N, seed, bonus = 1.16, level = BOSS_PARTY_LV, area = 'valley') {
  const rng = mulberry32(seed);
  let wins = 0, pillsUsed = 0;
  for (let i = 0; i < N; i++) {
    const party = team.map((sp, k) => { const m = createMonster(sp, level, k + 1); m.hp = stats(m, bonus).hp; return m; });
    const boss = createMonster(AREAS[area].boss.species, AREAS[area].boss.level, 50);
    let st = startBattle({ party, enemy: boss, realmBonus: bonus, isBoss: true, canFlee: false });
    let pills = 3, n = 0;
    while (!st.over && n < 300) {
      const me = st.ally.party[st.ally.active];
      let act;
      if (me.hp <= 0) act = { type: 'switch', to: st.ally.party.findIndex((m) => m.hp > 0) };
      else if (me.hp / stats(me, bonus).hp < 0.35 && pills > 0) { act = { type: 'item', item: 'heal_s' }; pills--; pillsUsed++; }
      else {
        const foeEl = MONSTERS[AREAS[area].boss.species].element;
        const opts = MONSTERS[me.species].skills.map((id) => SKILLS[id]).filter((s) => s.power > 0);
        const sup = opts.filter((s) => elementMult(s.element, foeEl).eff === 'super');
        const pick = sup.length ? sup.sort((a, b) => b.power - a.power)[0]
          : opts.sort((a, b) => b.power * elementMult(b.element, foeEl).mult - a.power * elementMult(a.element, foeEl).mult)[0];
        act = { type: 'skill', skill: pick.id };
      }
      st = resolveTurn(st, act, rng).state; n++;
    }
    if (st.result === 'win') wins++;
  }
  return { rate: wins / N, pills: pillsUsed / N };
}
const pct = (x) => `${(x * 100).toFixed(1)}%`;

test('平衡：竹霧林 起始妖靈勝率（目標 >= 85%）與回合數（3–6）', () => {
  let tt = 0, tn = 0;
  for (const sp of ['moss', 'emberkit', 'dewfrog']) {
    const r = simWild(sp, 2000, 1234);
    console.log(`       ${sp.padEnd(9)} 勝率 ${pct(r.rate)}  平均回合 ${r.avgTurns.toFixed(2)}`);
    if (r.rate < 0.85) warns.push(`起始 ${sp} 勝率 ${pct(r.rate)} < 85%`);
    tt += r.avgTurns; tn++;
  }
  const avg = tt / tn;
  console.log(`       竹霧林平均戰鬥回合數（三隻平均）${avg.toFixed(2)}`);
  if (avg < 3 || avg > 6) warns.push(`竹霧林平均回合 ${avg.toFixed(2)} 不在 3–6`);
});
test('平衡：隊伍 lv12 三隻 + 3 顆回春丹 vs 首領（目標 50–90%）', () => {
  const teams = [['moss', 'emberkit', 'dewfrog'], ['pebble', 'moss', 'bellfinch'], ['rockrhino', 'jadedeer', 'azureqilin'], ['bamboo', 'magmashell', 'cloudkoi']];
  teams.forEach((t, i) => {
    const r = simBoss(t, 2000, 99 + i);
    console.log(`       隊伍 ${t.join('+')}  勝率 ${pct(r.rate)}  平均用丹 ${r.pills.toFixed(2)}`);
    if (i === 0 && (r.rate < 0.5 || r.rate > 0.9)) warns.push(`boss 戰（起始三隻）勝率 ${pct(r.rate)} 不在 50–90%`);
  });
});
test('收服機率曲線（catchRate .5：pebble / bellfinch）', () => {
  console.log('       血量     封靈符(x1)   上品封靈符(x1.8)');
  for (const ratio of [1, 0.5, 0.1]) {
    const m = createMonster('pebble', 5, 1); m.hp = Math.max(1, Math.round(stats(m).hp * ratio));
    const a = catchChance(m, ITEMS.tali.value), b = catchChance(m, ITEMS.tali_hi.value);
    console.log(`       ${String(Math.round(ratio * 100)).padStart(3)}%     ${pct(a).padStart(6)}       ${pct(b).padStart(6)}`);
  }
  const m = createMonster('pebble', 5, 1);
  assert.ok(catchChance(m, 1) < catchChance({ ...m, hp: 1 }, 1));
  assert.equal(catchChance(createMonster('blightjiao', 10, 1), 1.8), 0);
  assert.equal(catchChance(createMonster('jadedeer', 5, 1), 1.8), 0);
  assert.ok(catchChance({ ...createMonster('moss', 5, 1), hp: 1 }, 99) <= 0.95);
});
test('資料健全：任務/技能/區域引用', () => {
  for (const q of Object.values(QUESTS)) if (q.next) assert.ok(QUESTS[q.next], q.next);
  for (const m of Object.values(MONSTERS)) for (const s of m.skills) assert.ok(SKILLS[s], `${m.id}:${s}`);
  for (const a of Object.values(AREAS)) for (const [sp] of a.table) assert.ok(MONSTERS[sp] && !MONSTERS[sp].fusionOnly);
});

(await import('./test_ch2.mjs')).run({ test, warns, mulberry32, weightedPick, bestPower, simBoss, pct });
(await import('./test_campaign.mjs')).run({ test });
console.log(`\n${passed} passed, ${failed} failed`);
if (warns.length) { console.log('\n[平衡警告]'); warns.forEach((w) => console.log('  - ' + w)); } else console.log('\n[平衡] 全部達標');
process.exit(failed ? 1 : 0);
