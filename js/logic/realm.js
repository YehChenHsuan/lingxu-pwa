// 境界／修為。REALMS[i].gate 為「從第 i 境界突破到下一境界」所需的道具：修為滿了停住，要 breakthrough() 消耗道具才能突破。
import { REALMS } from '../../data/world.js';

const gateOf = (i) => REALMS[i] && REALMS[i].gate;

export function realmBonus(hero) { return REALMS[hero.realm].bonus; }
export function levelCap(hero) { return REALMS[hero.realm].levelCap; }

// 一般境界修為滿了自動升級；有關卡（gate）的境界停在上限；最後一個境界（Infinity）只累加。
export function addCultivation(hero, amount) {
  const h = { ...hero };
  const events = [];
  h.cultivation = (h.cultivation || 0) + Math.max(0, amount);
  while (!gateOf(h.realm) && h.realm < REALMS.length - 1 && h.cultivation >= REALMS[h.realm].xpToNext) {
    h.cultivation -= REALMS[h.realm].xpToNext;
    h.realm += 1;
    events.push({ t: 'levelUp', realm: h.realm });
  }
  if (gateOf(h.realm)) {
    // 關卡境界停在上限；溢出的修為暫存，突破後帶到下一境界（上限為下一境界所需的一半，避免一口氣連跳）
    const cap = REALMS[h.realm].xpToNext, extra = Math.max(0, h.cultivation - cap);
    h.cultivation = Math.min(h.cultivation, cap);
    if (extra) h.overflow = Math.min((h.overflow || 0) + extra, Math.floor((REALMS[h.realm + 1]?.xpToNext || 0) / 2));
  }
  return { hero: h, events };
}

export function breakthroughItem(hero) { return gateOf(hero.realm) || null; }

export function canBreakthrough(hero, items) {
  const g = gateOf(hero.realm);
  return !!g && hero.cultivation >= REALMS[hero.realm].xpToNext && (items?.[g] || 0) >= 1;
}

export function breakthrough(hero, items) {
  if (!canBreakthrough(hero, items)) return { hero: { ...hero }, items: { ...items } };
  const g = gateOf(hero.realm);
  return { hero: { ...hero, realm: hero.realm + 1, cultivation: hero.overflow || 0, overflow: 0 }, items: { ...items, [g]: items[g] - 1 } };
}
