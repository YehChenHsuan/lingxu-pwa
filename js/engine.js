// 引擎：虛擬解析度、繪圖工具、自繪按鈕、輸入、粒子、轉場、音效。畫面邏輯在 main.js。
export const cv = document.getElementById('c'), ctx = cv.getContext('2d');
export const TAU = Math.PI * 2, INK = '#2b3a55';
export const FONT = '"Noto Serif TC","Source Han Serif TC","PMingLiU","Microsoft JhengHei","PingFang TC",serif';
export const FONT_UI = '"Microsoft JhengHei","PingFang TC","Noto Sans TC",system-ui,sans-serif';
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
export const easeOut = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
export const easeBack = t => { t = clamp(t, 0, 1); const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
export const easeInOut = t => { t = clamp(t, 0, 1); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
export const rnd = (a, b) => a + Math.random() * (b - a);
export const K = { TIME: 0, DT: .016 };

// ─────────── 視口：直式 1080×1920 等比縮放（橫向時置中加邊）───────────
export const V = { W: 1, H: 1, dpr: 1, S: 1, ox: 0, oy: 0, VW: 1080, VH: 1920, x0: 0, y0: 0, x1: 1080, y1: 1920, st: 0, sb: 0 };
export function resize() {
  const vv = window.visualViewport;
  V.W = Math.max(1, Math.round(vv ? vv.width : innerWidth)); V.H = Math.max(1, Math.round(vv ? vv.height : innerHeight));
  V.dpr = Math.min(3, devicePixelRatio || 1);
  cv.width = Math.round(V.W * V.dpr); cv.height = Math.round(V.H * V.dpr); cv.style.width = V.W + 'px'; cv.style.height = V.H + 'px';
  let st = 0, sb = 0, sl = 0, sr = 0;
  try { const cs = getComputedStyle(document.getElementById('safe')); st = parseFloat(cs.paddingTop) || 0; sb = parseFloat(cs.paddingBottom) || 0; sl = parseFloat(cs.paddingLeft) || 0; sr = parseFloat(cs.paddingRight) || 0; } catch (e) { }
  const aw = Math.max(1, V.W - sl - sr), ah = Math.max(1, V.H - st - sb);
  // 寬度優先：手機比例比 9:16 更細長時，多出來的高度往上下延伸（V.y0/V.y1），版面以 0..1920 為安全區
  V.S = Math.min(aw / V.VW, ah / V.VH);   // 完整 1080×1920 一定放得下；更細長的手機上下多出的空間由 V.top/V.bot 使用
  V.ox = sl + (aw - V.VW * V.S) / 2; V.oy = st + (ah - V.VH * V.S) / 2;
  V.x0 = -V.ox / V.S; V.y0 = -V.oy / V.S; V.x1 = (V.W - V.ox) / V.S; V.y1 = (V.H - V.oy) / V.S;
  V.top = Math.max(0, V.y0 + st / V.S); V.bot = Math.min(V.VH, V.y1 - sb / V.S);   // 實際可見的安全範圍
}

// ─────────── 繪圖 ───────────
export function rr(x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
export function txt(s, x, y, size, o = {}) {
  ctx.font = (o.weight || '900') + ' ' + size + 'px ' + (o.serif ? FONT : FONT_UI); ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle'; ctx.lineJoin = 'round';
  if (o.stroke !== null) { ctx.lineWidth = o.lw || size * .2; ctx.strokeStyle = o.stroke || INK; ctx.strokeText(s, x, y); }
  ctx.fillStyle = o.fill || '#fff'; ctx.fillText(s, x, y);
}
// 自動換行（中文逐字）
export function wrap(s, maxW, size, o = {}) {
  ctx.font = (o.weight || '700') + ' ' + size + 'px ' + (o.serif ? FONT : FONT_UI);
  const lines = []; let cur = '';
  for (const ch of s) { if (ch === '\n') { lines.push(cur); cur = ''; continue; } if (ctx.measureText(cur + ch).width > maxW && cur) { lines.push(cur); cur = ch; } else cur += ch; }
  if (cur) lines.push(cur); return lines;
}
export function panel(x, y, w, h, r, o = {}) {
  ctx.fillStyle = 'rgba(30,40,70,.22)'; rr(x, y + 10, w, h, r); ctx.fill();
  rr(x, y, w, h, r); const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, o.top || '#fffaf0'); g.addColorStop(1, o.bot || '#f3ead6'); ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = o.lw || 6; ctx.strokeStyle = o.line || INK; ctx.stroke();
  if (o.inner !== false) { rr(x + 12, y + 12, w - 24, h - 24, Math.max(4, r - 10)); ctx.lineWidth = 2.5; ctx.strokeStyle = o.innerColor || 'rgba(184,140,60,.55)'; ctx.stroke(); }
}
export function bar(x, y, w, h, f, c1, c2) {
  rr(x, y, w, h, h / 2); ctx.fillStyle = 'rgba(30,40,70,.35)'; ctx.fill();
  if (f > 0) { rr(x, y, Math.max(h, w * clamp(f, 0, 1)), h, h / 2); const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, c1); g.addColorStop(1, c2 || c1); ctx.fillStyle = g; ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; rr(x + 4, y + 3, Math.max(0, w * clamp(f, 0, 1) - 8), h * .35, h / 4); ctx.fill(); }
  rr(x, y, w, h, h / 2); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
}
export function starPath(x, y, r) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } ctx.closePath(); }

