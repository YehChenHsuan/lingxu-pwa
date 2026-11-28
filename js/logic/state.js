// 存檔根物件與狀態操作（純函式，皆回傳新物件）
import { ITEMS, SHOP, START_QUESTS } from '../../data/world.js';
import { stats } from './monster.js';
import { realmBonus } from './realm.js';

export function newGame(heroName) {
  return {
    v: 1,
    hero: { name: heroName, realm: 0, cultivation: 0, stones: 50 },
    party: [],
    bag: [],
    items: { tali: 3, heal_s: 3 },
    dex: { seen: {}, caught: {} },
    quests: { active: [...START_QUESTS], done: {}, progress: {} },
    flags: {},
    location: 'town',
    explore: { forest: 0, valley: 0 },
    nextUid: 1,
  };
}

// 加入妖靈（沒有 uid 就配發）；隊伍滿 3 隻放 bag；更新圖鑑。回傳新 state。
export function addMonster(state, mon) {
  const s = structuredClone(state);
  const m = structuredClone(mon);
  if (m.uid === undefined || m.uid === null) { m.uid = s.nextUid; }
  s.nextUid = Math.max(s.nextUid, m.uid + 1);
  if (s.party.length < 3) s.party.push(m); else s.bag.push(m);
  s.dex.seen[m.species] = true;
  s.dex.caught[m.species] = true;
  return s;
}

export function maxHp(state, mon) { return stats(mon, realmBonus(state.hero)).hp; }

export function healAll(state) {
  const s = structuredClone(state);
  for (const m of [...s.party, ...s.bag]) {
    m.hp = maxHp(s, m);
    m.buffs = { atk: 0, def: 0, spd: 0 };
  }
  return s;
}

export function consumeItem(state, itemId, n = 1) {
  const s = structuredClone(state);
  s.items[itemId] = Math.max(0, (s.items[itemId] || 0) - n);
  return s;
}

// 回復類道具。回傳 { state, ok, amount, error? }（失敗時 state 為原樣複製、不扣道具）
export function useItem(state, itemId, uid) {
  const s = structuredClone(state);
  const it = ITEMS[itemId];
  const fail = (error) => ({ state: s, ok: false, amount: 0, error });
  if (!it || it.kind !== 'heal') return fail('notHeal');
  if ((s.items[itemId] || 0) < 1) return fail('noItem');
  const mon = [...s.party, ...s.bag].find((m) => m.uid === uid);
  if (!mon) return fail('notFound');
  if (mon.hp <= 0) return fail('fainted');
  const max = maxHp(s, mon);
  if (mon.hp >= max) return fail('full');
  const amount = Math.min(max - mon.hp, Math.floor(max * it.value));
  mon.hp += amount;
  s.items[itemId] -= 1;
  return { state: s, ok: true, amount };
}

export function buyItem(state, itemId) {
  const s = structuredClone(state);
  const it = ITEMS[itemId];
  if (!it || !SHOP.includes(itemId)) return { state: s, ok: false, error: 'notForSale' };
  if (s.hero.stones < it.price) return { state: s, ok: false, error: 'noStones' };
  s.hero.stones -= it.price;
  s.items[itemId] = (s.items[itemId] || 0) + 1;
  return { state: s, ok: true };
}

export function serialize(state) {
  return JSON.stringify(state);
}

// 失敗（壞資料、版本不符）回傳 null
export function deserialize(str) {
  let o;
  try { o = JSON.parse(str); } catch { return null; }
  if (!o || typeof o !== 'object' || o.v !== 1 || !o.hero || !Array.isArray(o.party)) return null;
  const base = newGame(o.hero.name);
  return {
    ...base, ...o,
    hero: { ...base.hero, ...o.hero },
    bag: o.bag || [],
    items: o.items || {},
    dex: { seen: o.dex?.seen || {}, caught: o.dex?.caught || {} },
    quests: { active: o.quests?.active || [], done: o.quests?.done || {}, progress: o.quests?.progress || {} },
    flags: o.flags || {},
    explore: { ...base.explore, ...(o.explore || {}) },
    // 舊存檔缺 nextUid 時，避免與現有妖靈重複
    nextUid: Math.max(o.nextUid || 1, ...[...o.party, ...(o.bag || [])].map((m) => (m.uid | 0) + 1)),
  };
}
