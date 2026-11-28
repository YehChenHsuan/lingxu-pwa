// 境界／修為
import { REALMS, BREAKTHROUGH_ITEM } from '../../data/world.js';

const TOP_QI = 8; // 練氣九層（index 8）；之後需 breakthrough()

export function realmBonus(hero) { return REALMS[hero.realm].bonus; }
export function levelCap(hero) { return REALMS[hero.realm].levelCap; }

// 練氣九層滿了停在 xpToNext，要築基丹才能突破；築基之後照常升級，最後一個境界（Infinity）只累加。
export function addCultivation(hero, amount) {
  const h = { ...hero };
  const events = [];
  h.cultivation = (h.cultivation || 0) + Math.max(0, amount);
  while (h.realm !== TOP_QI && h.realm < REALMS.length - 1 && h.cultivation >= REALMS[h.realm].xpToNext) {
    h.cultivation -= REALMS[h.realm].xpToNext;
    h.realm += 1;
    events.push({ t: 'levelUp', realm: h.realm });
  }
  if (h.realm === TOP_QI) h.cultivation = Math.min(h.cultivation, REALMS[TOP_QI].xpToNext);
  return { hero: h, events };
}

export function canBreakthrough(hero, items) {
  return hero.realm === TOP_QI
    && hero.cultivation >= REALMS[TOP_QI].xpToNext
    && (items?.[BREAKTHROUGH_ITEM] || 0) >= 1;
}

export function breakthrough(hero, items) {
  if (!canBreakthrough(hero, items)) return { hero: { ...hero }, items: { ...items } };
  const it = { ...items, [BREAKTHROUGH_ITEM]: items[BREAKTHROUGH_ITEM] - 1 };
  return { hero: { ...hero, realm: hero.realm + 1, cultivation: 0 }, items: it };
}