// ─────────── 圖片 ───────────
export const IMG = {};
const PENDING = {};
// 延遲載入：畫面第一次用到某張圖時才下載；下載期間先畫佔位
export function img(id) { if (!id) return null; const im = IMG[id]; if (im) return im; if (!PENDING[id]) { PENDING[id] = 1; const x = new Image(); x.decoding = 'async'; x.onload = () => { IMG[id] = x; }; x.src = 'assets/img/' + id + '.webp'; } return null; }
export function loadImages(ids, onEach) {
  return Promise.all(ids.map(id => new Promise(res => {
    const im = new Image(); im.decoding = 'async';
    im.onload = () => { IMG[id] = im; onEach && onEach(); res(); }; im.onerror = () => { onEach && onEach(); res(); };
    im.src = 'assets/img/' + id + '.webp';
  })));
}
// 畫圖（置中、底部對齊），找不到圖就畫佔位
export function sprite(id, x, y, h, o = {}) {
  const im = img(id);
  ctx.save(); ctx.translate(x, y); if (o.flip) ctx.scale(-1, 1); if (o.sx || o.sy) ctx.scale(o.sx || 1, o.sy || 1); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
  if (o.shadow !== false) { ctx.fillStyle = 'rgba(20,30,60,.25)'; ctx.beginPath(); ctx.ellipse(0, 0, h * .32, h * .07, 0, 0, TAU); ctx.fill(); }
  if (im) { const w = h * im.width / im.height; ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; if (o.tint) { ctx.filter = o.tint; } ctx.drawImage(im, -w / 2, -h, w, h); ctx.filter = 'none'; }
  else { ctx.fillStyle = o.color || '#9bc'; ctx.beginPath(); ctx.arc(0, -h * .45, h * .38, 0, TAU); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); txt(o.label || '?', 0, -h * .45, h * .2); }
  ctx.restore();
}
export function background(id, o = {}) {
  const im = img(id), w = V.x1 - V.x0, h = V.y1 - V.y0;
  if (im) { ctx.imageSmoothingQuality = 'high'; const s = Math.max(w / im.width, h / im.height), dw = im.width * s, dh = im.height * s; ctx.drawImage(im, V.x0 + (w - dw) / 2, V.y0 + (h - dh) * .3, dw, dh); }
  else { const g = ctx.createLinearGradient(0, V.y0, 0, V.y1); g.addColorStop(0, '#8fd3f4'); g.addColorStop(1, '#d9f2c2'); ctx.fillStyle = g; ctx.fillRect(V.x0, V.y0, w, h); }
  if (o.dim) { ctx.fillStyle = o.dim; ctx.fillRect(V.x0, V.y0, w, h); }
}

