// 場景與介面。遊戲規則全部在 js/logic/*（純函式），這裡只負責呼叫、播放事件與繪製。
import { cv, ctx, TAU, INK, clamp, lerp, easeOut, easeBack, easeInOut, rnd, K, V, resize, rr, txt, wrap, panel, bar, starPath, IMG, loadImages, sprite, background,
  img, UI, button, hitTest, FX, burst, ring, pop, shake, updateFX, shakeOffset, drawFX, TR, go, updateTR, drawTR, AU, audioInit, setMuted, SFX, playBGM, playJingle } from './engine.js';
import { MONSTERS, ELEMENT_NAME, ELEMENT_COLOR, BEATS, STARTERS } from '../data/monsters.js';
import { SKILLS } from '../data/skills.js';
import { REALMS, ITEMS, AREAS, SHOP, QUESTS, RECIPES } from '../data/world.js';
import { STORY } from '../data/stories.js';
import { CHAPTERS, HUBS, FINAL_CHAPTER, SPEAKERS } from '../data/chapters.js';
import { stats, createMonster, gainXp, xpToLevel } from './logic/monster.js';
import { startBattle, resolveTurn } from './logic/battle.js';
import { catchChance } from './logic/capture.js';
import { fusionResult, fuse } from './logic/fusion.js';
import { addCultivation, canBreakthrough, breakthrough, breakthroughItem, realmBonus, levelCap } from './logic/realm.js';
import { notify } from './logic/quests.js';
import { explore } from './logic/explore.js';
import { newGame, addMonster, healAll, useItem, buyItem, consumeItem, serialize, deserialize } from './logic/state.js';

const SAVE_KEY = 'lingxu.save.v1';
const rng = () => Math.random();
const WHO = { hero: ['沈青禾', 'hero'], lulu: ['錄錄', 'lulu'], suyao: ['蘇瑤', 'suyao'], mayor: ['秦鎮長', null], shop: ['阿福', null], healer: ['藥鋪掌櫃', null], boss: ['蝕心蛟', 'blightjiao'], mystery: ['黑衣人', null], narr: ['', null], boatman: ['老錨', 'boatman'], ...SPEAKERS };
// ── 章節查詢（全部讀 data/chapters.js）──
const chOfArea = a => CHAPTERS.find(c => c.areas.some(x => x.id === a)) || CHAPTERS[0];
const chOfHub = h => CHAPTERS.find(c => c.hub === h) || CHAPTERS[0];
const bossInfo = a => chOfArea(a).boss;
const areaHub = a => chOfArea(a).hub;
const areaMeta = a => chOfArea(a).areas.find(x => x.id === a) || {};
const chOpen = c => !c.unlock || !!(G() && G().flags[c.unlock]);
const areaOpen = a => { const m = areaMeta(a); return chOpen(chOfArea(a)) && (!m.unlock || !!G().flags[m.unlock]); };
const curChapter = () => [...CHAPTERS].reverse().find(chOpen) || CHAPTERS[0];
const ANIM_IMG = Object.entries(window.ANIMS || {}).flatMap(([sp, m]) => ['walk', 'hop'].filter(a => m[a]).map(a => 'anim_' + sp + '_' + a));
// 開機只載入核心（標題、主角、第一回、起始妖靈）；其他章節的圖第一次畫到時才下載
const CORE_IMG = ['bg_title', 'hero', 'lulu', 'suyao', 'cauldron', 'bg_town', 'bg_forest', 'bg_valley', 'pano_forest', 'pano_valley', ...STARTERS, ...STARTERS.flatMap(s => ['anim_' + s + '_walk', 'anim_' + s + '_hop'])].filter(id => !id.startsWith('anim_') || ANIM_IMG.includes(id));
const ALL_IMG = [...new Set([...ANIM_IMG, 'bg_title', 'hero', 'lulu', 'suyao', 'cauldron', ...Object.values(HUBS).flatMap(h => [h.bg, ...h.npcs.map(n => n.img).filter(Boolean)]), ...Object.values(AREAS).flatMap(a => [a.bg, 'pano_' + a.id]), ...Object.keys(MONSTERS)])];

// ═══════════════ 全域狀態 ═══════════════
const S = { exploreAt: null, hub: 'town', scroll: 0, alert: 0, petT: 0, scene: 'loading', game: null, load: 0, sheet: null, sheetT: 0, dlg: null, toasts: [], area: null, walk: 0, battle: null, starterPick: -1, fuse: { a: null, b: null, anim: 0, result: null }, inst: null, sel: null, idle: 0 };
window.__LX = S;
const G = () => S.game;
const hero = () => S.game.hero;
const allMons = () => [...G().party, ...G().bag];
const bonus = () => realmBonus(hero());
const maxHp = m => stats(m, bonus()).hp;
const mname = m => MONSTERS[m.species].name;
const realmName = () => REALMS[Math.min(hero().realm, REALMS.length - 1)].name;

// 存檔：先把上一份好的存檔留成 .bak，再寫新的；讀取時主檔壞掉就回退到 .bak 並告知玩家
function save() {
  if (!G() || !G().hero) return;
  try { const prev = localStorage.getItem(SAVE_KEY); if (prev && deserialize(prev)) localStorage.setItem(SAVE_KEY + '.bak', prev); localStorage.setItem(SAVE_KEY, serialize(G())); }
  catch (e) { if (!S.saveWarned) { S.saveWarned = true; toast('存檔失敗：瀏覽器儲存空間不足或被停用', '#f2665e'); } }
}
function readSave() { for (const k of [SAVE_KEY, SAVE_KEY + '.bak']) { try { const g = deserialize(localStorage.getItem(k)); if (g) return { g, bak: k !== SAVE_KEY }; } catch (e) { /* 這份壞了就試下一份 */ } } return null; }
function hasSave() { return !!readSave(); }
function loadSave() { const r = readSave(); if (!r) { toast('找不到可讀取的存檔，請開始新的旅程', '#f2665e'); return false; } S.game = r.g; S.resumeEnd = CHAPTERS.filter(c => r.g.flags['endPending' + c.n] && !r.g.flags[c.clearFlag]); if (r.bak) toast('主存檔損壞，已改用上一份備份', '#f7c948'); return true; }

// ═══════════════ 系統通知（叮！）═══════════════
function toast(text, color) { S.toasts.push({ text, color: color || '#f7c948', t: 0 }); SFX.ding(); }
function handleCompleted(res) {
  S.game = res.state;
  for (const c0 of res.completed || []) {
    const id = typeof c0 === 'string' ? c0 : (c0.id || c0.questId), q = QUESTS[id]; if (!q) continue;
    const rw = q.reward || {}, parts = [];
    if (rw.stones) parts.push('靈石×' + rw.stones);
    if (rw.cultivation) parts.push(rw.cultivation >= 9999 ? '天道饋贈修為' : '修為+' + rw.cultivation);
    for (const [k, n] of Object.entries(rw.items || {})) parts.push(ITEMS[k].name + '×' + n);
    toast('【叮！】完成任務「' + q.title + '」' + (parts.length ? '\n獲得 ' + parts.join('、') : ''));
    if (rw.unlock === 'cauldron') deferStory('cauldron_unlock');
    if (rw.unlock === 'valley') deferStory('valley_unlock');
    const bc = CHAPTERS.find(c => c.boss && (AREAS[c.boss.area].boss || {}).unlock === rw.unlock);
    if (bc) { if (bc.boss.unlockStory) deferStory(bc.boss.unlockStory); else if (bc.boss.unlockToast) toast(bc.boss.unlockToast, '#f2665e'); }
    const ec = CHAPTERS.find(c => c.last === id);
    if (ec) { setFlag('endPending' + ec.n); save(); deferStory(ec.ending, () => { setFlag('endPending' + ec.n, false); chapterCleared(ec); }); }   /* 結局播完前先記下「待播」，中途關閉重開仍會補播 */
  }
}
function quest(ev) { handleCompleted(notify(G(), ev)); }
// 一回結束：設旗標、宣告下一回，並直接播放下一回開場
function chapterCleared(c) {
  setFlag(c.clearFlag); const nx = CHAPTERS.find(x => x.n === c.n + 1); save();
  if (nx) { toast('【叮！】' + c.title.replace('　', '「') + '」完成！\n' + nx.title.replace('　', '「') + '」開啟！', '#f7c948'); if (nx.intro && !G().flags[nx.introSeen]) { setFlag(nx.introSeen); queueStory(nx.intro); } }
  else if (c.n < FINAL_CHAPTER) toast('【叮！】' + c.title.replace('　', '「') + '」完成！\n下一回製作中，敬請期待。', '#f7c948');
  else toast('【叮！】全篇完結！感謝宿主一路相伴。', '#f7c948');
  save();
}
// 戰鬥中觸發的劇情先排隊，等結算面板關閉（以及首領淨化劇情）之後才依序播放
function deferStory(id, then) { if (S.scene === 'battle' || S.battle) (S.afterBattle || (S.afterBattle = [])).push([id, then]); else queueStory(id, then); }
function flushAfterBattle() { const L = S.afterBattle || []; S.afterBattle = []; for (const [id, then] of L) queueStory(id, then); }
function checkAll() { quest({ type: 'realm' }); quest({ type: 'party' }); quest({ type: 'catchKinds' }); for (const a of Object.keys(AREAS)) quest({ type: 'explore', target: a }); }
function gainCultivation(n) {
  const r0 = hero().realm, res = addCultivation(hero(), n); S.game = { ...G(), hero: res.hero };
  if (hero().realm > r0) { SFX.levelUp(); toast('【叮！】宿主境界提升至「' + realmName() + '」\n妖靈全屬性提升、等級上限 ' + levelCap(hero())); }
  quest({ type: 'realm' });
}

// ═══════════════ 對話 ═══════════════
const storyQ = [];
function queueStory(id, then) { storyQ.push({ id, then }); if (!S.dlg) nextStory(); }
function nextStory() {
  const s = storyQ.shift(); if (!s) { S.dlg = null; return; }
  const lines = STORY[s.id] || []; S.dlg = { lines, i: 0, ch: 0, then: s.then, id: s.id }; if (!lines.length) endDlg();
}
function endDlg() { const t = S.dlg && S.dlg.then; S.dlg = null; if (t) t(); if (!S.dlg) nextStory(); }
function advanceDlg() {
  const d = S.dlg; if (!d) return; const L = d.lines[d.i]; if (!L) return endDlg();
  const full = fmt(L.text || '');
  if (d.ch < full.length) { d.ch = full.length; return; }
  d.i++; d.ch = 0; SFX.click(); stepCmd();
}
function stepCmd() { const d = S.dlg; const L = d && d.lines[d.i]; if (!d) return; if (!L) return endDlg(); if (L.cmd === 'chooseStarter') { d.i++; S.scene = 'starter'; S.dlgPaused = d; S.dlg = null; } }
const fmt = s => s.replace(/\{hero\}/g, hero() ? hero().name : '沈青禾');

