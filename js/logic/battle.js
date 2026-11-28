// 1 對 1 回合制戰鬥（純函式；亂數由 rng 傳入）
import { MONSTERS, BEATS } from '../../data/monsters.js';
import { SKILLS } from '../../data/skills.js';
import { ITEMS } from '../../data/world.js';
import { stats } from './monster.js';
import { catchChance } from './capture.js';

export const DMG_DIV = 34;
export const CRIT_RATE = 1 / 16;
export const CRIT_MULT = 1.5;
export const FLEE_RATE = 0.75;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const stageMult = (s) => 1 + 0.25 * clamp(s || 0, -2, 2);
const getSkill = (s) => (typeof s === 'string' ? SKILLS[s] : s);
const zeroBuffs = () => ({ atk: 0, def: 0, spd: 0 });

export function elementMult(skillElement, defElement) {
  if (BEATS[skillElement] === defElement) return { mult: 1.5, eff: 'super' };
  if (BEATS[defElement] === skillElement) return { mult: 0.67, eff: 'weak' };
  return { mult: 1, eff: 'normal' };
}

// 含境界加成與階級的有效能力
export function effStats(mon, bonus = 1) {
  const b = stats(mon, bonus);
  const bf = mon.buffs || {};
  return { hp: b.hp, atk: b.atk * stageMult(bf.atk), def: b.def * stageMult(bf.def), spd: b.spd * stageMult(bf.spd) };
}

// raw = atk_eff * power / DMG_DIV * eff * crit * (0.9+rng*0.2)；dmg = max(1, floor(raw - def_eff/4))
export function damage(attacker, defender, skill, realmAtk = 1, realmDef = 1, rng) {
  const sk = getSkill(skill);
  const a = effStats(attacker, realmAtk);
  const d = effStats(defender, realmDef);
  const { mult, eff } = elementMult(sk.element, MONSTERS[defender.species].element);
  const crit = rng() < CRIT_RATE;
  const raw = a.atk * sk.power / DMG_DIV * mult * (crit ? CRIT_MULT : 1) * (0.9 + rng() * 0.2);
  return { damage: Math.max(1, Math.floor(raw - d.def / 4)), eff, crit };
}

export function startBattle({ party, enemy, realmBonus = 1, isBoss = false, canFlee = true }) {
  const p = structuredClone(party);
  p.forEach((m) => { m.buffs = zeroBuffs(); });
  const foe = structuredClone(enemy);
  foe.buffs = zeroBuffs();
  const first = p.findIndex((m) => m.hp > 0);
  return {
    turn: 1,
    ally: { party: p, active: first >= 0 ? first : 0 },
    foe: { mon: foe },
    realmBonus,
    isBoss,
    canFlee: canFlee && !isBoss,
    over: false,
    result: null,
  };
}

// 簡單 AI：有剋制技優先，否則威力最大
export function enemyAction(state, rng) {
  const foe = state.foe.mon;
  const target = MONSTERS[state.ally.party[state.ally.active].species].element;
  const list = MONSTERS[foe.species].skills.map((id) => SKILLS[id]);
  const dmg = list.filter((s) => s.power > 0);
  // 偶爾（約 25%）使用有用的輔助招：血量低時回復、自身強化未滿階、對手防禦還沒被壓到最低
  const ally = state.ally.party[state.ally.active];
  const useful = list.filter((s) => {
    if (s.power > 0 || !s.effect) return false;
    const e = s.effect;
    if (e.type === 'heal') return foe.hp < stats(foe, 1).hp * .55;
    if (e.type === 'defDown') return (ally.buffs.def || 0) > -2;
    return (foe.buffs[e.type.replace(/Up$/, '')] || 0) < 2;
  });
  if (useful.length && dmg.length && rng() >= .75) return { type: 'skill', skill: useful[0].id };
  const pool = dmg.length ? dmg : list;
  const supers = pool.filter((s) => BEATS[s.element] === target);
  const best = (arr) => arr.reduce((a, b) => (b.power > a.power ? b : a));
  return { type: 'skill', skill: best(supers.length ? supers : pool).id };
}

const sideMon = (s, side) => (side === 'ally' ? s.ally.party[s.ally.active] : s.foe.mon);
const sideBonus = (s, side) => (side === 'ally' ? s.realmBonus : 1);
const hasReserve = (s) => s.ally.party.some((m, i) => i !== s.ally.active && m.hp > 0);

function doSkill(s, side, skillId, rng, ev) {
  const sk = getSkill(skillId);
  const other = side === 'ally' ? 'foe' : 'ally';
  const me = sideMon(s, side);
  const tgt = sideMon(s, other);
  const hit = rng() < sk.acc;
  let dmg = 0, eff = 'normal', crit = false;
  if (hit && sk.power > 0) {
    const r = damage(me, tgt, sk, sideBonus(s, side), sideBonus(s, other), rng);
    dmg = Math.min(r.damage, tgt.hp);
    eff = r.eff; crit = r.crit;
    tgt.hp -= dmg;
  }
  ev.push({ t: 'attack', side, skill: sk.id, damage: dmg, eff, miss: !hit, crit });
  if (!hit || !sk.effect) return;
  const e = sk.effect;
  if (e.type === 'heal') {
    const max = stats(me, sideBonus(s, side)).hp;
    const amount = Math.max(0, Math.min(max - me.hp, Math.floor(max * e.value)));
    me.hp += amount;
    ev.push({ t: 'heal', side, amount });
    return;
  }
  const stat = e.type.replace(/(Up|Down)$/, '');
  const sign = e.type.endsWith('Down') ? -1 : 1;
  const who = e.target === 'self' ? side : other;
  const mon = sideMon(s, who);
  if (who !== side && mon.hp <= 0) return;
  const before = mon.buffs[stat] || 0;
  const after = clamp(before + sign * e.value, -2, 2);
  mon.buffs[stat] = after;
  ev.push({ t: 'buff', side: who, stat, value: after - before });
}