// ─────────── 自繪按鈕（即時模式）───────────
export const UI = { btns: [], prev: [], st: {}, hot: null, active: null, layer: 0, px: -1e6, py: -1e6 };
export function button(id, x, y, w, h, o = {}) {
  const st = UI.st[id] || (UI.st[id] = { h: 0, p: 0, s: 1, vs: 0 }), layer = o.layer || 0, dis = !!o.disabled;
  UI.btns.push({ id, x, y, w, h, layer, onClick: dis ? (o.onDisabled || null) : o.onClick });
  const hov = UI.hot === id && layer === UI.layer && !dis, pr = UI.active === id && hov, DT = K.DT;
  st.h += ((hov ? 1 : 0) - st.h) * Math.min(1, DT * 14); st.p += ((pr ? 1 : 0) - st.p) * Math.min(1, DT * 28);
  st.vs += (-420 * (st.s - 1) - 16 * st.vs) * DT; st.s += st.vs * DT;
  const D = Math.max(8, h * .08), rad = o.rad ?? Math.min(w, h) * .32, c = dis ? '#c6cad6' : (o.color || '#f7c948'), cd = dis ? '#8e94a8' : (o.dark || '#c9922a');
  const sc = st.s * (1 + st.h * .03) * (o.pulse && !dis ? 1 + Math.sin(K.TIME * 6) * .03 : 1), off = st.p * D * .85, fh = h - D;
  ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(sc, sc); ctx.translate(-w / 2, -h / 2);
  if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
  ctx.fillStyle = 'rgba(30,40,70,.22)'; rr(0, D + 8, w, fh, rad); ctx.fill();
  if (o.pulse && !dis) { ctx.shadowColor = '#fff3b0'; ctx.shadowBlur = 36; }
  rr(0, D, w, fh, rad); ctx.fillStyle = cd; ctx.fill(); ctx.shadowBlur = 0; ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  rr(0, off, w, fh, rad); const g = ctx.createLinearGradient(0, off, 0, off + fh); g.addColorStop(0, o.color2 || c); g.addColorStop(1, c); ctx.fillStyle = g; ctx.fill(); ctx.stroke();
  ctx.save(); rr(0, off, w, fh, rad); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,' + (.25 + st.h * .2) + ')'; rr(8, off + 6, w - 16, fh * .42, rad * .8); ctx.fill(); ctx.restore();
  const cx = w / 2, cy = off + fh / 2;
  if (o.content) o.content(cx, cy, w, fh);
  else if (o.label) { if (o.sub) { txt(o.label, cx, cy - fh * .14, o.size || fh * .32, { stroke: o.ink || INK }); txt(o.sub, cx, cy + fh * .24, fh * .18, { fill: o.subColor || '#fff8dc', stroke: o.ink || INK, lw: 6 }); } else txt(o.label, cx, cy + 2, o.size || fh * .38, { stroke: o.ink || INK }); }
  if (o.badge) { ctx.fillStyle = '#f2665e'; ctx.beginPath(); ctx.arc(w - 14, off + 14, 22, 0, TAU); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); txt('!', w - 14, off + 15, 30, { stroke: null }); }
  ctx.restore();
}
export function hitTest(x, y) { let best = null; for (const b of UI.prev) if ((b.layer === UI.layer || b.layer === 9) && x >= b.x - 10 && x <= b.x + b.w + 10 && y >= b.y - 10 && y <= b.y + b.h + 10) best = b; return best; }