// ═══════════════ 場景切換 ═══════════════
function toTown() { toHub(S.area ? areaHub(S.area) : (HUBS[G() && G().location] ? G().location : 'town')); }
function toHub(id) {
  if (!G()) return; if (!HUBS[id] || !chOpen(chOfHub(id))) id = 'town';
  prefetchChapter(chOfHub(id)); S.scene = 'town'; S.hub = id; S.area = null; S.game = { ...G(), location: id }; playBGM('town'); save();
  // 讀檔後補播：上次在結局對話播完前就關閉的章節結局
  if (S.resumeEnd) { const L = S.resumeEnd; S.resumeEnd = null; for (const c of L) queueStory(c.ending, () => { setFlag('endPending' + c.n, false); chapterCleared(c); }); }
  // 舊存檔補播：已開放但還沒看過開場的章節
  for (const c of CHAPTERS) if (c.intro && chOpen(c) && !G().flags[c.introSeen]) { setFlag(c.introSeen); queueStory(c.intro); }
  const hc = chOfHub(id); if (hc.hubFirst && !G().flags[hc.hubSeen]) { setFlag(hc.hubSeen); queueStory(hc.hubFirst); }
}
function prefetchChapter(c) { const ids = [HUBS[c.hub].bg, ...HUBS[c.hub].npcs.map(n => n.img), ...c.areas.flatMap(a => [AREAS[a.id].bg, 'pano_' + a.id, ...AREAS[a.id].table.map(t => t[0])]), c.boss && c.boss.img]; ids.filter(Boolean).forEach(img); }
function toArea(id) {
  if (!G()) return; if (!AREAS[id] || !areaOpen(id)) return toTown();
  S.scene = 'area'; S.area = id; S.game = { ...G(), location: id }; playBGM('explore'); save();
  const m = areaMeta(id); if (m.enter && !G().flags[m.seen]) { setFlag(m.seen); queueStory(m.enter); }
}
function setFlag(k, v = true) { S.game = { ...G(), flags: { ...G().flags, [k]: v } }; }
function startNew() {
  S.game = newGame('沈青禾'); S.scene = 'intro'; playBGM('title');
  queueStory('intro');
}
function chooseStarter(sp) {
  const mon = createMonster(sp, 5, G().nextUid); S.game = addMonster({ ...G(), nextUid: G().nextUid + 1 }, mon);
  S.game = markDex(G(), sp, true);
  burst(540, 900, 40, [ELEMENT_COLOR[MONSTERS[sp].element], '#fff', '#f7c948'], 900, { up: 200 }); SFX.caught();
  S.scene = 'intro'; queueStory('after_starter', () => queueStory('town_first', () => go(() => toTown())));
}
function markDex(g, sp, caught) { const dex = { seen: { ...g.dex.seen, [sp]: true }, caught: caught ? { ...g.dex.caught, [sp]: true } : g.dex.caught }; return { ...g, dex }; }

// ═══════════════ 探索 ═══════════════
function doExplore() {
  if (S.walk > 0 || S.dlg || S.pendingFight || S.alert > 0 || TR.on) return;
  if (!G().party.some(m => m.hp > 0)) { toast('【叮！】隊伍都沒力氣了，先回鎮上藥鋪休息吧。', '#f2665e'); return; }
  S.walk = 1.1; SFX.swoosh(); S.exploreAt = .12;
}
function resolveExplore() {
  {
    const res = explore(G(), S.area, rng); S.game = res.state; const e = res.event || {};
    quest({ type: 'explore', target: S.area });
    if (e.t === 'battle') { S.alert = .55; SFX.shake(); S.pendingFight = { species: e.species, level: e.level }; }
    else if (e.t === 'boss') { const bi = bossInfo(S.area); queueStory(bi.before, () => fight(AREAS[S.area].boss.species, AREAS[S.area].boss.level, true)); }
    else if (e.t === 'item') { pop(540, 900, '獲得 ' + ITEMS[e.item].name + '×' + (e.n || 1), '#f7c948', 64); SFX.heal(); }
    else if (e.t === 'stones') { pop(540, 900, '撿到靈石×' + e.n, '#9fe6ff', 64); SFX.bell(4); }
    else if (e.t === 'story') queueStory(e.id);
    save();
  }
}

// ═══════════════ 戰鬥 ═══════════════
function fight(species, level, isBoss) {
  const enemy = createMonster(species, level, -1);
  S.game = markDex(G(), species, false);
  let bs = startBattle({ party: G().party, enemy, realmBonus: bonus(), isBoss, canFlee: !isBoss });
  const first = bs.ally.party.findIndex(m => m.hp > 0); if (first >= 0 && first !== bs.ally.active) bs = { ...bs, ally: { ...bs.ally, active: first } };
  S.battle = { bs, q: [], cur: null, t: 0, disp: { ally: bs.ally.party[bs.ally.active].hp, foe: bs.foe.mon.hp }, anim: { ally: 0, foe: 0, allyHit: 0, foeHit: 0, allyFaint: 0, foeFaint: 0, tali: null }, msg: isBoss ? (bossInfo(S.area).appear + '，' + MONSTERS[species].name + '現身了！') : '黑霧中竄出狂化的' + MONSTERS[species].name + '！', menu: 'main', result: null, needSwitch: false, isBoss, intro: 0 };
  FX.flash = .8; FX.flashColor = '#fff'; shake(.4);
  go(() => { S.scene = 'battle'; playBGM(isBoss ? 'boss' : 'battle'); });
}
const B = () => S.battle;
const allyMon = () => B().bs.ally.party[B().bs.ally.active];
function act(action) {
  const b = B(); if (!b || b.q.length || b.cur || b.result) return;
  const prevActive = b.bs.ally.active;
  const r = resolveTurn(b.bs, action, rng);
  if (r.invalid) { b.msg = (r.events[0] && r.events[0].text) || '現在不能這麼做'; return; }
  if (action.type === 'switch') b.needSwitch = false;
  if (action.type === 'catch' || action.type === 'item') { S.game = consumeItem(G(), action.item, 1); save(); }   /* 用掉的道具立刻存檔，中途關閉不能靠重開退款 */
  b.next = r.state; b.q = r.events.slice(); b.menu = 'main'; b.prevActive = prevActive; nextEvent();
}
function nextEvent() {
  const b = B(); const e = b.q.shift();
  if (!e) { b.cur = null; finishTurn(); return; }
  b.cur = e; b.t = 0; b.dur = .9;
  const side = e.side, other = side === 'ally' ? 'foe' : 'ally';
  if (e.t === 'msg') { b.msg = e.text; b.dur = .9; }
  else if (e.t === 'attack') {
    const sk = SKILLS[e.skill]; b.msg = (side === 'ally' ? mname(b.bs.ally.party[b.bs.ally.active]) : MONSTERS[b.bs.foe.mon.species].name) + '使出「' + sk.name + '」！'; b.anim[side] = 1; b.dur = 1.05;
    b.hitAt = sk.power ? .38 : null; if (!sk.power) b.anim[side] = 0;
  } else if (e.t === 'heal') { b.msg = '體力回復了！'; b.disp[side] += e.amount; SFX.heal(); const p = spritePos(side); burst(p[0], p[1] - 200, 18, ['#9ff0b8', '#fff'], 400, { up: 300, grav: -200 }); }
  else if (e.t === 'buff') { const nm = { atk: '攻擊', def: '防禦', spd: '速度' }[e.stat] || e.stat; b.msg = (side === 'ally' ? '我方' : '對方') + nm + (e.value > 0 ? '提升了！' : '下降了！'); SFX.buff(); const p = spritePos(side); ring(p[0], p[1] - 180, 40, 260, .5, e.value > 0 ? '#f7c948' : '#a77bf3', 14); }
  else if (e.t === 'faint') { b.msg = (side === 'ally' ? mname(b.bs.ally.party[b.bs.ally.active]) : MONSTERS[b.bs.foe.mon.species].name) + '倒下了…'; b.anim[side + 'Faint'] = .001; SFX.faint(); b.dur = 1.1; }
  else if (e.t === 'switch') { if (side === 'ally') { b.bs = { ...b.bs, ally: { ...b.bs.ally, active: e.to } }; const m = b.bs.ally.party[e.to]; b.disp.ally = (b.next.ally.party[e.to] || m).hp; b.anim.allyFaint = 0; b.msg = '上吧，' + mname(m) + '！'; SFX.swoosh(); } }
  else if (e.t === 'catchTry') { b.msg = '丟出封靈符！'; b.anim.tali = { t: 0, shakes: e.shakes, success: e.success }; SFX.talisman(); b.dur = 1 + e.shakes * .55 + .6; }
  else if (e.t === 'flee') { b.msg = e.success ? '順利逃走了！' : '逃不掉！'; if (e.success) SFX.escape(); }
  else if (e.t === 'needSwitch') { b.needSwitch = true; b.dur = .1; }
  else if (e.t === 'end') { b.endEv = e; b.dur = .2; }
  else b.dur = .3;
}
function spritePos(side) { return side === 'ally' ? [330, 1250] : [720, 820]; }
function updateBattle(dt) {
  const b = B(); if (!b) return;
  b.intro = Math.min(1, b.intro + dt * 2);
  for (const k of ['ally', 'foe', 'allyHit', 'foeHit']) b.anim[k] = Math.max(0, b.anim[k] - dt * 2.2);
  for (const k of ['allyFaint', 'foeFaint']) if (b.anim[k] > 0) b.anim[k] = Math.min(1, b.anim[k] + dt * 1.6);
  if (b.anim.tali) b.anim.tali.t += dt;
  const e = b.cur; if (!e) return;
  b.t += dt;
  if (e.t === 'attack' && b.hitAt !== null && b.t >= b.hitAt) {
    b.hitAt = null; const tgt = e.side === 'ally' ? 'foe' : 'ally', p = spritePos(tgt);
    if (e.miss) { pop(p[0], p[1] - 260, '沒打中', '#cfd8ea', 60); SFX.miss(); }
    else {
      b.disp[tgt] = Math.max(0, b.disp[tgt] - e.damage); b.anim[tgt + 'Hit'] = 1; SFX.hit(e.eff);
      const col = ELEMENT_COLOR[SKILLS[e.skill].element];
      burst(p[0], p[1] - 200, e.eff === 'super' ? 30 : 16, [col, '#fff', col], e.eff === 'super' ? 900 : 600, { up: 150 });
      ring(p[0], p[1] - 200, 40, e.eff === 'super' ? 300 : 200, .35, col, 16);
      pop(p[0] + 60, p[1] - 300, '-' + e.damage, e.crit ? '#ffd54a' : '#fff', e.crit ? 92 : 76);
      if (e.eff === 'super') { pop(p[0], p[1] - 420, '五行相剋！', '#ff8a5c', 58); shake(.55); FX.flash = .25; FX.flashColor = col; }
      else if (e.eff === 'weak') { pop(p[0], p[1] - 420, '被剋制了…', '#b9c4dd', 50); shake(.15); }
      else shake(.3);
      if (e.crit) pop(p[0] - 80, p[1] - 380, '會心！', '#ffd54a', 56);
    }
  }
  if (e.t === 'catchTry' && b.anim.tali) {
    const T = b.anim.tali, sh = Math.floor((T.t - 1) / .55);
    if (T.t > 1 && sh >= 0 && sh < T.shakes && T.lastSh !== sh) { T.lastSh = sh; SFX.shake(); }
  }
  if (b.t >= b.dur) {
    if (e.t === 'catchTry') { const p = spritePos('foe'); if (e.success) { SFX.caught(); burst(p[0], p[1] - 160, 40, ['#f7c948', '#fff', '#9fe6ff'], 800, { up: 200 }); pop(p[0], p[1] - 300, '收服成功！', '#f7c948', 80); } else { b.anim.tali = null; pop(p[0], p[1] - 300, '掙脫了！', '#ff8a5c', 64); SFX.escape(); } }
    nextEvent();
  }
}
function finishTurn() {
  const b = B(); b.bs = b.next || b.bs; b.next = null;
  b.disp.ally = allyMon().hp; b.disp.foe = b.bs.foe.mon.hp;
  if (b.bs.over || b.endEv) return battleOver(b.bs.result || (b.endEv && b.endEv.result));
  if (b.needSwitch) { b.menu = 'switch'; b.msg = '選擇下一隻上場的妖靈'; }
  else b.msg = '要怎麼做？';
}
/* 戰鬥經驗：場上的妖靈拿全額，其餘還活著的隊員分到一半（讓後備隊員也能練起來） */
function grantXp(act, xp, lines) {
  const uids = G().party.filter(m => m.hp > 0 || m.uid === act.uid).map(m => m.uid);
  for (const uid of uids) {
    const i = G().party.findIndex(m => m.uid === uid); if (i < 0) continue;
    const gain = uid === act.uid ? xp : Math.max(1, Math.floor(xp / 2));
    const before = G().party[i], r = gainXp(before, gain, levelCap(hero())), party = G().party.slice();
    party[i] = { ...r.mon, hp: Math.min(maxHp(r.mon), before.hp + Math.max(0, maxHp(r.mon) - maxHp(before))) };   /* 升級補回的血量依宿主境界倍率計算 */
    S.game = { ...G(), party };
    if (r.levelsGained) lines.push(mname(r.mon) + ' 升到 Lv.' + r.mon.level + '！');
  }
}
function battleOver(result) {
  const b = B(); const ev = b.endEv || {}; let lines = [];
  // 把戰鬥中的血量寫回隊伍
  const byUid = {}; for (const m of b.bs.ally.party) byUid[m.uid] = m;
  S.game = { ...G(), party: G().party.map(m => byUid[m.uid] ? { ...m, hp: byUid[m.uid].hp, buffs: { atk: 0, def: 0, spd: 0 } } : m) };
  const foe = b.bs.foe.mon;
  if (result === 'win') {
    const act = allyMon(), xp = ev.xp || Math.round(MONSTERS[foe.species].xpYield * foe.level / 4), cult = ev.cultivation || foe.level * 4, stones = foe.level * 3 + (b.isBoss ? 120 : 0);
    grantXp(act, xp, lines);
    S.game = { ...G(), hero: { ...hero(), stones: hero().stones + stones } };
    lines.unshift('經驗 +' + xp, '修為 +' + cult, '靈石 +' + stones);
    gainCultivation(cult); quest({ type: 'defeat' });
    if (b.isBoss) { const fl = (AREAS[S.area].boss || {}).defeated || 'bossDefeated'; setFlag(fl); quest({ type: 'boss', flag: fl }); }
    playJingle('victory', SFX.win); b.result = { title: b.isBoss ? '淨化成功！' : '勝利！', lines, color: '#f7c948' };
  } else if (result === 'caught') {
    const mon = { ...foe, uid: G().nextUid, buffs: { atk: 0, def: 0, spd: 0 } }; const first = !Object.keys(G().dex.caught).length || !G().flags.firstCatch;
    S.game = addMonster({ ...G(), nextUid: G().nextUid + 1 }, mon); S.game = markDex(G(), foe.species, true);
    const inParty = G().party.some(m => m.uid === mon.uid);
    lines.push(MONSTERS[foe.species].name + ' 收進了萬靈錄！', inParty ? '已加入隊伍' : '隊伍已滿，送進靈寵袋');
    const cxp = Math.max(1, Math.round(MONSTERS[foe.species].xpYield * foe.level / 4)), ccult = Math.round(foe.level * 2);
    grantXp(allyMon(), cxp, lines); gainCultivation(ccult); lines.unshift('經驗 +' + cxp, '修為 +' + ccult);
    quest({ type: 'catch' }); quest({ type: 'catchKinds' }); quest({ type: 'party' });
    if (first) { setFlag('firstCatch'); b.after = () => queueStory('first_catch'); }
    b.result = { title: '收服成功！', lines, color: '#9fe6ff' };
  } else if (result === 'flee') { b.result = null; go(() => { S.battle = null; toArea(S.area); }); return; }
  else { // lose
    SFX.lose(); b.result = { title: '戰敗了…', lines: ['被錄錄傳送回' + HUBS[areaHub(S.area)].name, '靈石損失一半'], color: '#b9c4dd', lose: true };
  }
  save();
}
function closeResult() {
  const b = B(); const r = b.result; const after = b.after; const boss = b.isBoss;
  go(() => {
    S.battle = null;
    if (r && r.lose) { S.game = healAll({ ...G(), hero: { ...hero(), stones: Math.floor(hero().stones / 2) } }); toTown(); queueStory('lose'); flushAfterBattle(); }
    else if (boss) { const bi = bossInfo(S.area); toTown(); queueStory(bi.after, () => { if (bi.afterToast) toast(bi.afterToast); flushAfterBattle(); }); }
    else { toArea(S.area); if (after) after(); flushAfterBattle(); }
    checkAll(); save();
  });
}

