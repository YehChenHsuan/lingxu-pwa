// 瀏覽器內自動通關機器人：用畫面上的同一套 API 從頭打到指定旗標（demoClear＝第一回、ch2Clear＝第二回），統計步數與估計時間。
// 用法（在遊戲頁面主控台）：await (await import('/tools/playbot.js')).run(800)  → 回傳進度摘要；可重複呼叫接續。
const S = window.__LX, A = S.api;
const BOT = window.__BOT || (window.__BOT = { explores: 0, battles: 0, wins: 0, loses: 0, catches: 0, fuses: 0, dialogs: 0, turns: 0, estSec: 0, log: [] });
let M, SK, W, ST;
async function deps() { if (M) return; M = await import('/data/monsters.js'); SK = await import('/data/skills.js'); W = await import('/data/world.js'); ST = await import('/js/logic/monster.js'); }
const bonus = () => 1 + Math.min(S.game.hero.realm, 9) * .04;
const maxHp = m => ST.stats(m, bonus()).hp;
function pickSkill(b) {
  const am = b.bs.ally.party[b.bs.ally.active], foe = b.bs.foe.mon, fe = M.MONSTERS[foe.species].element;
  const sk = M.MONSTERS[am.species].skills.map(id => SK.SKILLS[id]);
  const score = s => s.power ? s.power * (M.BEATS[s.element] === fe ? 1.5 : M.BEATS[fe] === s.element ? .67 : 1) : (s.effect && s.effect.type === 'heal' && am.hp < maxHp(am) * .45 ? 90 : 10);
  return sk.sort((a, b) => score(b) - score(a))[0].id;
}
function arrangeParty() {
  const g = S.game, all = [...g.party, ...g.bag].sort((a, b) => b.level - a.level || b.hp - a.hp);
  const party = all.slice(0, 3), bag = all.slice(3);
  S.game = { ...g, party, bag };
}
function tryFuse() {
  const g = S.game; if (!g.flags.cauldron) return false;
  const all = [...g.party, ...g.bag];
  for (const r of W.RECIPES) {
    if (g.dex.caught[r.result]) continue;
    const a = all.find(m => m.species === r.a), b = all.find(m => m.species === r.b && m !== a);
    if (a && b && all.length > 2) { A.openSheet('fuse'); S.fuse.a = a.uid; S.fuse.b = b.uid; A.doFuse(); S.step(2.2); A.closeSheet(); BOT.fuses++; BOT.estSec += 15; BOT.log.push('fuse ' + r.result); return true; }
  }
  if (!g.quests.done.m3 && all.length > 2) { const w = all.slice().sort((x, y) => x.level - y.level); A.openSheet('fuse'); S.fuse.a = w[0].uid; S.fuse.b = w[1].uid; A.doFuse(); S.step(2.2); A.closeSheet(); BOT.fuses++; BOT.estSec += 15; return true; }
  return false;
}
function stepBot() {
  if (S.dlg && S.dlg.id && BOT.lastDlg !== S.dlg) { BOT.lastDlg = S.dlg; (BOT.storyLog || (BOT.storyLog = [])).push(S.dlg.id); }
  if (S.dlg) { A.advanceDlg(); A.advanceDlg(); BOT.dialogs++; BOT.estSec += 1.2; return; }
  if (S.scene === 'title') { A.startNew(); return; }
  if (S.scene === 'starter') { A.chooseStarter('dewfrog'); return; }
  if (S.scene === 'battle' && S.battle) {
    const b = S.battle;
    if (b.result) { if (b.result.lose) BOT.loses++; else if (b.result.title === '收服成功！') BOT.catches++; else BOT.wins++; A.closeResult(); S.step(1); return; }
    if (b.cur || b.q.length) { S.step(.4); return; }
    BOT.turns++; BOT.estSec += 5;
    if (b.menu === 'switch' || b.needSwitch) { const i = b.bs.ally.party.findIndex((m, k) => m.hp > 0 && k !== b.bs.ally.active); A.act({ type: 'switch', to: i }); return; }
    const am = b.bs.ally.party[b.bs.ally.active], foe = b.bs.foe.mon, fr = foe.hp / ST.stats(foe, 1).hp, it = S.game.items;
    const want = !b.isBoss && !S.game.dex.caught[foe.species] && (S.game.party.length + S.game.bag.length) < 8;
    if (want && fr < .5 && (it.tali_hi > 0 || it.tali > 0)) { A.act({ type: 'catch', item: it.tali_hi > 0 ? 'tali_hi' : 'tali' }); return; }
    if (am.hp < maxHp(am) * .3 && it.heal_s > 0) { A.act({ type: 'item', item: 'heal_s', target: b.bs.ally.active }); return; }
    A.act({ type: 'skill', skill: pickSkill(b) }); return;
  }
  if (S.walk > 0 || S.pendingFight || S.alert > 0 || (window.__TR && window.__TR.on)) { S.step(.3); return; }
  if (A.canBreak()) { A.doBreakthrough(); BOT.log.push('breakthrough'); return; }
  const g = S.game, hurt = g.party.reduce((s, m) => s + m.hp, 0) < g.party.reduce((s, m) => s + maxHp(m), 0) * .55;
  if (S.scene === 'town') {
    if (hurt) { A.heal(); BOT.estSec += 4; }
    for (let k = 0; k < 8 && (S.game.items.tali_hi || 0) < 4 && S.game.hero.stones >= 200; k++) A.buy('tali_hi');
    for (let k = 0; k < 8 && (S.game.items.tali || 0) < 6 && S.game.hero.stones >= 40; k++) A.buy('tali');
    for (let k = 0; k < 4 && (S.game.items.heal_s || 0) < 4 && S.game.hero.stones >= 60; k++) A.buy('heal_s');
    arrangeParty(); if (tryFuse()) { arrangeParty(); return; }
    { const d = A.nextDest(); if (d.hub) A.toHub(d.hub); else A.toArea(d.area); }
    S.step(1); BOT.estSec += 3; return;
  }
  if (S.scene === 'area') {
    arrangeParty(); if (tryFuse()) return;
    if (hurt) { A.toTown(); S.step(1); BOT.estSec += 3; return; }
    if (A.areaChapter(S.area) !== A.curChapterN() || (S.area === 'forest' && g.flags.valley && !g.flags.bossDefeated)) { A.toTown(); return; }
    A.doExplore(); BOT.explores++; BOT.estSec += 2.5; S.step(.9); return;
  }
  S.step(.5);
}
export async function run(n = 500, until = 'demoClear') {
  await deps();
  for (let i = 0; i < n && !(S.game && S.game.flags[until]); i++) { try { stepBot(); } catch (e) { BOT.log.push('ERR ' + e.message); return summary('error: ' + e.message + ' @' + (e.stack || '').split('\n')[1]); } }
  return summary();
}
function summary(extra) {
  const g = S.game || {}; const h = g.hero || {};
  return JSON.stringify({ extra, scene: S.scene, hub: S.hub, demoClear: !!(g.flags && g.flags.demoClear), ch2Clear: !!(g.flags && g.flags.ch2Clear), realm: h.realm, cult: h.cultivation, stones: h.stones, party: (g.party || []).map(m => m.species + m.level), bag: (g.bag || []).length,
    done: Object.keys((g.quests || {}).done || {}), active: (g.quests || {}).active, explore: g.explore, items: g.items, ...BOT, log: BOT.log.slice(-8), storyLog: BOT.storyLog || [], lastDlg: undefined, estMin: +(BOT.estSec / 60).toFixed(1) });
}
