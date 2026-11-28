// 妖靈實例邏輯（純函式）
import { MONSTERS } from '../../data/monsters.js';

const clone = (o) => structuredClone(o);

// base + growth*(level-1)，乘 realmBonus，取整
export function stats(mon, realmBonus = 1) {
  const sp = MONSTERS[mon.species];
  const f = (k) => Math.floor((sp.base[k] + sp.growth[k] * (mon.level - 1)) * realmBonus + 1e-9);
  return { hp: f('hp'), atk: f('atk'), def: f('def'), spd: f('spd') };
}

export function createMonster(species, level, uid) {
  const mon = { uid, species, level, xp: 0, hp: 0, buffs: { atk: 0, def: 0, spd: 0 } };
  mon.hp = stats(mon, 1).hp;
  return mon;
}

// 升到下一級所需經驗
export function xpToLevel(level) {
  return 10 + 2 * level * level;
}

// 加經驗；level 不超過 levelCap。升級時依「最大血量增加量」補血。回傳新物件。
export function gainXp(mon, amount, levelCap = Infinity) {
  const m = clone(mon);
  let levelsGained = 0;
  m.xp += Math.max(0, Math.floor(amount));
  while (m.level < levelCap && m.xp >= xpToLevel(m.level)) {
    m.xp -= xpToLevel(m.level);
    const before = stats(m, 1).hp;
    m.level += 1;
    levelsGained += 1;
    if (m.hp > 0) m.hp += stats(m, 1).hp - before;
  }
  if (m.level >= levelCap) m.xp = Math.min(m.xp, xpToLevel(m.level) - 1);
  return { mon: m, levelsGained };
}