// ═══════════════ 煉妖鼎 ═══════════════
function doFuse() {
  const f = S.fuse; if (!f.a || !f.b || f.anim) return;
  const res = fuse(G(), f.a, f.b, rng); if (res.error || !res.mon) { toast('無法煉化這兩隻妖靈', '#f2665e'); return; }
  f.anim = .001; f.pending = res; SFX.fuse();
}
function updateFuse(dt) {
  const f = S.fuse; if (!f.anim) return; f.anim += dt;
  if (f.anim > 1.6 && f.pending) {
    const res = f.pending; f.pending = null; S.game = res.state; S.game = markDex(G(), res.mon.species, true);
    f.result = res.mon; f.a = f.b = null; SFX.fuseDone(); shake(.6); FX.flash = .7; FX.flashColor = '#fff8d0';
    burst(540, 760, 60, ['#f7c948', '#fff', '#9fe6ff', '#f2a2c8', '#9ff0b8'], 1100, { up: 250 });
    handleCompleted({ state: G(), completed: res.completed || [] }); checkAll(); save();
  }
  if (f.anim > 4.5 && f.result === null) f.anim = 0;
}

// ═══════════════ 輸入 ═══════════════
const toV = e => ({ x: (e.clientX - V.ox) / V.S, y: (e.clientY - V.oy) / V.S });
cv.addEventListener('pointerdown', e => {
  e.preventDefault(); audioInit(); const p = toV(e); UI.px = p.x; UI.py = p.y; if (TR.on) return;
  const b = hitTest(p.x, p.y); if (b) { UI.hot = UI.active = b.id; return; }
  if (S.dlg && UI.layer === 3) { advanceDlg(); return; }
});
cv.addEventListener('pointermove', e => { const p = toV(e); UI.px = p.x; UI.py = p.y; const b = TR.on ? null : hitTest(p.x, p.y), id = b ? b.id : null; if (id !== UI.hot) { UI.hot = id; if (id && e.pointerType === 'mouse' && !UI.active) SFX.hover(); } cv.style.cursor = id ? 'pointer' : 'default'; });
function pend(e) {
  const p = toV(e);
  if (UI.active) { const b = hitTest(p.x, p.y); if (b && b.id === UI.active && !TR.on) { const st = UI.st[b.id]; if (st) st.vs = 5; SFX.click(); if (b.onClick) b.onClick(); } UI.active = null; if (e.pointerType !== 'mouse') UI.hot = null; }
}
cv.addEventListener('pointerup', pend); cv.addEventListener('pointercancel', pend);
addEventListener('keydown', e => { audioInit(); if (S.dlg && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); advanceDlg(); } });
['touchstart', 'touchmove', 'touchend', 'gesturestart', 'dblclick', 'contextmenu', 'selectstart'].forEach(t => document.addEventListener(t, e => e.preventDefault(), { passive: false }));
addEventListener('resize', resize); if (window.visualViewport) visualViewport.addEventListener('resize', resize);
document.addEventListener('visibilitychange', () => { if (!AU.ctx) return; if (document.hidden) { AU.ctx.suspend(); AU.el && AU.el.pause(); } else { AU.ctx.resume(); AU.el && AU.el.play().catch(() => { }); } });
let deferredInstall = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; });

// ═══════════════ 繪製：共用 ═══════════════
function elemBadge(el, x, y, r) { ctx.fillStyle = ELEMENT_COLOR[el]; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.lineWidth = r * .18; ctx.strokeStyle = INK; ctx.stroke(); txt(ELEMENT_NAME[el], x, y + 2, r * 1.1, { serif: true, lw: r * .25 }); }
function freeText() { const c = curChapter(); return G().flags[c.clearFlag] ? (c.n >= FINAL_CHAPTER ? '◆ 全篇完結，自由探索' : '◆ 下一回製作中，敬請期待') : '◆ 自由探索'; }
function hud() {
  const y = Math.max(V.top + 16, 24), h = hero(), r = REALMS[Math.min(h.realm, REALMS.length - 1)];
  panel(30, y, 1020, 140, 40);
  sprite('hero', 105, y + 132, 122, { shadow: false });
  txt(h.name, 190, y + 46, 42, { align: 'left', serif: true, fill: INK, stroke: null });
  txt(r.name, 190, y + 98, 34, { align: 'left', fill: '#a0611e', stroke: null });
  const f = r.xpToNext === Infinity ? 1 : h.cultivation / r.xpToNext;
  bar(450, y + 30, 360, 32, f, '#b28cff', '#7a58e0'); txt(r.xpToNext === Infinity ? '修為圓滿' : '修為 ' + h.cultivation + '/' + r.xpToNext, 630, y + 47, 24, { lw: 6 });
  ctx.fillStyle = '#59b8f0'; ctx.beginPath(); ctx.moveTo(470, y + 84); ctx.lineTo(486, y + 100); ctx.lineTo(470, y + 116); ctx.lineTo(454, y + 100); ctx.closePath(); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  txt('靈石 ' + h.stones, 500, y + 102, 32, { align: 'left', fill: INK, stroke: null });
  button('mute', 900, y + 20, 110, 96, { color: '#9fd6ff', dark: '#4f94c9', label: AU.muted ? '靜音' : '音效', size: 30, onClick: () => setMuted(!AU.muted) });
  // 任務追蹤條（線上遊戲式）：顯示目前主線，點了打開修煉面板
  const mq = G().quests.active.map(id => QUESTS[id]).find(q => q && q.kind === 'main');
  const ty = y + 152, tw = 760;
  button('tracker', 30, ty, tw, 84, { color: '#2b3a55', color2: '#36486a', dark: '#1a2338', rad: 30, onClick: () => openSheet('quest'), content: (cx, cy, w) => {
    txt(mq ? '◆ ' + mq.title : freeText(), 30, cy - 12, 30, { align: 'left', fill: '#ffd36a', stroke: null });
    if (mq) txt(mq.desc.slice(0, 22) + progressText(mq), 30, cy + 22, 24, { align: 'left', fill: '#dfe7ff', stroke: null, weight: '700' });
  } });
  if (canBreakthrough(hero(), G().items)) button('brk_quick', 800, ty, 250, 84, { color: '#ffd36a', dark: '#c98a1e', label: '可突破！', size: 34, pulse: true, onClick: () => openSheet('quest') });
}
// 底部只留四個大入口；子功能在面板內以分頁呈現
function navBar() {
  const y = Math.min(V.bot - 180, 1740);
  const items = [['map', '地圖', '#9fd6ff', '#4f94c9'], ['party', '夥伴', '#9ff0b8', '#3fa56a'], ['bag', '背包', '#f7d77a', '#c9a02a'], ['quest', '修煉', '#d7b8ff', '#8a5fd6']];
  items.forEach(([id, label], i) => { const [, , c, d] = items[i]; button('nav_' + id, 24 + i * 262, y, 246, 160, { color: c, dark: d, label, size: 48, rad: 44, badge: id === 'quest' && canBreakthrough(hero(), G().items), onClick: () => openSheet(id) }); });
}
function openSheet(id) { S.sheet = id; S.sheetT = 0; S.sel = null; if (id === 'fuse') S.fuse = { a: null, b: null, anim: 0, result: null }; }
function closeSheet() { S.sheet = null; S.sel = null; S.dexSel = null; }

