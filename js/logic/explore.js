// 探索：增加探索度並抽事件。
// 注意：item / stones 事件的獎勵由本函式直接寫入回傳的 state；battle / boss / story 只回報事件。
import { AREAS } from '../../data/world.js';

function weighted(list, rng) {
  const total = list.reduce((a, [, w]) => a + w, 0);
  let r = rng() * total;
  for (const [v, w] of list) {
    r -= w;
    if (r < 0) return v;
  }
  return list[list.length - 1][0];
}

function lootEvent(s, area, rng) {
  const pick = weighted(area.loot, rng);
  if (pick === 'stones') {
    const n = 10 + Math.floor(rng() * 21);
    s.hero.stones += n;
    return { t: 'stones', n };
  }
  s.items[pick] = (s.items[pick] || 0) + 1;
  return { t: 'item', item: pick, n: 1 };
}

export function explore(state, areaId, rng) {
  const s = structuredClone(state);
  const area = AREAS[areaId];
  if (!area) return { state: s, event: null };
  s.explore[areaId] = Math.min(100, (s.explore[areaId] || 0) + area.step);

  const b = area.boss;
  if (b && s.explore[areaId] >= b.at && s.flags[b.unlock || 'boss'] && s.flags[b.defeated || 'bossDefeated'] !== true) {
    return { state: s, event: { t: 'boss', species: b.species, level: b.level, flag: b.defeated || 'bossDefeated' } };
  }

  const { battle, item, story } = area.odds;
  const r = rng() * (battle + item + story);
  if (r < battle) {
    const species = weighted(area.table, rng);
    const [lo, hi] = area.levels;
    const level = lo + Math.floor(rng() * (hi - lo + 1));
    return { state: s, event: { t: 'battle', species, level } };
  }
  if (r < battle + item) return { state: s, event: lootEvent(s, area, rng) };

  const key = `story_${areaId}`;
  const idx = s.flags[key] || 0;
  if (idx < area.stories.length) {
    s.flags[key] = idx + 1;
    return { state: s, event: { t: 'story', id: area.stories[idx] } };
  }
  return { state: s, event: lootEvent(s, area, rng) };
}
