// 宿主任務系統（萬靈錄）
import { QUESTS, CHAPTER_CHAIN } from '../../data/world.js';
import { addCultivation } from './realm.js';

const STATE_BASED = new Set(['realm', 'explore', 'party', 'catchKinds']);

function currentValue(s, q) {
  const g = q.goal;
  switch (g.type) {
    case 'realm': return s.hero.realm;
    case 'explore': return s.explore?.[g.target] || 0;
    case 'party': return s.party.length;
    case 'catchKinds': return Object.keys(s.dex.caught).length;
    default: return s.quests.progress[q.id] || 0;
  }
}

function grantReward(s, reward) {
  const info = { ...structuredClone(reward), levelUps: [] };
  if (reward.stones) s.hero.stones += reward.stones;
  for (const [id, n] of Object.entries(reward.items || {})) s.items[id] = (s.items[id] || 0) + n;
  if (reward.cultivation) {
    const r = addCultivation(s.hero, reward.cultivation);
    s.hero = r.hero;
    info.levelUps = r.events.map((e) => e.realm);
  }
  if (reward.unlock) s.flags[reward.unlock] = true;
  return info;
}

// 完成任務並自動領獎、接續 next（就地修改複本 s）
function complete(s, id) {
  const q = QUESTS[id];
  s.quests.active = s.quests.active.filter((x) => x !== id);
  s.quests.done[id] = true;
  const reward = grantReward(s, q.reward || {});
  if (q.next && !s.quests.done[q.next] && !s.quests.active.includes(q.next)) {
    s.quests.active.push(q.next);
    s.quests.progress[q.next] = 0;
  }
  const ch = CHAPTER_CHAIN.find((c) => c.first === q.next);
  if (ch) s.flags[ch.unlock] = true;   // 開放下一回的據點
  if (ch) for (const sid of ch.sides) if (!s.quests.done[sid] && !s.quests.active.includes(sid)) { s.quests.active.push(sid); s.quests.progress[sid] = 0; }
  return reward;
}

// ev: {type, target?, count?}。累計型任務 progress += count；狀態型任務每次重新計算。
// 回傳 { state, completed:[questId], rewards:{[questId]:reward} }
export function notify(state, ev) {
  const s = structuredClone(state);
  const completed = [];
  const rewards = {};
  if (ev.type === 'boss') s.flags[ev.flag || 'bossDefeated'] = true;

  for (const id of s.quests.active) {
    const g = QUESTS[id]?.goal;
    if (!g || STATE_BASED.has(g.type) || g.type !== ev.type) continue;
    if (g.target !== undefined && g.target !== ev.target) continue;
    s.quests.progress[id] = (s.quests.progress[id] || 0) + (ev.count ?? 1);
  }

  for (let guard = 0; guard < 50; guard++) {
    let changed = false;
    for (const id of [...s.quests.active]) {
      const q = QUESTS[id];
      if (!q) continue;
      const v = currentValue(s, q);
      s.quests.progress[id] = v;
      if (v >= q.goal.count) {
        rewards[id] = complete(s, id);
        completed.push(id);
        changed = true;
      }
    }
    if (!changed) break;
  }
  return { state: s, completed, rewards };
}

// 手動領取（強制完成）一個進行中的任務
export function claim(state, questId) {
  const s = structuredClone(state);
  if (!s.quests.active.includes(questId) || !QUESTS[questId]) return { state: s, reward: null };
  const reward = complete(s, questId);
  return { state: s, reward };
}