// ═══════════════ 繪製：各場景 ═══════════════
function drawLoading() {
  background(null); txt('靈墟萬妖錄', 540, 820, 120, { serif: true, fill: '#f7c948', lw: 26 });
  bar(240, 980, 600, 40, S.load, '#f7c948', '#e0a02a'); txt('載入中 ' + Math.round(S.load * 100) + '%', 540, 1060, 40, { lw: 10 });
}
function titleChapter() { const r = readSave(); const f = r ? r.g.flags : {}; const c = [...CHAPTERS].reverse().find(x => !x.unlock || f[x.unlock]) || CHAPTERS[0]; return c.title + (f[c.clearFlag] ? (c.n >= FINAL_CHAPTER ? '　全篇完' : '　完') : ''); }
function drawTitle() {
  background('bg_title');
  ctx.fillStyle = 'rgba(255,248,230,.0)';
  const t = K.TIME, y0 = 430 + Math.sin(t * 1.4) * 8;
  ctx.save(); ctx.shadowColor = 'rgba(255,220,120,.9)'; ctx.shadowBlur = 50; txt('靈墟萬妖錄', 540, y0, 150, { serif: true, fill: '#fff7dc', stroke: '#6b3d12', lw: 34 }); ctx.restore();
  txt('靈墟萬妖錄', 540, y0, 150, { serif: true, fill: '#ffd36a', stroke: null });
  panel(250, y0 + 110, 580, 84, 42, { top: '#2b3a55', bot: '#1e2a44', inner: false }); txt(titleChapter(), 540, y0 + 153, 40, { serif: true, fill: '#ffe9a8', stroke: null });
  sprite('hero', 360, 1330 + Math.sin(t * 2) * 6, 560, {}); sprite('lulu', 760, 1040 + Math.sin(t * 2.6) * 18, 260, { shadow: false });
  const by = 1430;
  button('t_new', 190, by, 700, 170, { color: '#ffd36a', dark: '#c98a1e', label: '新的旅程', size: 64, pulse: !hasSave(), onClick: () => go(startNew) });
  if (hasSave()) button('t_cont', 190, by + 200, 700, 150, { color: '#9ff0b8', dark: '#3fa56a', label: '繼續旅程', size: 56, pulse: true, onClick: () => { if (loadSave()) go(() => { const l = G().location; if (AREAS[l]) toArea(l); else toHub(HUBS[l] ? l : 'town'); }); } });
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (!standalone) button('t_inst', 300, by + (hasSave() ? 380 : 210), 480, 110, { color: '#9fd6ff', dark: '#4f94c9', label: '安裝到手機桌面', size: 38, onClick: () => { if (deferredInstall) { deferredInstall.prompt(); deferredInstall = null; } else toast('iPhone：分享 →「加入主畫面」\nAndroid：瀏覽器選單 →「安裝應用程式」', '#9fd6ff'); } });
}
function drawStarter() {
  background('bg_town', { dim: 'rgba(20,30,60,.55)' });
  txt('選擇你的第一位妖靈夥伴', 540, 260, 64, { serif: true, fill: '#ffe9a8', lw: 16 });
  STARTERS.forEach((sp, i) => {
    const M = MONSTERS[sp], x = 40 + i * 340, y = 420;
    button('st_' + sp, x, y, 320, 760, { color: '#fffaf0', color2: '#ffffff', dark: ELEMENT_COLOR[M.element], rad: 50, pulse: S.starterPick === i, onClick: () => { S.starterPick = i; } , content: (cx, cy, w, h) => {
      sprite(M.img, cx, cy + 60 + Math.sin(K.TIME * 3 + i) * 8, 300, {});
      elemBadge(M.element, cx, cy - h / 2 + 70, 44);
      txt(M.name, cx, cy + 140, 54, { serif: true, fill: INK, stroke: null });
      wrap(M.desc, w - 50, 28).forEach((l, k) => txt(l, cx, cy + 210 + k * 38, 28, { fill: '#6a5a40', stroke: null, weight: '700' }));
    } });
  });
  if (S.starterPick >= 0) {
    const M = MONSTERS[STARTERS[S.starterPick]];
    txt('五行：' + ELEMENT_NAME[M.element] + '　剋 ' + ELEMENT_NAME[BEATS[M.element]] + '　被 ' + ELEMENT_NAME[Object.keys(BEATS).find(k => BEATS[k] === M.element)] + ' 剋', 540, 1260, 40, { lw: 10 });
    button('st_ok', 240, 1340, 600, 170, { color: '#ffd36a', dark: '#c98a1e', label: '與你締結靈契！', size: 54, pulse: true, onClick: () => { const sp = STARTERS[S.starterPick]; S.starterPick = -1; chooseStarter(sp); } });
  } else txt('點選一張卡片查看', 540, 1300, 40, { lw: 10 });
}
// 據點：NPC 直接畫在場景裡，點人物互動；只留一顆「出發」快捷鈕
function talk(n) {
  const t = n.talk || {};
  if (t.shop) return openSheet('shop');
  if (t.heal) return queueStory(t.heal, healParty);
  if (t.rotate) { const k = 'talk_' + n.id, c = G().flags[k] || 0; setFlag(k, c + 1); return queueStory(t.gate && !G().flags[t.gate] ? t.rotate[0] : t.rotate[c % t.rotate.length]); }
  if (t.story) queueStory(t.story);
}
function healParty() { S.game = healAll(G()); SFX.heal(); toast('隊伍體力全部回復了！', '#9ff0b8'); save(); }
// 「出發」捷徑：前往目前章節的據點，或該回尚未完成首領的區域
function nextDestination() {
  const c = curChapter(), g = G();
  if (S.hub !== c.hub) return { hub: c.hub, label: c.travel || '前往' + HUBS[c.hub].name };
  const open = c.areas.filter(a => areaOpen(a.id)), boss = c.boss && AREAS[c.boss.area].boss;
  const pick = (boss && areaOpen(c.boss.area) && !g.flags[boss.defeated || 'bossDefeated']) ? c.boss.area : open[open.length - 1].id;
  return { area: pick };
}
function drawTown() {
  const T = HUBS[S.hub] || HUBS.town; background(T.bg); hud();
  const top = Math.max(V.top + 16, 24) + 250; txt(T.name, 540, top + 30, 52, { serif: true, fill: '#fff7dc', lw: 14 });
  for (const n of T.npcs) {
    if (n.img) {
      sprite(n.img, n.x, n.y + Math.sin(K.TIME * 2 + n.x) * 4, n.h, {});
      button('npc_' + n.id, n.x - n.h * .3, n.y - n.h * .95, n.h * .6, n.h * .95, { color: 'rgba(0,0,0,0)', dark: 'rgba(0,0,0,0)', alpha: 0, onClick: () => talk(n) });
      tag(n.name, n.x, n.y + 30);
    } else {
      const bob = Math.sin(K.TIME * 2.2 + n.x) * 5;
      button('npc_' + n.id, n.x - 70, n.y - 70 + bob, 140, 150, { color: '#fff3d6', dark: '#b88c3c', rad: 70, onClick: () => talk(n), content: (cx, cy) => txt(n.icon, cx, cy + 2, 70, { serif: true, fill: '#c9522a', lw: 10 }) });
      tag(n.name, n.x, n.y + 108 + bob);
    }
  }
  const d = nextDestination(), A = d.area && AREAS[d.area], vy = Math.min(V.bot - 400, 1330);
  button('go_next', 140, vy, 800, 170, { color: '#ffd36a', dark: '#c98a1e', label: d.label || '出發：' + A.name, sub: A ? '妖靈 Lv.' + A.levels.join('–') + '・探索 ' + (G().explore[d.area] || 0) + '%' : '浮陸上的新天地', size: 54, pulse: true, onClick: () => go(() => d.hub ? toHub(d.hub) : toArea(d.area)) });
  navBar();
}
function tag(label, x, y) { ctx.font = '900 34px ' + 'sans-serif'; const w = ctx.measureText(label).width + 50; rr(x - w / 2, y - 26, w, 52, 26); ctx.fillStyle = 'rgba(43,58,85,.85)'; ctx.fill(); txt(label, x, y + 1, 34, { fill: '#ffe9a8', stroke: null }); }

