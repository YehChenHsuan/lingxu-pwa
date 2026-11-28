// 存檔根物件與狀態操作（純函式，皆回傳新物件）
import { ITEMS, SHOP, START_QUESTS, CH2_SIDE_QUESTS, CHAPTER_CHAIN, AREAS } from '../../data/world.js';
import { stats } from './monster.js';
import { realmBonus } from './realm.js';

export const SAVE_VERSION = 2;

// 逐版遷移（每一步都要永久保留）。v1 → v2：第二回。已通關第一回的存檔補發 m8 與第二回支線、開放雲渡口。
const MIGRATIONS = {
  1: (o) => {
    o.explore = { cloudpath: 0, ...(o.explore || {}) };
    const q = o.quests || (o.quests = { active: [], done: {}, progress: {} });
    if (q.done && q.done.m7) {
      o.flags = { ...(o.flags || {}), dock: true };
      for (const id of ['m8', ...CH2_SIDE_QUESTS]) if (!q.done[id] && !(q.active || []).includes(id)) { (q.active || (q.active = [])).push(id); (q.progress || (q.progress = {}))[id] = 0; }
    }
    return o;
  },
};

// 讀檔時冪等地補發章節：上一回最終主線已完成、而本回首個主線還沒出現時，補發主線、支線並開放區域。
// 新增章節只要在 CHAPTER_CHAIN 加一筆，舊存檔就能接上，不必升存檔版本。
export function catchUpChapters(o) {
  const q = o.quests;
  for (const c of CHAPTER_CHAIN) {
    if (!q.done[c.last] || q.done[c.first] || q.active.includes(c.first)) continue;
    o.flags = { ...(o.flags || {}), [c.unlock]: true };
    for (const id of [c.first, ...c.sides]) if (!q.done[id] && !q.active.includes(id)) { q.active.push(id); q.progress = q.progress || {}; q.progress[id] = 0; }
  }
  return o;
}

export function newGame(heroName) {
  return {
    v: SAVE_VERSION,
    hero: { name: heroName, realm: 0, cultivation: 0, stones: 50 },
    party: [],
    bag: [],
    items: { tali: 3, heal_s: 3 },
    dex: { seen: {}, caught: {} },
    quests: { active: [...START_QUESTS], done: {}, progress: {} },
    flags: {},
    location: 'town',
    explore: Object.fromEntries(Object.keys(AREAS).map((a) => [a, 0])),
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
  // 必要欄位缺一不可：不完整的存檔直接拒絕，讓呼叫方回退到 .bak 備份，而不是讀成空背包、空任務
  if (!o || typeof o !== 'object' || !o.hero || !Array.isArray(o.party) || !o.items || typeof o.items !== 'object' || !o.quests || !Array.isArray(o.quests.active)) return null;
  let v = o.v | 0;
  if (v < 1 || v > SAVE_VERSION) return null;                 // 太舊或來自更新版本：拒絕，不硬讀
  // 缺的巢狀欄位先補齊；隊伍與靈寵袋都空的存檔無法遊玩，直接拒絕（讓呼叫方改讀備份）
  o.quests.done = o.quests.done || {}; o.quests.progress = o.quests.progress || {}; o.flags = o.flags || {}; o.bag = o.bag || [];
  if (!o.party.length && !o.bag.length) return null;
  if (!o.party.length) o.party = o.bag.splice(0, Math.min(3, o.bag.length));   // 隊伍空但袋裡有妖靈：自動編入
  try {
    while (v < SAVE_VERSION) { o = MIGRATIONS[v](o); v += 1; o.v = v; }
    catchUpChapters(o);
  } catch { return null; }
  const base = newGame(o.hero.name);
  // 修復舊版可能產生的重複 UID：重複者重新編號
  const seen = new Set(); let nu = Math.max(o.nextUid || 1, ...[...o.party, ...(o.bag || [])].map((m) => (m.uid | 0) + 1));
  const fix = (list) => (list || []).map((m) => { if (seen.has(m.uid)) m = { ...m, uid: nu++ }; seen.add(m.uid); return m; });
  o.party = fix(o.party); o.bag = fix(o.bag); o.nextUid = nu;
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
    nextUid: o.nextUid,
  };
}
