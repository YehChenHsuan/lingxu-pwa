// 自動調校各回首領強度：在記憶體中改首領 base/growth 倍率，找出讓「無剋制隊伍」勝率最接近 75% 的倍率，
// 寫到 tools/boss_tune.json，再由 gen_campaign.mjs 讀取。用法：node tools/tune_bosses.mjs && node tools/gen_campaign.mjs
import fs from 'node:fs';
import { MONSTERS } from '../data/monsters.js';
import { AREAS } from '../data/world.js';
import { CHAPTERS } from '../data/chapters.js';
import { bossRate } from './sim_bosses.mjs';
const out = {};
for (const c of CHAPTERS.filter((x) => x.n >= 3)) {
  const B = MONSTERS[AREAS[c.boss.area].boss.species], base0 = { ...B.base }, gr0 = { ...B.growth };
  let lo = .3, hi = 3, best = 1;
  for (let it = 0; it < 12; it++) {
    const m = (lo + hi) / 2;
    B.base = { ...base0, hp: base0.hp * m, atk: base0.atk * Math.sqrt(m) }; B.growth = { ...gr0, hp: gr0.hp * m, atk: gr0.atk * Math.sqrt(m) };
    const r = bossRate(c.n, false, 500).rate; best = m;
    if (r > .8) lo = m; else hi = m;
  }
  B.base = base0; B.growth = gr0;
  out[c.n] = +best.toFixed(3);
}
fs.writeFileSync(new URL('./boss_tune.json', import.meta.url), JSON.stringify(out, null, 1));
console.log('首領強度倍率', out);