// 探索：橫向捲動全景＋夥伴走路動畫（程序化擠壓伸展、上下彈跳、揚塵、張望、跳躍）
// 全景下方補地面：取全景最下緣的平均色（每張圖只算一次）
const PANO_GROUND = {};
function panoGround(id) {
  if (PANO_GROUND[id]) return PANO_GROUND[id]; const im = img(id); if (!im) return '#a7d58b';
  try { const c = document.createElement('canvas'); c.width = 32; c.height = 4; const x = c.getContext('2d'); x.drawImage(im, 0, im.height - 8, im.width, 8, 0, 0, 32, 4); const d = x.getImageData(0, 0, 32, 4).data; let r = 0, g = 0, b = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; } const n = d.length / 4; return PANO_GROUND[id] = 'rgb(' + (r / n | 0) + ',' + (g / n | 0) + ',' + (b / n | 0) + ')'; } catch (e) { return '#a7d58b'; }
}
function drawPano(id, fallback, y0, y1, scroll) {
  const im = img(id); if (!im) { background(fallback); return; }
  const h = y1 - y0, s = h / im.height, w = im.width * s;
  ctx.fillStyle = '#9fd6ff'; ctx.fillRect(V.x0, V.y0, V.x1 - V.x0, V.y1 - V.y0);
  ctx.imageSmoothingQuality = 'high';
  let x = V.x0 - ((scroll % w) + w) % w; for (; x < V.x1; x += w) ctx.drawImage(im, x - 1, y0, w + 2, h);
  // 上方延伸：用全景最上緣的顏色漸層補滿 HUD 區
  const g = ctx.createLinearGradient(0, V.y0, 0, y0 + 40); g.addColorStop(0, 'rgba(150,205,240,1)'); g.addColorStop(1, 'rgba(150,205,240,0)'); ctx.fillStyle = g; ctx.fillRect(V.x0, V.y0, V.x1 - V.x0, y0 + 40 - V.y0);
}
function drawArea() {
  const A = AREAS[S.area], walking = S.walk > 0;
  S.scroll += K.DT * (walking ? 520 : 18); S.petT += K.DT * (walking ? 1 : 0);
  const by = Math.min(V.bot - 380, 1340), groundY = by - 150, pyTop = Math.max(V.top, 0) + 120;
  // 全景的路面約在圖高 89% 處：讓路面對齊夥伴腳下；全景下方以地面色補滿
  const panoBot = pyTop + (groundY + 12 - pyTop) / .89;
  drawPano('pano_' + S.area, A.bg, pyTop, panoBot, S.scroll);
  if (img('pano_' + S.area)) { ctx.fillStyle = panoGround('pano_' + S.area); ctx.fillRect(V.x0, panoBot - 2, V.x1 - V.x0, V.y1 - panoBot + 2); }
  // 前景景深：飄動的光點／花瓣
  for (let i = 0; i < 14; i++) { const px = ((i * 197 - S.scroll * (1.6 + (i % 3) * .3)) % 1300 + 1300) % 1300 - 110, py = groundY - 520 + (i * 131) % 600 + Math.sin(K.TIME * 1.3 + i) * 20; ctx.globalAlpha = .55; ctx.fillStyle = S.area === 'valley' ? '#ffb070' : S.area === 'cloudpath' ? '#ffffff' : '#d9ffb0'; ctx.beginPath(); ctx.arc(px, py, 5 + (i % 4) * 2, 0, TAU); ctx.fill(); }
  ctx.globalAlpha = 1;
  hud();
  const y = Math.max(V.top + 16, 24) + 250;
  panel(180, y, 720, 110, 40); txt(A.name, 540, y + 38, 44, { serif: true, fill: INK, stroke: null }); bar(240, y + 66, 600, 28, G().explore[S.area] / 100, '#f7c948', '#d99a1e'); txt('探索度 ' + G().explore[S.area] + '%', 540, y + 81, 22, { lw: 6 });
  button('back_hub', 920, y + 6, 130, 98, { color: '#9fd6ff', dark: '#4f94c9', label: '回城', size: 34, onClick: () => go(toTown) });
  // 夥伴
  const lead = G().party.find(m => m.hp > 0) || G().party[0];
  if (lead) {
    const t = K.TIME, step = walking ? Math.abs(Math.sin(S.petT * 11)) : 0, idleHop = !walking && (t % 5) > 4.6 ? Math.sin(((t % 5) - 4.6) / .4 * Math.PI) : 0;
    const look = !walking && (t % 7) > 5.2 && (t % 7) < 6.2;
    const sx = 1 + (walking ? (1 - step) * .08 : Math.sin(t * 2.4) * .015), sy = 1 - (walking ? (1 - step) * .08 : Math.sin(t * 2.4) * .015) + idleHop * .04;
    const hasAnim = !!((window.ANIMS || {})[lead.species]), px = 540 + (walking && !hasAnim ? Math.sin(S.petT * 5.5) * 10 : 0), py = groundY - (hasAnim ? 0 : step * 34) - idleHop * 70;
    ctx.save(); ctx.translate(px, py); ctx.rotate(walking ? Math.sin(S.petT * 11) * .06 : 0); ctx.translate(-px, -py);
    const am = (window.ANIMS || {})[lead.species], strip = am && img('anim_' + lead.species + (walking ? '_walk' : '_hop'));
    if (am && strip && (walking || idleHop > 0)) {
      // 連續動作圖（側面朝右）：走路逐格播放；待機跳躍用 hop 格
      const n = walking ? am.walk : am.hop, fi = walking ? Math.floor(S.petT * 9) % n : (idleHop > .5 ? n - 1 : 0), h = 300, w = h * am.fw / am.fh;
      ctx.fillStyle = 'rgba(20,30,60,.25)'; ctx.beginPath(); ctx.ellipse(px, groundY, h * .32, h * .07, 0, 0, TAU); ctx.fill();
      ctx.imageSmoothingQuality = 'high'; ctx.drawImage(strip, fi * am.fw, 0, am.fw, am.fh, px - w / 2, (walking ? groundY : py) - h, w, h);
    } else sprite(MONSTERS[lead.species].img, px, py, 300, { flip: !look, sx, sy });
    ctx.restore();
    if (walking && Math.random() < .5) FX.parts.push({ x: px - 110 + rnd(-20, 20), y: groundY - 6, vx: -rnd(60, 160), vy: -rnd(20, 70), life: 0, max: rnd(.3, .6), size: rnd(10, 18), color: 'rgba(230,215,180,.8)', type: 'dot', rot: 0, vr: 0, grav: 120 });
    if (S.alert > 0) { const k = easeBack(Math.min(1, (.55 - S.alert) * 6)); txt('！', px + 40, py - 330, 130 * k, { fill: '#ff6b5e', lw: 24 }); }
  }
  const bossFlag = A.boss && G().flags[A.boss.unlock || 'boss'] && !G().flags[A.boss.defeated || 'bossDefeated'] && G().explore[S.area] >= A.boss.at;
  button('explore', 160, by, 760, 190, { color: bossFlag ? '#ff8a8a' : '#ffd36a', dark: bossFlag ? '#c93a3a' : '#c98a1e', label: walking ? '前進中…' : bossFlag ? bossInfo(S.area).label : '探　索', size: 66, pulse: !walking, onClick: doExplore });
  navBar();
}
function drawBattle() {
  const b = B(), bs = b.bs, A = AREAS[S.area] || AREAS.forest, [sx, sy] = shakeOffset();
  ctx.save(); ctx.translate(sx, sy);
  background(A.bg, { dim: b.isBoss ? 'rgba(40,10,60,.45)' : 'rgba(20,30,60,.25)' });
  // 地面圓台
  for (const [x, y, w] of [[720, 830, 300], [330, 1260, 320]]) { ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(x, y, w, w * .22, 0, 0, TAU); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(43,58,85,.4)'; ctx.stroke(); }
  const foe = bs.foe.mon, am = allyMon(), ent = easeOut(b.intro);
  // 敵方
  if (!(b.anim.tali && b.anim.tali.success && b.anim.tali.t > 1 + b.anim.tali.shakes * .55)) {
    const fa = b.anim.foeFaint, hit = b.anim.foeHit, lunge = b.anim.foe > 0 ? Math.sin((1 - b.anim.foe) * Math.PI) : 0, caughtShrink = b.anim.tali && b.anim.tali.t > .5 && b.anim.tali.t < 1 + b.anim.tali.shakes * .55 + .55 ? 0 : 1;
    if (caughtShrink) sprite(MONSTERS[foe.species].img, 720 + (1 - ent) * 500 - lunge * 120 + Math.sin(K.TIME * 40) * hit * 14, 830 + lunge * 80 + fa * 300, (b.isBoss ? 560 : 420) * (1 + Math.sin(K.TIME * 2.4) * .015), { alpha: 1 - fa, tint: hit > .5 ? 'brightness(2.2)' : null, flip: true });
  }
  // 我方
  if (am) { const fa = b.anim.allyFaint, hit = b.anim.allyHit, lunge = b.anim.ally > 0 ? Math.sin((1 - b.anim.ally) * Math.PI) : 0; sprite(MONSTERS[am.species].img, 330 - (1 - ent) * 500 + lunge * 120 + Math.sin(K.TIME * 40) * hit * 14, 1260 - lunge * 80 + fa * 300, 440 * (1 + Math.sin(K.TIME * 2.4 + 1) * .015), { alpha: 1 - fa, tint: hit > .5 ? 'brightness(2.2)' : null }); }
  // 封靈符
  if (b.anim.tali) {
    const T = b.anim.tali, k = Math.min(1, T.t / .5), x = lerp(330, 720, k), y = lerp(1100, 680, k) - Math.sin(k * Math.PI) * 300, sh = T.t > 1 ? Math.sin(T.t * 18) * (Math.floor((T.t - 1) / .55) < T.shakes ? 14 : 0) : 0;
    ctx.save(); ctx.translate(x + sh, T.t > .5 ? 760 : y); ctx.rotate(T.t < .5 ? T.t * 20 : sh * .02); rr(-50, -80, 100, 160, 10); ctx.fillStyle = '#ffe27a'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
    ctx.strokeStyle = '#d0402e'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, -20, 22, 0, TAU); ctx.moveTo(-26, 30); ctx.lineTo(26, 30); ctx.moveTo(0, -20); ctx.lineTo(0, 54); ctx.stroke(); ctx.restore();
  }
  ctx.restore();
  // 資訊面板
  const fs = stats(foe, 1); infoCard(40, Math.max(V.top + 30, 60), foe, fs.hp, b.disp.foe, false);
  // 版面從畫面實際底部往上排（9:16 手機、電腦視窗都不會被切）
  const BOT = Math.min(V.bot, 1920) - 24, y2L = BOT - 120, cyL = y2L - 160, myL = cyL - 165;
  if (am) { const as = stats(am, bs.realmBonus || bonus()); infoCard(520, myL - 175, am, as.hp, b.disp.ally, true); }
  // 訊息框
  const my = myL; panel(30, my, 1020, 150, 36); wrap(b.msg || '', 940, 40).slice(0, 2).forEach((l, i) => txt(l, 70, my + 52 + i * 50, 40, { align: 'left', fill: INK, stroke: null, weight: '700' }));
  if (b.result) return;
  const busy = !!(b.cur || b.q.length);
  const cy = cyL, y2 = y2L, half = (x, yy, id, o) => button(id, x, yy, 505, o.h || 150, o);
  if (b.menu === 'main' && !busy && !b.needSwitch) {
    // 第一層：四個大鈕
    half(30, cy, 'b_attack', { color: '#ff9a6a', dark: '#c9522a', label: '攻擊', sub: '選擇招式', size: 56, onClick: () => { b.menu = 'skill'; } });
    half(545, cy, 'b_item', { color: '#9ff0b8', dark: '#3fa56a', label: '道具', sub: '丹藥・封靈符', size: 56, onClick: () => { b.menu = 'item'; } });
    half(30, y2, 'b_switch', { h: 120, color: '#9fd6ff', dark: '#4f94c9', label: '夥伴', size: 46, disabled: bs.ally.party.filter(m => m.hp > 0).length < 2, onClick: () => { b.menu = 'switch'; } });
    half(545, y2, 'b_flee', { h: 120, color: '#e0e4ee', dark: '#8e94a8', label: '逃跑', size: 46, disabled: b.isBoss, onDisabled: () => { b.msg = '首領戰無法逃跑！'; }, onClick: () => act({ type: 'flee' }) });
  } else if (b.menu === 'skill' && !busy) {
    const sk = MONSTERS[am.species].skills;
    sk.forEach((id, i) => { const s = SKILLS[id], eff = BEATS[s.element] === foe.element ? '剋制！' : BEATS[foe.element] === s.element ? '被剋' : ''; half(30 + i * 515, cy, 'sk' + i, { color: ELEMENT_COLOR[s.element], dark: '#2b3a55', label: s.name, sub: (s.power ? '威力 ' + s.power : '輔助') + '・' + ELEMENT_NAME[s.element] + (eff ? '・' + eff : ''), subColor: eff === '剋制！' ? '#fff27a' : '#fff8dc', size: 50, pulse: eff === '剋制！', onClick: () => act({ type: 'skill', skill: id }) }); });
    button('sk_back', 340, y2, 400, 110, { color: '#e0e4ee', dark: '#8e94a8', label: '返回', size: 40, onClick: () => { b.menu = 'main'; } });
  } else if ((b.menu === 'item' || b.menu === 'catch') && !busy) {
    const full = b.disp.ally >= stats(am, bonus()).hp;
    [['heal_s', '#9ff0b8'], ['heal_l', '#7fe0c8'], ['tali', '#ffd36a'], ['tali_hi', '#ffb0d8']].forEach(([it, c], i) => {
      const n = G().items[it] || 0, isT = ITEMS[it].kind === 'talisman', ch = isT ? Math.round(catchChance(foe, ITEMS[it].value) * 100) : 0;
      button('i_' + it, 30 + (i % 2) * 515, i < 2 ? cy - 40 : cy + 70, 505, 100, { color: c, dark: isT ? '#c98a1e' : '#3fa56a', label: ITEMS[it].name + ' ×' + n, size: 38,
        disabled: !n || (isT ? b.isBoss : full), onDisabled: () => { b.msg = !n ? '沒有' + ITEMS[it].name + '了' : isT ? '首領無法收服！' : '體力已經是滿的'; },
        onClick: () => act(isT ? { type: 'catch', item: it } : { type: 'item', item: it, target: bs.ally.active }), content: (cx, cy2, w) => { txt(ITEMS[it].name + ' ×' + n, cx, cy2 - 10, 38); txt(isT ? (b.isBoss ? '首領無法收服' : '收服率約 ' + ch + '%') : ITEMS[it].desc.slice(0, 12), cx, cy2 + 28, 22, { fill: '#fff8dc', lw: 6 }); } });
    });
    button('i_back', 340, y2 + 40, 400, 90, { color: '#e0e4ee', dark: '#8e94a8', label: '返回', size: 38, onClick: () => { b.menu = 'main'; } });
  } else if (b.menu === 'switch' && !busy) {
    // 換妖靈：列出隊伍中可上場的夥伴（每頁 4 隻）；倒下後強制換人時不能返回
    const cand = bs.ally.party.map((m, i) => ({ m, i })).filter(o => o.i !== bs.ally.active && o.m.hp > 0);
    const forced = !am || am.hp <= 0, pages = Math.max(1, Math.ceil(cand.length / 4));
    b.swPage = clamp(b.swPage || 0, 0, pages - 1);
    cand.slice(b.swPage * 4, b.swPage * 4 + 4).forEach((o, k) => {
      const M = MONSTERS[o.m.species], mh = stats(o.m, bs.realmBonus || bonus()).hp;
      button('sw' + o.i, 30 + (k % 2) * 515, cy - 10 + Math.floor(k / 2) * 100, 505, 90, { color: ELEMENT_COLOR[M.element], dark: '#2b3a55', label: M.name + ' Lv.' + o.m.level, sub: 'HP ' + Math.ceil(o.m.hp) + ' / ' + mh, size: 38, onClick: () => act({ type: 'switch', to: o.i }) });
    });
    if (!cand.length) txt('沒有可以上場的夥伴了', 540, cy + 60, 40, { fill: INK, stroke: null });
    if (pages > 1) {
      button('sw_p', 30, y2 + 10, 150, 100, { color: '#9fd6ff', dark: '#4f94c9', label: '◀', size: 36, disabled: b.swPage <= 0, onClick: () => { b.swPage--; } });
      button('sw_n', 900, y2 + 10, 150, 100, { color: '#9fd6ff', dark: '#4f94c9', label: '▶', size: 36, disabled: b.swPage >= pages - 1, onClick: () => { b.swPage++; } });
    }
    if (!forced) button('sw_back', 340, y2 + 10, 400, 100, { color: '#e0e4ee', dark: '#8e94a8', label: '返回', size: 40, onClick: () => { b.menu = 'main'; b.swPage = 0; } });
  } else if (busy) { txt('▼', 1000, my + 120 + Math.sin(K.TIME * 6) * 6, 30, { fill: INK, stroke: null }); }
}
function infoCard(x, y, m, mh, hp, ally) {
  const M = MONSTERS[m.species]; panel(x, y, 520, 160, 36);
  elemBadge(M.element, x + 60, y + 58, 34);
  txt(M.name, x + 110, y + 55, 44, { align: 'left', serif: true, fill: INK, stroke: null }); txt('Lv.' + m.level, x + 490, y + 55, 36, { align: 'right', fill: '#a0611e', stroke: null });
  const f = clamp(hp / mh, 0, 1); bar(x + 40, y + 96, 440, 34, f, f > .5 ? '#7be08f' : f > .2 ? '#f7c948' : '#f2665e');
  if (ally) txt(Math.ceil(Math.max(0, hp)) + ' / ' + mh, x + 260, y + 114, 26, { lw: 7 });
  if (!ally && G().dex.caught[m.species]) { ctx.fillStyle = '#f7c948'; starPath(x + 490, y + 20, 18); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); }
}
function drawBattleResult() {
  const b = B(); if (!b || !b.result) return; const r = b.result;
  UI.layer = 2; ctx.fillStyle = 'rgba(15,20,40,.55)'; ctx.fillRect(V.x0, V.y0, V.x1 - V.x0, V.y1 - V.y0);
  const h = 190 + r.lines.length * 64 + 170;   /* 標題帶 + 每行 64 + 按鈕區，按鈕永遠在文字下方 */ panel(110, 640, 860, h, 50);
  rr(110, 640, 860, 130, 50); ctx.save(); ctx.clip(); ctx.fillStyle = r.color; ctx.fillRect(110, 640, 860, 130); ctx.restore(); rr(110, 640, 860, h, 50); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  txt(r.title, 540, 705, 76, { serif: true, lw: 16 });
  r.lines.forEach((l, i) => txt(l, 540, 820 + i * 64, 44, { fill: INK, stroke: null }));
  button('res_ok', 340, 640 + h - 150, 400, 120, { layer: 2, color: '#ffd36a', dark: '#c98a1e', label: '繼續', size: 48, pulse: true, onClick: closeResult });
}