// 檢查戰鬥是否結束／需要換人。回傳 true 表示本回合不再有後續行動。
function checkEnd(s, ev) {
  const foe = s.foe.mon;
  if (foe.hp <= 0) {
    ev.push({ t: 'faint', side: 'foe' });
    const f = MONSTERS[foe.species];
    s.over = true; s.result = 'win';
    ev.push({ t: 'end', result: 'win', xp: Math.floor(f.xpYield * foe.level / 4), cultivation: foe.level * 4 });
    return true;
  }
  const a = sideMon(s, 'ally');
  if (a.hp <= 0) {
    a.buffs = zeroBuffs();
    ev.push({ t: 'faint', side: 'ally' });
    if (hasReserve(s)) { ev.push({ t: 'needSwitch' }); return true; }
    s.over = true; s.result = 'lose';
    ev.push({ t: 'end', result: 'lose' });
    return true;
  }
  return false;
}

function finish(s) {
  if (s.over) s.ally.party.forEach((m) => { m.buffs = zeroBuffs(); });
}

export function resolveTurn(state, action, rng) {
  if (state.over) return { state: structuredClone(state), events: [] };
  const s = structuredClone(state);
  const ev = [];
  const invalid = (text) => ({ state: structuredClone(state), events: [{ t: 'msg', text }], invalid: true });
  const active = sideMon(s, 'ally');
  const forced = active.hp <= 0;

  if (forced && action.type !== 'switch') return invalid('需要先換上可戰鬥的妖靈');

  const foeAct = () => {
    if (s.over) return true;
    const act = enemyAction(s, rng);
    doSkill(s, 'foe', act.skill, rng, ev);
    return checkEnd(s, ev);
  };

  switch (action.type) {
    case 'skill': {
      const sk = getSkill(action.skill);
      if (!sk || !MONSTERS[active.species].skills.includes(sk.id)) return invalid('無法使用該技能');
      const aSpd = effStats(active, s.realmBonus).spd;
      const fSpd = effStats(s.foe.mon, 1).spd;
      const allyFirst = aSpd === fSpd ? rng() < 0.5 : aSpd > fSpd;
      if (allyFirst) {
        doSkill(s, 'ally', sk.id, rng, ev);
        if (!checkEnd(s, ev)) foeAct();
      } else {
        if (!foeAct()) {
          doSkill(s, 'ally', sk.id, rng, ev);
          checkEnd(s, ev);
        }
      }
      break;
    }
    case 'item': {
      const it = ITEMS[action.item];
      if (!it || it.kind !== 'heal') return invalid('這個道具不能在戰鬥中使用');
      const idx = action.target ?? s.ally.active;
      const mon = s.ally.party[idx];
      if (!mon || mon.hp <= 0) return invalid('無法對該妖靈使用');
      const max = stats(mon, s.realmBonus).hp;
      if (mon.hp >= max) return invalid('體力已滿');
      const amount = Math.min(max - mon.hp, Math.floor(max * it.value));
      mon.hp += amount;
      ev.push({ t: 'heal', side: 'ally', amount, index: idx, item: it.id });
      foeAct();
      break;
    }
    case 'switch': {
      const to = action.to;
      const next = s.ally.party[to];
      if (!next || next.hp <= 0 || to === s.ally.active) return invalid('無法換上該妖靈');
      active.buffs = zeroBuffs();
      s.ally.active = to;
      ev.push({ t: 'switch', side: 'ally', to });
      if (!forced) foeAct();
      break;
    }
    case 'catch': {
      const foe = s.foe.mon;
      const it = ITEMS[action.item];
      if (s.isBoss || !it || it.kind !== 'talisman') return invalid('無法收服');
      const chance = catchChance(foe, it.value);
      if (chance <= 0) return invalid('無法收服');
      const success = rng() < chance;
      const shakes = success ? 3 : Math.floor(rng() * 3);
      ev.push({ t: 'catchTry', chance, shakes, success, item: it.id });
      if (success) {
        s.over = true; s.result = 'caught';
        ev.push({ t: 'end', result: 'caught' });
      } else foeAct();
      break;
    }
    case 'flee': {
      if (!s.canFlee || s.isBoss) return invalid('無法逃跑');
      const success = rng() < FLEE_RATE;
      ev.push({ t: 'flee', success });
      if (success) {
        s.over = true; s.result = 'flee';
        ev.push({ t: 'end', result: 'flee' });
      } else foeAct();
      break;
    }
    default:
      return invalid('未知的指令');
  }

  if (!forced) s.turn += 1;
  finish(s);
  return { state: s, events: ev };
}