// ─────────── 粒子與畫面震動 ───────────
export const FX = { parts: [], rings: [], pops: [], trauma: 0, flash: 0, flashColor: '#fff', st: 0 };
export function burst(x, y, n, colors, spd, o = {}) {
  for (let i = 0; i < n; i++) { const a = rnd(0, TAU), v = rnd(spd * .3, spd); FX.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.up || 0), life: 0, max: rnd(.4, .9) * (o.life || 1), size: rnd(8, 18) * (o.size || 1), color: colors[i % colors.length], type: o.type || (i % 3 ? 'dot' : 'star'), rot: rnd(0, TAU), vr: rnd(-8, 8), grav: o.grav ?? 700 }); }
}
export function ring(x, y, r1, r2, dur, color, lw) { FX.rings.push({ x, y, r1, r2, t: 0, dur, color, lw: lw || 12 }); }
export function pop(x, y, text, color, size) { FX.pops.push({ x, y, text, color: color || '#fff', size: size || 72, t: 0 }); }
export function shake(a) { FX.trauma = Math.min(1, FX.trauma + a); }
export function updateFX(dt) {
  for (const p of FX.parts) { p.life += dt; p.vy += p.grav * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 1 - 1.5 * dt; p.rot += p.vr * dt; }
  FX.parts = FX.parts.filter(p => p.life < p.max); if (FX.parts.length > 600) FX.parts.splice(0, FX.parts.length - 600);
  for (const r of FX.rings) r.t += dt; FX.rings = FX.rings.filter(r => r.t < r.dur);
  for (const p of FX.pops) p.t += dt; FX.pops = FX.pops.filter(p => p.t < 1.1);
  FX.trauma = Math.max(0, FX.trauma - 1.6 * dt); FX.flash = Math.max(0, FX.flash - 3 * dt); FX.st += dt * 30;
}
export function shakeOffset() { const s = FX.trauma * FX.trauma; return [Math.sin(FX.st * 1.7) * 18 * s, Math.sin(FX.st * 2.3) * 12 * s]; }
export function drawFX() {
  for (const r of FX.rings) { const k = r.t / r.dur; ctx.globalAlpha = 1 - k; ctx.lineWidth = r.lw * (1 - k * .6); ctx.strokeStyle = r.color; ctx.beginPath(); ctx.arc(r.x, r.y, Math.max(0, lerp(r.r1, r.r2, easeOut(k))), 0, TAU); ctx.stroke(); }
  for (const p of FX.parts) {
    const k = p.life / p.max, s = Math.max(0, p.size * (1 - k * k)); ctx.globalAlpha = clamp(2 - k * 2, 0, 1); ctx.fillStyle = p.color;
    if (p.type === 'star') { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); starPath(0, 0, s); ctx.fill(); ctx.restore(); }
    else if (p.type === 'petal') { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.beginPath(); ctx.ellipse(0, 0, s, s * .5, 0, 0, TAU); ctx.fill(); ctx.restore(); }
    else { ctx.beginPath(); ctx.arc(p.x, p.y, s * .6, 0, TAU); ctx.fill(); }
  }
  ctx.globalAlpha = 1;
  for (const p of FX.pops) { ctx.globalAlpha = clamp(2.2 - p.t * 2, 0, 1); txt(p.text, p.x, p.y - easeOut(p.t) * 110, p.size * easeBack(Math.min(1, p.t * 5)), { fill: p.color, lw: p.size * .22 }); }
  ctx.globalAlpha = 1;
  if (FX.flash > 0) { ctx.globalAlpha = FX.flash; ctx.fillStyle = FX.flashColor; ctx.fillRect(V.x0, V.y0, V.x1 - V.x0, V.y1 - V.y0); ctx.globalAlpha = 1; }
}

// ─────────── 轉場（水墨圓）───────────
export const TR = { on: false, t: 0, fn: null, done: false };
export function go(fn) { if (TR.on) return; TR.on = true; TR.t = 0; TR.fn = fn; TR.done = false; SFX.swoosh(); }
export function updateTR(dt) { if (!TR.on) return; TR.t += dt / .7; if (TR.t >= .5 && !TR.done) { TR.done = true; TR.fn(); UI.hot = null; } if (TR.t >= 1) TR.on = false; }
export function drawTR() {
  if (!TR.on) return;
  const R = Math.hypot(V.x1 - V.x0, V.y1 - V.y0) * .6, cx = (V.x0 + V.x1) / 2, cy = (V.y0 + V.y1) / 2, k = TR.t < .5 ? easeInOut(TR.t * 2) : 1 - easeInOut((TR.t - .5) * 2);
  ctx.fillStyle = '#1e2a44'; ctx.beginPath(); ctx.rect(V.x0, V.y0, V.x1 - V.x0, V.y1 - V.y0); ctx.arc(cx, cy, Math.max(0, R * (1 - k)), 0, TAU, true); ctx.fill('evenodd');
  if (k > .9) { ctx.globalAlpha = (k - .9) * 10; txt('靈', cx, cy, 160, { serif: true, fill: '#f7c948', stroke: null }); ctx.globalAlpha = 1; }
}