// ═══════════════ 面板 ═══════════════
function drawSheet() {
  if (!S.sheet) return; UI.layer = 1;
  const k = easeBack(Math.min(1, S.sheetT * 3.5)), top = Math.max(V.top + 40, 120), bot = Math.min(V.bot - 40, 1840), h = bot - top;
  ctx.fillStyle = 'rgba(15,20,40,' + .5 * Math.min(1, S.sheetT * 5) + ')'; ctx.fillRect(V.x0, V.y0, V.x1 - V.x0, V.y1 - V.y0);
  ctx.save(); ctx.translate(0, (1 - k) * 300); ctx.globalAlpha = Math.min(1, S.sheetT * 5);
  panel(30, top, 1020, h, 50);
  const T = { party: '夥伴', dex: '夥伴', fuse: '夥伴', bag: '背包', quest: '修煉・宿主系統', shop: '雜貨攤', map: '靈墟地圖' }[S.sheet];
  txt(T, 540, top + 80, 60, { serif: true, fill: INK, stroke: null });
  button('sh_close', 900, top + 24, 120, 110, { layer: 1, color: '#ff9eb5', dark: '#d9607f', label: '✕', size: 54, onClick: closeSheet });
  const X = { top: top + 160, bot: bot - 30 };
  if (['party', 'dex', 'fuse'].includes(S.sheet)) {           // 夥伴分頁：隊伍｜萬靈錄｜煉妖鼎
    const tabs = [['party', '隊伍'], ['dex', '萬靈錄'], ['fuse', '煉妖鼎']];
    tabs.forEach(([id, l], i) => { const on = S.sheet === id, lock = id === 'fuse' && !G().flags.cauldron; button('tab_' + id, 70 + i * 315, top + 128, 300, 96, { layer: 1, color: on ? '#ffd36a' : '#eef1f7', dark: on ? '#c98a1e' : '#9aa3b8', label: lock ? l + '🔒' : l, size: 38, disabled: lock, onDisabled: () => toast('【叮！】收服第一隻妖靈後解鎖煉妖鼎', '#c6cad6'), onClick: () => openSheet(id) }); });
    X.top += 100;
  }
  ({ party: sheetParty, dex: sheetDex, fuse: sheetFuse, bag: sheetBag, quest: sheetQuest, shop: sheetShop, map: sheetMap })[S.sheet](X);
  ctx.restore();
}
function monCard(id, m, x, y, w, h, o = {}) {
  const M = MONSTERS[m.species], mh = maxHp(m);
  button(id, x, y, w, h, { layer: 1, color: o.selected ? '#fff3b0' : '#fffaf0', dark: ELEMENT_COLOR[M.element], rad: 30, disabled: o.disabled, onClick: o.onClick, content: (cx, cy, ww, hh) => {
    sprite(M.img, cx - ww / 2 + 90, cy + hh / 2 - 16, hh - 30, { shadow: false });
    txt(M.name, cx - ww / 2 + 180, cy - hh * .22, 40, { align: 'left', serif: true, fill: INK, stroke: null });
    elemBadge(M.element, cx + ww / 2 - 50, cy - hh * .22, 26);
    txt('Lv.' + m.level, cx - ww / 2 + 180, cy + hh * .08, 32, { align: 'left', fill: '#a0611e', stroke: null });
    bar(cx - ww / 2 + 180, cy + hh * .22, ww - 220, 26, m.hp / mh, m.hp / mh > .3 ? '#7be08f' : '#f2665e');
    if (o.tag) txt(o.tag, cx + ww / 2 - 30, cy + hh * .08, 28, { align: 'right', fill: '#d0402e', stroke: null });
  } });
}
function sheetParty(X) {
  const g = G(); let y = X.top;
  txt('出戰隊伍（最多 3 隻，第一隻先上場）', 80, y, 34, { align: 'left', fill: '#7a6a50', stroke: null }); y += 40;
  g.party.forEach((m, i) => { monCard('pm' + m.uid, m, 60, y, 960, 170, { selected: S.sel === m.uid, tag: i === 0 ? '首發' : '', onClick: () => { S.sel = m.uid; } }); y += 186; });
  y += 10; txt('靈寵袋（' + g.bag.length + '）', 80, y, 34, { align: 'left', fill: '#7a6a50', stroke: null }); y += 40;
  const maxRows = Math.max(1, Math.floor((X.bot - 350 - y) / 150));
  pager('bagPage', g.bag, maxRows * 2, X.bot - 330).forEach((m, i) => { monCard('bm' + m.uid, m, 60 + (i % 2) * 485, y + ((i / 2) | 0) * 150, 475, 136, { selected: S.sel === m.uid, onClick: () => { S.sel = m.uid; } }); });
  if (S.sel !== null) {
    const inP = g.party.findIndex(m => m.uid === S.sel), inB = g.bag.findIndex(m => m.uid === S.sel), m = inP >= 0 ? g.party[inP] : g.bag[inB]; if (!m) return;
    const st = stats(m, bonus()), by = X.bot - 230; panel(50, by, 980, 220, 36, { top: '#2b3a55', bot: '#1e2a44', inner: false });
    txt(mname(m) + '　Lv.' + m.level + '　經驗 ' + m.xp + '/' + xpToLevel(m.level), 80, by + 44, 34, { align: 'left', fill: '#ffe9a8', stroke: null });
    txt('攻 ' + st.atk + '　防 ' + st.def + '　速 ' + st.spd + '　招式：' + MONSTERS[m.species].skills.map(s => SKILLS[s].name).join('、'), 80, by + 94, 30, { align: 'left', fill: '#fff', stroke: null });
    const B2 = [];
    if (inP > 0) B2.push(['設為首發', () => { const p = g.party.slice(); p.unshift(p.splice(inP, 1)[0]); S.game = { ...g, party: p }; save(); }]);
    if (inP >= 0 && g.party.length > 1) B2.push(['放入靈寵袋', () => { const p = g.party.slice(); const [mm] = p.splice(inP, 1); S.game = { ...g, party: p, bag: [...g.bag, mm] }; S.sel = null; save(); }]);
    if (inB >= 0) B2.push([g.party.length < 3 ? '加入隊伍' : '與首發交換', () => { const b = g.bag.slice(); const [mm] = b.splice(inB, 1); let p = g.party.slice(); if (p.length < 3) p.push(mm); else { b.push(p[0]); p[0] = mm; } S.game = { ...g, party: p, bag: b }; quest({ type: 'party' }); save(); }]);
    if ((g.items.heal_s || 0) > 0 && m.hp < st.hp) B2.push(['用回春丹', () => { const r = useItem(G(), 'heal_s', m.uid); if (r.ok) { S.game = r.state; SFX.heal(); save(); } }]);
    B2.forEach(([l, fn], i) => button('pa' + i, 70 + i * 240, by + 128, 225, 80, { layer: 1, color: '#ffd36a', dark: '#c98a1e', label: l, size: 32, onClick: fn }));
  }
}
// 清單分頁：回傳本頁項目並在 y 畫「◀ 頁碼 ▶」
function pager(key, list, perPage, y) {
  const pages = Math.max(1, Math.ceil(list.length / perPage)); S[key] = clamp(S[key] || 0, 0, pages - 1);
  if (pages > 1) {
    button(key + '_p', 60, y, 150, 80, { layer: 1, color: '#9fd6ff', dark: '#4f94c9', label: '◀', size: 36, disabled: S[key] <= 0, onClick: () => { S[key]--; } });
    txt((S[key] + 1) + '/' + pages, 290, y + 38, 32, { fill: INK, stroke: null });
    button(key + '_n', 370, y, 150, 80, { layer: 1, color: '#9fd6ff', dark: '#4f94c9', label: '▶', size: 36, disabled: S[key] >= pages - 1, onClick: () => { S[key]++; } });
  }
  return list.slice(S[key] * perPage, S[key] * perPage + perPage);
}
function dexDetail(X) {
  const id = S.dexSel, M = MONSTERS[id], g = G(), c = !!g.dex.caught[id], top = X.top + 10;
  panel(60, top, 960, X.bot - top - 130, 40);
  sprite(M.img, 300, top + 330, 380, { shadow: false, tint: c ? null : 'brightness(0) opacity(.45)' });
  elemBadge(M.element, 700, top + 80, 40);
  txt(M.name, 780, top + 80, 60, { align: 'left', serif: true, fill: INK, stroke: null });
  const tag = M.boss ? '首領（只能淨化，無法收服）' : M.fusionOnly ? '只能在煉妖鼎煉成' : (c ? '已收服' : '尚未收服');
  txt(tag, 700, top + 150, 34, { align: 'left', fill: '#a0611e', stroke: null });
  const rows = [], where = Object.entries(AREAS).filter(([, a]) => (a.table || []).some(t => t[0] === id)).map(([k]) => AREAS[k].name);
  if (where.length) rows.push('出沒：' + where.join('、'));
  const rec = RECIPES.filter(r => r.result === id).map(r => (MONSTERS[r.a] ? MONSTERS[r.a].name : r.a) + ' ＋ ' + (MONSTERS[r.b] ? MONSTERS[r.b].name : r.b));
  if (rec.length && g.dex.caught[id]) rows.push('古方：' + rec.join('、'));
  rows.push('體力 ' + M.base.hp + '　攻擊 ' + M.base.atk + '　防禦 ' + M.base.def + '　速度 ' + M.base.spd + '（Lv.1 基礎值）');
  rows.push('招式：' + M.skills.map(k => { const sk = SKILLS[k]; return sk.name + (sk.power ? '（威力 ' + sk.power + '）' : '（輔助）'); }).join('、'));
  let y = top + 560; for (const t of [M.desc || '', ...rows]) for (const l of wrap(t, 860, 34)) { txt(l, 100, y, 34, { align: 'left', fill: INK, stroke: null }); y += 46; if (y > X.bot - 200) break; }
  button('dex_close', 340, X.bot - 110, 400, 96, { layer: 1, color: '#e0e4ee', dark: '#8e94a8', label: '返回', size: 40, onClick: () => { S.dexSel = null; } });
}
function sheetDex(X) {
  // 分頁：每頁 12 隻（3×4），依章節順序；只有見過的才會下載圖片
  const ids = Object.keys(MONSTERS), g = G(), cols = 3, per = 12, pages = Math.ceil(ids.length / per), seen = Object.keys(g.dex.seen).length, tame = ids.filter(i => !MONSTERS[i].boss), caught = tame.filter(i => g.dex.caught[i]).length;
  if (S.dexSel) return dexDetail(X);
  S.dexPage = clamp(S.dexPage || 0, 0, pages - 1);
  txt('已見 ' + seen + '　已收服 ' + caught + ' / ' + tame.length + '（首領只能淨化）　點妖靈看詳情', 540, X.top, 36, { fill: '#7a6a50', stroke: null });
  const navY = X.bot - 110, gap = 14, w = 300, h = Math.min(260, (navY - X.top - 50 - gap * 3) / 4);
  ids.slice(S.dexPage * per, S.dexPage * per + per).forEach((id, i) => {
    const M = MONSTERS[id], x = 75 + (i % cols) * (w + 15), y = X.top + 40 + ((i / cols) | 0) * (h + gap), s = g.dex.seen[id], c = g.dex.caught[id];
    rr(x, y, w, h, 30); ctx.fillStyle = c ? '#fffaf0' : s ? '#eef1f7' : '#d5d9e5'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
    if (s) sprite(M.img, x + w / 2, y + h - h * .27, h * .62, { shadow: false, tint: c ? null : 'brightness(0) opacity(.45)' }); else txt('？', x + w / 2, y + h / 2 - 20, h * .34, { fill: '#9aa3b8', stroke: null });
    txt(s ? M.name : '？？？', x + w / 2, y + h - h * .14, Math.min(34, h * .14), { serif: true, fill: INK, stroke: null });
    if (M.fusionOnly) txt('鼎', x + 30, y + 34, 30, { fill: '#d0402e', stroke: null }); if (M.boss) txt('王', x + 30, y + 34, 30, { fill: '#7a2bd0', stroke: null });
    elemBadge(M.element, x + w - 34, y + 34, 22);
    if (s) UI.btns.push({ id: 'dx_' + id, x, y, w, h, layer: 1, onClick: () => { S.dexSel = id; } });
  });
  button('dex_prev', 70, navY, 280, 96, { layer: 1, color: '#9fd6ff', dark: '#4f94c9', label: '上一頁', size: 36, disabled: S.dexPage <= 0, onClick: () => { S.dexPage--; } });
  txt((S.dexPage + 1) + ' / ' + pages, 540, navY + 44, 40, { fill: INK, stroke: null });
  button('dex_next', 730, navY, 280, 96, { layer: 1, color: '#9fd6ff', dark: '#4f94c9', label: '下一頁', size: 36, disabled: S.dexPage >= pages - 1, onClick: () => { S.dexPage++; } });
}
function sheetFuse(X) {
  const f = S.fuse, g = G(), all = allMons(), get = u => all.find(m => m.uid === u);
  const cy = X.top + 330, k = f.anim ? Math.min(1, f.anim / 1.4) : 0;
  sprite('cauldron', 540, cy + 230 + Math.sin(K.TIME * 3) * 4 * (f.anim ? 3 : 1), 380 * (1 + (f.anim && !f.result ? Math.sin(f.anim * 30) * .03 : 0)), {});
  if (f.anim && !f.result) { burst(540, cy + 30, 2, ['#f7c948', '#9fe6ff', '#f2a2c8'], 300, { up: 400, grav: -100, size: .8 }); }
  for (const [slot, sx] of [['a', 200], ['b', 880]]) {
    const m = f[slot] && get(f[slot]); const x = lerp(sx, 540, easeInOut(k)), y = lerp(cy, cy + 120, easeInOut(k)), sc = 1 - k * .9;
    rr(sx - 130, cy - 170, 260, 260, 40); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill(); ctx.setLineDash([14, 10]); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); ctx.setLineDash([]);
    if (m) { sprite(MONSTERS[m.species].img, x, y + 70, 220 * sc, { shadow: false }); if (!f.anim) txt(mname(m) + ' Lv.' + m.level, sx, cy + 130, 32, { fill: INK, stroke: null }); }
    else txt('放入妖靈', sx, cy - 40, 36, { fill: '#9aa3b8', stroke: null });
  }
  if (f.result) {
    const M = MONSTERS[f.result.species], t = Math.min(1, (f.anim - 1.6) * 2);
    ctx.save(); ctx.globalAlpha = t; ctx.translate(540, X.top + 120); ctx.rotate(K.TIME * .5); ctx.fillStyle = 'rgba(255,230,140,.5)'; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 420, i * TAU / 12, i * TAU / 12 + .14); ctx.fill(); } ctx.restore();
    sprite(M.img, 540, cy + 100, 420 * easeBack(t), {});
    txt('煉成「' + M.name + '」Lv.' + f.result.level + '！', 540, cy + 180, 52, { serif: true, fill: '#ffe9a8', lw: 14 });
    button('fz_again', 290, X.bot - 150, 500, 130, { layer: 1, color: '#ffd36a', dark: '#c98a1e', label: '再煉一次', size: 46, onClick: () => { S.fuse = { a: null, b: null, anim: 0, result: null }; } });
    return;
  }
  if (f.anim) return;
  if (f.a && f.b) {
    const A = get(f.a), Bm = get(f.b), r0 = fusionResult(A, Bm), r = { ...r0, level: Math.min(r0.level, levelCap(hero())) }, M = MONSTERS[r.species], isRecipe = RECIPES.some(q => (q.a === A.species && q.b === Bm.species) || (q.b === A.species && q.a === Bm.species));
    txt('預覽：' + (isRecipe && !G().dex.caught[r.species] ? '？？？（配方！）' : M.name) + ' Lv.' + r.level, 540, cy + 300, 44, { fill: isRecipe ? '#d0402e' : INK, stroke: null });
    button('fz_go', 290, cy + 340, 500, 140, { layer: 1, color: '#ff9a6a', dark: '#c9522a', label: '開爐煉化', size: 54, pulse: true, disabled: g.party.length + g.bag.length < 2, onClick: doFuse });
  } else txt('點下方妖靈放進鼎的左右兩格', 540, cy + 310, 36, { fill: '#7a6a50', stroke: null });
  const ly = cy + 500, list = all.filter(m => m.uid !== f.a && m.uid !== f.b);
  pager('fusePage', list, Math.max(2, Math.floor((X.bot - ly - 90) / 140) * 2), X.bot - 86).forEach((m, i) => monCard('fm' + m.uid, m, 60 + (i % 2) * 485, ly + ((i / 2) | 0) * 140, 475, 128, { onClick: () => { if (!f.a) f.a = m.uid; else if (!f.b) f.b = m.uid; else f.b = m.uid; } }));
  if (f.a || f.b) button('fz_clr', 60, cy + 160, 200, 90, { layer: 1, color: '#e0e4ee', dark: '#8e94a8', label: '清空', size: 34, onClick: () => { f.a = f.b = null; } });
}
function sheetBag(X) {
  const g = G(); let y = X.top;
  Object.values(ITEMS).forEach(it => {
    const n = g.items[it.id] || 0; if (!n && it.kind === 'key') return;
    rr(60, y, 960, 130, 30); ctx.fillStyle = '#fffaf0'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
    itemIcon(it.id, 130, y + 65, 46); txt(it.name + ' ×' + n, 200, y + 44, 40, { align: 'left', fill: INK, stroke: null }); txt(it.desc, 200, y + 94, 28, { align: 'left', fill: '#7a6a50', stroke: null, weight: '700' });
    if (it.kind === 'heal' && n) button('use_' + it.id, 820, y + 22, 180, 90, { layer: 1, color: '#9ff0b8', dark: '#3fa56a', label: '使用', size: 36, onClick: () => { S.sel = it.id; } });
    y += 145;
  });
  if (S.sel && ITEMS[S.sel]) {
    y += 20; txt('對誰使用「' + ITEMS[S.sel].name + '」？', 540, y, 38, { fill: INK, stroke: null }); y += 40;
    g.party.forEach((m, i) => monCard('ut' + m.uid, m, 60, y + i * 160, 960, 145, { disabled: m.hp >= maxHp(m), onClick: () => { const r = useItem(G(), S.sel, m.uid); if (r.ok) { S.game = r.state; SFX.heal(); } if (!(G().items[S.sel] > 0)) S.sel = null; save(); } }));
  }
}
function itemIcon(id, x, y, r) {
  const k = ITEMS[id].kind; ctx.save(); ctx.translate(x, y);
  if (k === 'talisman') { rr(-r * .5, -r * .8, r, r * 1.6, 6); ctx.fillStyle = id === 'tali_hi' ? '#ffb0d8' : '#ffe27a'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); ctx.strokeStyle = '#d0402e'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, -r * .2, r * .25, 0, TAU); ctx.stroke(); }
  else { ctx.fillStyle = id === 'heal_l' ? '#f2665e' : id === 'pill' ? '#f7c948' : '#7be08f'; ctx.beginPath(); ctx.arc(0, 0, r * .7, 0, TAU); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.arc(-r * .25, -r * .25, r * .2, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function sheetQuest(X) {
  const g = G(), h = hero(), r = REALMS[Math.min(h.realm, REALMS.length - 1)]; let y = X.top;
  panel(60, y, 960, 250, 36, { top: '#2b3a55', bot: '#1e2a44', inner: false });
  sprite('lulu', 160, y + 220, 200, { shadow: false });
  txt('宿主：' + h.name, 280, y + 50, 40, { align: 'left', fill: '#ffe9a8', stroke: null });
  txt('境界：' + r.name + '　（妖靈加成 ×' + r.bonus + '，等級上限 ' + r.levelCap + '）', 280, y + 105, 30, { align: 'left', fill: '#fff', stroke: null });
  bar(280, y + 140, 700, 34, r.xpToNext === Infinity ? 1 : h.cultivation / r.xpToNext, '#b28cff', '#7a58e0'); txt(r.xpToNext === Infinity ? '圓滿' : '修為 ' + h.cultivation + ' / ' + r.xpToNext, 630, y + 158, 24, { lw: 6 });
  txt('萬靈錄 ' + tameIds().filter(i => g.dex.caught[i]).length + '/' + tameIds().length + '　靈石 ' + h.stones, 280, y + 210, 30, { align: 'left', fill: '#9fe6ff', stroke: null });
  y += 270;
  if (canBreakthrough(h, g.items)) { button('brk', 190, y, 700, 150, { layer: 1, color: '#ffd36a', dark: '#c98a1e', label: '服下' + ((ITEMS[breakthroughItem(h)] || {}).name || '丹藥') + '・突破！', size: 50, pulse: true, onClick: doBreakthrough }); y += 170; }
  txt('宿主任務', 80, y + 20, 36, { align: 'left', fill: '#7a6a50', stroke: null }); y += 50;
  for (const id of g.quests.active) {
    const q = QUESTS[id]; if (!q || y > X.bot - 130) continue;
    const hint = q.goal.type === 'catchKinds' ? missingHint() : '', rh = hint ? 175 : 130;
    if (y > X.bot - rh) continue;
    rr(60, y, 960, rh, 28); ctx.fillStyle = q.kind === 'main' ? '#fff3d6' : '#f1f6ff'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
    if (hint) txt(hint, 90, y + 144, 26, { align: 'left', fill: '#a0611e', stroke: null });
    txt((q.kind === 'main' ? '【主線】' : '【支線】') + q.title, 90, y + 42, 38, { align: 'left', fill: q.kind === 'main' ? '#c9522a' : '#3a6ad0', stroke: null });
    txt(q.desc + progressText(q), 90, y + 92, 30, { align: 'left', fill: INK, stroke: null, weight: '700' });
    y += rh + 15;
  }
  txt('已完成 ' + Object.keys(g.quests.done).length + ' 個任務', 540, Math.min(y + 20, X.bot - 10), 30, { fill: '#7a6a50', stroke: null });
}
const tameIds = () => Object.keys(MONSTERS).filter(i => !MONSTERS[i].boss);
/* 收服種數任務的提示：列出還沒收服、目前已開放區域遇得到的妖靈 */
function missingHint() {
  const g = G(), miss = [];
  for (const [aid, a] of Object.entries(AREAS)) { if (!areaOpen(aid)) continue; for (const t of a.table || []) if (!g.dex.caught[t[0]] && !MONSTERS[t[0]].fusionOnly && !miss.includes(t[0])) miss.push(t[0]); }
  return miss.length ? '還沒收服：' + miss.slice(0, 4).map(i => MONSTERS[i].name).join('、') + (miss.length > 4 ? ' 等' + miss.length + '種' : '') : '';
}
function progressText(q) {
  const g = G(), t = q.goal.type; let cur;
  if (t === 'realm') cur = hero().realm; else if (t === 'explore') cur = g.explore[q.goal.target]; else if (t === 'party') cur = g.party.length; else if (t === 'catchKinds') cur = Object.keys(g.dex.caught).length; else cur = g.quests.progress[q.id] || 0;
  return t === 'realm' ? '' : '（' + Math.min(cur, q.goal.count) + '/' + q.goal.count + (t === 'explore' ? '%' : '') + '）';
}
function doBreakthrough() {
  const res = breakthrough(hero(), G().items); S.game = { ...G(), hero: res.hero, items: res.items };
  closeSheet(); SFX.levelUp(); FX.flash = 1; FX.flashColor = '#fff4c0'; shake(.8);
  for (let i = 0; i < 6; i++) setTimeout(() => burst(540, 900, 30, ['#f7c948', '#fff', '#b28cff'], 1200, { up: 300 }), i * 180);
  toast('【叮！】突破成功！境界提升至「' + realmName() + '」');
  quest({ type: 'realm' }); save();
}
// 世界地圖：依章節排列；開放條件與「製作中」都從資料產生
function sheetMap(X) {
  const g = G(), groups = CHAPTERS.map(c => ({ ch: c.title.replace('　', '　').slice(0, 7), list: [
    { id: c.hub, name: HUBS[c.hub].name, hub: true, open: chOpen(c), cond: c.lockText || '' },
    ...c.areas.map(a => ({ id: a.id, name: AREAS[a.id].name, open: areaOpen(a.id), cond: (!chOpen(c) ? c.lockText : a.lockText) || '' })) ] }));
  if (CHAPTERS.length < FINAL_CHAPTER) groups.push({ ch: '第' + '一二三四五六七八九十'[CHAPTERS.length] + '回', list: [{ id: 'soon', name: '？？？', open: false, cond: '製作中，敬請期待' }] });
  const per = Math.max(118, Math.min(250, (X.bot - X.top) / groups.length));
  let y = X.top;
  for (const grp of groups) {
    txt(grp.ch, 80, y + 18, 34, { align: 'left', serif: true, fill: '#a0611e', stroke: null }); y += 44;
    grp.list.forEach((n, i) => {
      const here = (n.hub && S.scene === 'town' && S.hub === n.id) || (!n.hub && S.area === n.id), A = AREAS[n.id];
      button('map_' + n.id, 60 + (i % 3) * 320, y, 300, per - 62, { layer: 1, color: !n.open ? '#d5d9e5' : here ? '#fff3b0' : n.hub ? '#ffe9c4' : '#e3f7e8', dark: n.hub ? '#c98a1e' : '#3fa56a', disabled: !n.open || here, rad: 30,
        onDisabled: () => { if (!n.open) toast('【叮！】' + n.cond, '#c6cad6'); },
        onClick: () => { closeSheet(); go(() => n.hub ? toHub(n.id) : toArea(n.id)); },
        content: (cx, cy, w, h) => { txt(n.name, cx, cy - h * .18, Math.min(40, h * .34), { serif: true, fill: INK, stroke: null }); txt(!n.open ? '🔒 ' + n.cond.slice(0, 9) : here ? '目前位置' : n.hub ? '據點' : 'Lv.' + A.levels.join('–') + '・' + (g.explore[n.id] || 0) + '%', cx, cy + h * .24, Math.min(26, h * .22), { fill: '#6a5a40', stroke: null }); } });
    });
    y += per - 44;
  }
}
function sheetShop(X) {
  let y = X.top; txt('靈石：' + hero().stones, 540, y, 40, { fill: '#3a6ad0', stroke: null }); y += 50;
  for (const id of SHOP) {
    const it = ITEMS[id]; rr(60, y, 960, 140, 30); ctx.fillStyle = '#fffaf0'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
    itemIcon(id, 130, y + 70, 48); txt(it.name + '　擁有 ' + (G().items[id] || 0), 200, y + 46, 40, { align: 'left', fill: INK, stroke: null }); txt(it.desc, 200, y + 98, 28, { align: 'left', fill: '#7a6a50', stroke: null, weight: '700' });
    button('buy_' + id, 790, y + 25, 210, 92, { layer: 1, color: '#ffd36a', dark: '#c98a1e', label: it.price + ' 靈石', size: 34, disabled: hero().stones < it.price, onClick: () => { const r = buyItem(G(), id); if (r.ok) { S.game = r.state; SFX.bell(2); save(); } } });
    y += 158;
  }
  button('shop_talk', 290, y + 20, 500, 110, { layer: 1, color: '#9fd6ff', dark: '#4f94c9', label: '和阿福聊聊', size: 40, onClick: () => { closeSheet(); queueStory('npc_shop'); } });
}

// ═══════════════ 對話框與通知 ═══════════════
function drawDialog() {
  const d = S.dlg; if (!d) return; const L = d.lines[d.i]; if (!L || L.cmd) return;
  const bc = L.who === 'boss' && CHAPTERS.find(c => c.boss && c.boss.scenes.includes(d.id));
  UI.layer = 3; const [name, img] = bc ? [bc.boss.name, bc.boss.img] : (WHO[L.who] || ['', null]), full = fmt(L.text || '');
  d.ch = Math.min(full.length, d.ch + K.DT * 32); if (Math.floor(d.ch) % 3 === 0 && d.ch < full.length) { }
  const by = Math.min(V.bot - 40, 1880) - 420;
  ctx.fillStyle = 'rgba(15,20,40,.25)'; ctx.fillRect(V.x0, V.y0, V.x1 - V.x0, V.y1 - V.y0);
  if (img) sprite(img, L.who === 'hero' ? 260 : 820, by + 40, img === 'lulu' ? 330 : 560, { shadow: false });
  else if (L.who === 'mystery') { ctx.fillStyle = '#1e2a44'; ctx.beginPath(); ctx.ellipse(820, by - 220, 120, 230, 0, 0, TAU); ctx.fill(); txt('？', 820, by - 260, 120, { fill: '#a77bf3', stroke: null }); }
  panel(30, by, 1020, 400, 44, L.who === 'lulu' ? { top: '#2b3a55', bot: '#1e2a44', innerColor: 'rgba(247,201,72,.6)' } : {});
  if (name) { rr(70, by - 46, 300, 90, 30); ctx.fillStyle = L.who === 'lulu' ? '#f7c948' : '#2b3a55'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); txt(name, 220, by, 44, { serif: true, fill: L.who === 'lulu' ? INK : '#ffe9a8', stroke: null }); }
  const shown = full.slice(0, Math.floor(d.ch));
  wrap(shown, 920, 46, { serif: true }).forEach((l, i) => txt(l, 80, by + 100 + i * 66, 46, { align: 'left', serif: true, weight: '700', fill: L.who === 'lulu' ? '#fff' : L.who === 'narr' ? '#6a5a40' : INK, stroke: null }));
  if (d.ch >= full.length) txt('▼', 990, by + 350 + Math.sin(K.TIME * 6) * 6, 34, { fill: L.who === 'lulu' ? '#f7c948' : INK, stroke: null });
  button('dlg_skip', 860, by + 320, 170, 64, { layer: 3, color: '#e0e4ee', dark: '#8e94a8', label: '跳過', size: 28, alpha: .8, onClick: () => { const t = S.dlg; const i = t.lines.findIndex((l, k) => k >= t.i && l.cmd); if (i >= 0) { t.i = i; stepCmd(); } else endDlg(); } });
}
function drawToasts() {
  if (!S.toasts.length) return; const t = S.toasts[0]; t.t += K.DT;
  const k = t.t < .3 ? easeBack(t.t / .3) : t.t > 2.6 ? 1 - easeOut((t.t - 2.6) / .3) : 1, y = Math.max(V.top + 20, 30) - 260 + k * 260;
  const lines = t.text.split('\n').flatMap(l => wrap(l, 880, 38)); const h = 70 + lines.length * 52;
  ctx.save(); ctx.translate(0, y); panel(60, 0, 960, h, 36, { top: '#2b3a55', bot: '#1e2a44', innerColor: t.color });
  lines.forEach((l, i) => txt(l, 540, 56 + i * 52, 38, { fill: i ? '#fff' : t.color, stroke: null })); ctx.restore();
  if (t.t > 2.9) S.toasts.shift();
}

// ═══════════════ 主迴圈 ═══════════════
let last = 0;
function frame(now) {
  requestAnimationFrame(frame); step(now);
}
function step(now) {
  K.DT = clamp((now - last) / 1000 || .016, .001, .05); last = now; K.TIME += K.DT;
  updateTR(K.DT); updateFX(K.DT);
  if (S.sheet) S.sheetT += K.DT;
  if (S.walk > 0) { S.walk -= K.DT; if (S.exploreAt !== null && S.walk <= S.exploreAt) { S.exploreAt = null; if (S.scene === 'area') resolveExplore(); } }
  if (S.alert > 0) S.alert -= K.DT;
  if (S.pendingFight && S.alert <= .15) { const p = S.pendingFight; S.pendingFight = null; if (S.scene === 'area') fight(p.species, p.level, false); }
  if (S.scene === 'battle') updateBattle(K.DT);
  if (S.sheet === 'fuse') updateFuse(K.DT);
  UI.layer = S.dlg && S.dlg.lines[S.dlg.i] && !S.dlg.lines[S.dlg.i].cmd ? 3 : (S.scene === 'battle' && B() && B().result) ? 2 : S.sheet ? 1 : 0;
  UI.btns = [];
  ctx.setTransform(V.dpr * V.S, 0, 0, V.dpr * V.S, V.dpr * V.ox, V.dpr * V.oy);
  ctx.fillStyle = '#1e2a44'; ctx.fillRect(V.x0, V.y0, V.x1 - V.x0, V.y1 - V.y0);
  const layer = UI.layer;
  if (S.scene === 'loading') drawLoading();
  else if (S.scene === 'title') drawTitle();
  else if (S.scene === 'intro') background('bg_title', { dim: 'rgba(20,30,60,.35)' });
  else if (S.scene === 'starter') drawStarter();
  else if (S.scene === 'town') drawTown();
  else if (S.scene === 'area') drawArea();
  else if (S.scene === 'battle' && B()) drawBattle();
  if (S.scene === 'battle') drawBattleResult();
  UI.layer = layer;
  drawSheet(); UI.layer = layer; drawDialog(); UI.layer = layer;
  drawFX(); drawToasts();
  if (S.updateReady) { const L = UI.layer; UI.layer = 9; const y = Math.max(V.top + 12, 12); button('upd', 240, y, 600, 96, { layer: 9, color: '#9ff0b8', dark: '#3fa56a', label: '有新版本・點此更新', size: 36, pulse: true, onClick: () => { save(); location.reload(); } }); UI.layer = L; }
  drawTR();
  UI.prev = UI.btns;
}
// 測試掛勾：預覽面板隱藏時 rAF 會停，測試可用 __LX.step(秒) 手動推進
S.step = sec => { for (let i = 0, n = Math.round(sec * 30); i < n; i++) step(last + 33.4); };
S.api = { buy: id => { const r = buyItem(G(), id); if (r.ok) S.game = r.state; return r.ok; }, nextDest: () => { const sv = S.hub; return nextDestination(); }, curChapterN: () => curChapter().n, areaChapter: a => chOfArea(a).n, toHub, heal: () => { S.game = healAll(G()); save(); }, canBreak: () => canBreakthrough(hero(), G().items), loadSave, fight, act, toTown, toArea, startNew, chooseStarter, doExplore, openSheet, closeSheet, advanceDlg, closeResult, doFuse, doBreakthrough, quest, G, B };

// ═══════════════ 啟動 ═══════════════
resize(); requestAnimationFrame(frame);
try { if (JSON.parse(localStorage.getItem('lingxu.muted') || 'false')) setMuted(true); } catch (e) { }
if (/[?&]mute=1/.test(location.search)) { setMuted(true); AU.forceMute = true; }   // 自動化測試用：全程靜音
let n = 0; loadImages(CORE_IMG, () => { S.load = ++n / CORE_IMG.length; }).then(() => { S.scene = 'title'; playBGM('title'); });
// 開發時（localhost）預設不啟用 SW，避免快取到舊檔；加 ?sw=1 可測試離線與安裝
const devHost = /^(localhost|127\.0\.0\.1)$/.test(location.hostname), wantSW = !devHost || /[?&]sw=1/.test(location.search);
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  if (wantSW) {
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').catch(() => { });
    // 新版 SW 接手（skipWaiting + clients.claim）時顯示更新鈕；第一次安裝不提示
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController) S.updateReady = true; });
  }
  else navigator.serviceWorker.getRegistrations().then(rs => rs.forEach(r => r.unregister())).catch(() => { });
}
