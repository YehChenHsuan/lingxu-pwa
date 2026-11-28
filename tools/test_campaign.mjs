// 章節資料完整性：劇本 id 不重複、章節／據點／區域引用的場景都存在、章節鏈與任務一致、配方與技能引用正確
import assert from 'node:assert/strict';
import { STORY, STORY_PARTS } from '../data/stories.js';
import { CHAPTERS, HUBS, SPEAKERS } from '../data/chapters.js';
import { AREAS, QUESTS, CHAPTER_CHAIN, REALMS, ITEMS, RECIPES } from '../data/world.js';
import { MONSTERS } from '../data/monsters.js';
import { SKILLS } from '../data/skills.js';

export function run({ test }) {
  console.log('== 章節資料 ==');
  test('劇本場景 id 不重複', () => {
    const seen = new Map();
    STORY_PARTS.forEach((p, i) => { for (const k of Object.keys(p)) { assert.ok(!seen.has(k), `場景 ${k} 在第 ${seen.get(k) + 1} 與第 ${i + 1} 份劇本重複`); seen.set(k, i); } });
  });
  test('章節、據點、區域引用的場景都存在', () => {
    const need = [];
    for (const c of CHAPTERS) {
      need.push(c.ending, c.intro, c.hubFirst, ...c.areas.map((a) => a.enter));
      if (c.boss) need.push(c.boss.before, c.boss.after, c.boss.unlockStory, ...c.boss.scenes);
    }
    for (const h of Object.values(HUBS)) for (const n of h.npcs) { const t = n.talk || {}; need.push(t.story, t.heal, ...(t.rotate || [])); }
    for (const a of Object.values(AREAS)) need.push(...(a.stories || []));
    for (const id of need.filter(Boolean)) assert.ok(STORY[id] && STORY[id].length, `缺少場景 ${id}`);
  });
  test('劇本說話者都有名字（含各回 NPC）', () => {
    const known = new Set(['hero', 'lulu', 'suyao', 'mayor', 'shop', 'healer', 'boss', 'mystery', 'narr', 'boatman', ...Object.keys(SPEAKERS)]);
    for (const [id, lines] of Object.entries(STORY)) for (const l of lines) if (!l.cmd) assert.ok(known.has(l.who), `${id} 的說話者 ${l.who} 沒有對應名字`);
  });
  test('章節鏈與任務一致', () => {
    for (const c of CHAPTERS) { assert.ok(QUESTS[c.first], c.first); assert.ok(QUESTS[c.last], c.last); assert.ok(HUBS[c.hub], c.hub); for (const a of c.areas) assert.ok(AREAS[a.id], a.id); }
    for (const ch of CHAPTER_CHAIN) {
      assert.equal(QUESTS[ch.last].next, ch.first, `${ch.last}.next 應為 ${ch.first}`);
      for (const s of ch.sides) assert.ok(QUESTS[s], s);
      const c = CHAPTERS.find((x) => x.first === ch.first); assert.ok(c && c.unlock === ch.unlock, `第 ${ch.chapter} 回 unlock 不一致`);
    }
    // 主線串成一條：從 m1 走 next 一路到最後一回的 last
    let q = 'm1', n = 0; while (QUESTS[q].next && n++ < 500) q = QUESTS[q].next;
    assert.equal(q, CHAPTERS[CHAPTERS.length - 1].last);
  });
  test('首領、境界關卡、配方與技能引用正確', () => {
    for (const a of Object.values(AREAS)) { if (a.boss) assert.ok(MONSTERS[a.boss.species]?.boss, a.boss.species); for (const [sp] of a.table) assert.ok(MONSTERS[sp] && !MONSTERS[sp].fusionOnly && !MONSTERS[sp].boss, sp); }
    for (const r of REALMS) if (r.gate) assert.ok(ITEMS[r.gate], r.gate);
    for (const r of RECIPES) assert.ok(MONSTERS[r.a] && MONSTERS[r.b] && MONSTERS[r.result]?.fusionOnly, r.result);
    for (const m of Object.values(MONSTERS)) for (const k of m.skills) assert.ok(SKILLS[k], m.id + ':' + k);
    const keys = RECIPES.map((r) => [r.a, r.b].sort().join('+')); assert.equal(new Set(keys).size, keys.length, '配方重複');
  });
}