// ─────────── 音效（Web Audio 即時合成）＋ BGM（有檔案就播檔案，沒有就程序化五聲音階）───────────
export const AU = { ctx: null, master: null, sfx: null, mus: null, muted: false, track: null, el: null, proc: null, step: 0, next: 0, vol: .55 };
export function audioInit() {
  if (AU.ctx) { if (AU.ctx.state === 'suspended') AU.ctx.resume(); return; }
  try {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const a = AU.ctx = new C();
    const comp = a.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 8; comp.connect(a.destination);
    AU.master = a.createGain(); AU.master.gain.value = AU.muted ? 0 : 1; AU.master.connect(comp);
    AU.sfx = a.createGain(); AU.sfx.gain.value = .7; AU.sfx.connect(AU.master);
    AU.mus = a.createGain(); AU.mus.gain.value = .18; AU.mus.connect(AU.master);
    const n = a.sampleRate, b = AU.noise = a.createBuffer(1, n, n), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    setInterval(procTick, 100);
    if (AU.track) playBGM(AU.track, true);
  } catch (e) { AU.ctx = null; }
}
export function setMuted(m) { if (AU.forceMute) m = true; AU.muted = m; if (AU.ctx) AU.master.gain.setTargetAtTime(m ? 0 : 1, AU.ctx.currentTime, .03); if (AU.el) AU.el.muted = m; }
function tone(fs, dur, vol, type, when, bus) {
  const a = AU.ctx; if (!a) return; const t0 = a.currentTime + (when || 0), o = a.createOscillator(), g = a.createGain(); o.type = type || 'sine';
  o.frequency.setValueAtTime(fs[0][1], t0); for (let i = 1; i < fs.length; i++) o.frequency.exponentialRampToValueAtTime(Math.max(20, fs[i][1]), t0 + fs[i][0]);
  g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + .01); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
  o.connect(g); g.connect(bus || AU.sfx); o.start(t0); o.stop(t0 + dur + .05);
}
function noise(f1, f2, dur, vol, type, when) {
  const a = AU.ctx; if (!a) return; const t0 = a.currentTime + (when || 0), s = a.createBufferSource(); s.buffer = AU.noise; s.loop = true;
  const f = a.createBiquadFilter(); f.type = type || 'lowpass'; f.frequency.setValueAtTime(f1, t0); f.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t0 + dur);
  const g = a.createGain(); g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur); s.connect(f); f.connect(g); g.connect(AU.sfx); s.start(t0, Math.random() * .5); s.stop(t0 + dur + .05);
}
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
export const SFX = {
  click() { tone([[0, 660], [.05, 990]], .08, .16, 'triangle'); },
  hover() { tone([[0, 1300], [.02, 1350]], .03, .03, 'sine'); },
  swoosh() { noise(300, 2200, .35, .08, 'bandpass'); },
  text() { tone([[0, 880 + Math.random() * 120], [.02, 900]], .03, .03, 'triangle'); },
  hit(eff) { noise(2400, 200, .18, .32); tone([[0, eff === 'super' ? 260 : 180], [.12, 60]], .16, .4, 'sine'); if (eff === 'super') tone([[0, 1200], [.1, 1600]], .14, .1, 'triangle', .02); },
  miss() { noise(800, 3000, .2, .08, 'highpass'); },
  heal() { [784, 988, 1175, 1568].forEach((f, i) => tone([[0, f], [.1, f]], .3, .1, 'sine', i * .06)); },
  buff() { tone([[0, 400], [.25, 1200]], .3, .12, 'triangle'); },
  faint() { tone([[0, 420], [.45, 90]], .5, .25, 'triangle'); },
  talisman() { noise(600, 3000, .25, .1, 'bandpass'); tone([[0, 520], [.2, 1040]], .25, .12, 'square'); },
  shake() { tone([[0, 300], [.06, 240]], .1, .16, 'triangle'); },
  caught() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone([[0, f], [.1, f]], .35, .16, 'triangle', i * .08)); },
  escape() { tone([[0, 600], [.25, 200]], .3, .18, 'sawtooth'); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone([[0, f], [.1, f]], .4, .18, 'triangle', i * .11)); tone([[0, 1047], [.1, 1047]], .8, .12, 'sine', .45); },
  lose() { [392, 330, 262].forEach((f, i) => tone([[0, f], [.25, f * .97]], .4, .14, 'sine', i * .2)); },
  ding() { tone([[0, 1568], [.05, 1568]], .7, .2, 'sine'); tone([[0, 2093], [.05, 2093]], .6, .1, 'sine', .08); },
  levelUp() { PENTA.slice(0, 7).forEach((n, i) => tone([[0, 523 * Math.pow(2, n / 12)], [.1, 523 * Math.pow(2, n / 12)]], .25, .14, 'triangle', i * .06)); },
  fuse() { noise(200, 2000, 1.2, .12, 'bandpass'); tone([[0, 110], [1.2, 440]], 1.3, .2, 'sawtooth'); },
  fuseDone() { noise(4000, 200, .6, .35); [523, 784, 1047, 1568].forEach((f, i) => tone([[0, f], [.1, f]], .5, .16, 'triangle', .05 + i * .07)); },
  bell(i) { const f = 523 * Math.pow(2, PENTA[i % PENTA.length] / 12); tone([[0, f], [.1, f]], .5, .12, 'sine'); },
};
// BGM：若 assets/audio/<name>.webm（Opus）或 .m4a 存在就播；否則用程序化五聲音階
const BGM_STYLE = { title: [0, 72], town: [0, 84], explore: [1, 96], battle: [2, 132], boss: [3, 140] };
export function playBGM(name, force) {
  if (AU.track === name && !force) return; AU.track = name;
  if (AU.el) { AU.el.pause(); AU.el = null; }
  const ext = AU.ext ?? (AU.ext = (() => { const a = document.createElement('audio'); return a.canPlayType('audio/webm; codecs="opus"') ? 'webm' : a.canPlayType('audio/mp4; codecs="mp4a.40.2"') ? 'm4a' : ''; })());
  AU.proc = BGM_STYLE[name] || null; AU.step = 0;
  if (ext && window.BGM_FILES && window.BGM_FILES[name]) {
    audioURL(window.BGM_FILES[name], ext).then(url => {
      if (!url || AU.track !== name) return;
      const el = new Audio(url); el.loop = true; el.volume = AU.vol; el.muted = AU.muted;
      el.play().then(() => { if (AU.track === name) { if (AU.el) AU.el.pause(); AU.el = el; AU.proc = null; } else el.pause(); }).catch(() => { });
    });
  }
}
// 以 fetch 取得完整檔案再轉成 blob URL：Service Worker 能整檔快取（<audio> 直接請求會分段，快取不了）
const AUDIO_URLS = {};
function audioURL(file, ext) {
  return AUDIO_URLS[file] || (AUDIO_URLS[file] = fetch('assets/audio/' + file + '.' + ext).then(r => r.ok ? r.blob() : null).then(b => b ? URL.createObjectURL(b) : null).catch(() => null));
}
// 短曲（勝利）：暫停目前 BGM 播一次；沒有檔案時用合成音效
export function playJingle(name, fallback) {
  const ext = AU.ext, file = window.BGM_FILES && window.BGM_FILES[name];
  if (!ext || !file) { fallback && fallback(); return; }
  if (AU.el) { AU.el.pause(); AU.el = null; } AU.proc = null; AU.track = null;
  audioURL(file, ext).then(url => { if (!url) return fallback && fallback(); const el = new Audio(url); el.volume = AU.vol; el.muted = AU.muted; el.play().catch(() => fallback && fallback()); });
}
function procTick() {
  const a = AU.ctx; if (!a || a.state !== 'running' || !AU.proc || AU.el) return;
  const [mode, bpm] = AU.proc, beat = 60 / bpm / 2; if (AU.next < a.currentTime) AU.next = a.currentTime + .05;
  const root = [62, 57, 55, 50][mode], mf = n => 440 * Math.pow(2, (n - 69) / 12), PROG = [[0, 7], [-3, 4], [5, 9], [2, 7]];
  while (AU.next < a.currentTime + .35) {
    const s = AU.step++, w = AU.next - a.currentTime, ch = PROG[(s >> 4) & 3];
    const mel = [0, 2, 4, 7, 9, 12, 9, 7, 4, 7, 9, 12, 14, 12, 9, 7][(s * (mode + 3) >> 1) % 16];
    if (s % 2 === 0 || mode >= 2) tone([[0, mf(root + 12 + mel + ch[0])], [.1, mf(root + 12 + mel + ch[0])]], mode >= 2 ? .18 : .4, mode >= 2 ? .32 : .45, mode >= 2 ? 'square' : 'triangle', w, AU.mus);
    if (s % 4 === 0) tone([[0, mf(root - 12 + ch[0])], [.2, mf(root - 12 + ch[0])]], .6, .7, 'sine', w, AU.mus);
    if (mode >= 2 && s % 4 === 2) { const t0 = a.currentTime + w, sN = a.createBufferSource(); sN.buffer = AU.noise; const g = a.createGain(); g.gain.setValueAtTime(.25, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + .06); sN.connect(g); g.connect(AU.mus); sN.start(t0); sN.stop(t0 + .08); }
    AU.next += beat;
  }
}
