// 收服機率
import { MONSTERS } from '../../data/monsters.js';
import { stats } from './monster.js';

// catchChance = min(.95, catchRate * (1 - hpRatio*0.85) * itemMult)；boss / catchRate 0 → 0
export function catchChance(mon, itemMult = 1) {
  const sp = MONSTERS[mon.species];
  if (!sp || sp.boss || !sp.catchRate) return 0;
  const max = stats(mon, 1).hp;
  const ratio = Math.min(1, Math.max(0, mon.hp / max));
  return Math.min(0.95, sp.catchRate * (1 - ratio * 0.85) * itemMult);
}
