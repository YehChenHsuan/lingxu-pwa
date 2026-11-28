// 煉妖鼎
import { RECIPES } from '../../data/world.js';
import { createMonster, stats } from './monster.js';
import { realmBonus , levelCap } from './realm.js';
import { notify } from './quests.js';

export function findRecipe(spA, spB) {
  return RECIPES.find((r) => (r.a === spA && r.b === spB) || (r.a === spB && r.b === spA)) || null;
}

// 配方無序；否則取等級較高者物種（同級取 monA），level = round((a+b)/2)+2
export function fusionResult(monA, monB) {
  const level = Math.max(1, Math.round((monA.level + monB.level) / 2) + 2);
  const recipe = findRecipe(monA.species, monB.species);
  // 古方煉出的妖靈至少不低於材料中較高的等級，避免跨章配方煉出來上不了場
  if (recipe) return { species: recipe.result, level: Math.max(level, monA.level, monB.level), recipe: true };
  const species = monB.level > monA.level ? monB.species : monA.species;
  return { species, level, recipe: false };
}

// 移除兩隻、產物放入 party（有空位，位置為被移除的第一隻 party 成員處）否則 bag。
// 失敗回傳 { state(原樣複製), mon:null, error }
export function fuse(state, uidA, uidB, rng) { // eslint-disable-line no-unused-vars
  const fail = (error) => ({ state: structuredClone(state), mon: null, error });
  if (uidA === uidB) return fail('same');
  const s = structuredClone(state);
  const locate = (uid) => {
    let i = s.party.findIndex((m) => m.uid === uid);
    if (i >= 0) return { list: 'party', i };
    i = s.bag.findIndex((m) => m.uid === uid);
    return i >= 0 ? { list: 'bag', i } : null;
  };
  const la = locate(uidA), lb = locate(uidB);
  if (!la || !lb) return fail('notFound');
  const monA = s[la.list][la.i], monB = s[lb.list][lb.i];
  const res = fusionResult(monA, monB);

  const partyIdx = [la, lb].filter((l) => l.list === 'party').map((l) => l.i);
  const insertAt = partyIdx.length ? Math.min(...partyIdx) : -1;
  s.party = s.party.filter((m) => m.uid !== uidA && m.uid !== uidB);
  s.bag = s.bag.filter((m) => m.uid !== uidA && m.uid !== uidB);

  const mon = createMonster(res.species, Math.min(res.level, levelCap(s.hero)), s.nextUid);   // 不可超過宿主境界的等級上限
  s.nextUid += 1;
  mon.hp = stats(mon, realmBonus(s.hero)).hp;
  if (s.party.length < 3) {
    if (insertAt >= 0) s.party.splice(Math.min(insertAt, s.party.length), 0, mon);
    else s.party.push(mon);
  } else s.bag.push(mon);

  s.dex.seen[res.species] = true;
  s.dex.caught[res.species] = true;

  let out = notify(s, { type: 'fuse' });
  const completed = [...out.completed];
  const rewards = { ...out.rewards };
  if (res.recipe) {
    const o2 = notify(out.state, { type: 'recipe' });
    out = o2;
    completed.push(...o2.completed);
    Object.assign(rewards, o2.rewards);
  }
  const placed = out.state.party.find((m) => m.uid === mon.uid) || out.state.bag.find((m) => m.uid === mon.uid);
  return { state: out.state, mon: placed, recipe: res.recipe, completed, rewards };
}
