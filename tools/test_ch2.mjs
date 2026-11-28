// 第二回相關測試，由 tools/test.mjs 匯入執行
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MONSTERS } from '../data/monsters.js';
import { REALMS, AREAS } from '../data/world.js';
import { stats, createMonster } from '../js/logic/monster.js';
import { startBattle, resolveTurn } from '../js/logic/battle.js';
import { fusionResult } from '../js/logic/fusion.js';
import { addCultivation } from '../js/logic/realm.js';
import { notify } from '../js/logic/quests.js';
import { explore } from '../js/logic/explore.js';
import { newGame, serialize, deserialize } from '../js/logic/state.js';

export function run({ test, warns, mulberry32, weightedPick, bestPower, simBoss, pct }) {
  const J = (o) => JSON.stringify(o);
  const fx = (n) => readFileSync(new URL('./fixtures/' + n, import.meta.url), 'utf8');
  console.log('== 第二回 ==');
  test('存檔遷移：v1 剛開局 → v2', () => {
    const g = deserialize(fx('v1_early.json'));
    assert.ok(g, '舊存檔要能讀'); assert.equal(g.v, 2); assert.equal(g.explore.cloudpath, 0);
    assert.ok(!g.quests.active.includes('m8'), '還沒通關第一回不應出現 m8'); assert.equal(g.party[0].species, 'emberkit');
  });
  test('存檔遷移：v1 第一回通關 → 自動接上第二回', () => {
    const g = deserialize(fx('v1_ch1_clear.json'));
    assert.ok(['m8', 's5', 's6'].every((q) => g.quests.active.includes(q)));
    assert.equal(g.flags.dock, true); assert.equal(g.hero.realm, 9);
    assert.ok(g.nextUid > Math.max(...[...g.party, ...g.bag].map((m) => m.uid)));
    assert.equal(J(deserialize(serialize(g))), J(g), 'v2 往返一致');
    assert.equal(deserialize(JSON.stringify({ ...g, v: 99 })), null, '未來版本要拒絕');
  });
  test('讀檔：缺欄位拒絕、重複 UID 重新編號', () => {
    const g = JSON.parse(fx('v1_ch1_clear.json'));
    assert.equal(deserialize(JSON.stringify({ ...g, items: undefined })), null);
    assert.equal(deserialize(JSON.stringify({ ...g, quests: undefined })), null);
    const dup = { ...g, bag: [...g.bag, { ...g.party[0] }] };
    const r = deserialize(JSON.stringify(dup)), uids = [...r.party, ...r.bag].map((m) => m.uid);
    assert.equal(new Set(uids).size, uids.length); assert.ok(r.nextUid > Math.max(...uids));
  });
  test('m7 完成後發布 m8 與第二回支線、開放雲渡口', () => {
    const s = newGame('甲'); s.quests.active = ['m7']; s.hero.realm = 9;
    const r = notify(s, { type: 'realm' });
    assert.ok(r.completed.includes('m7')); assert.ok(['m8', 's5', 's6'].every((q) => r.state.quests.active.includes(q))); assert.equal(r.state.flags.dock, true);
  });
  test('境界：築基之後照常升級，遇到突破關卡停住、存檔不含 Infinity', () => {
    let h = { name: 'x', realm: 9, cultivation: 0, stones: 0 };
    h = addCultivation(h, 900).hero; assert.equal(h.realm, 10);
    h = addCultivation(h, 99999).hero; assert.equal(REALMS[h.realm].name, '築基後期', '築基後期有結丹關卡，修為滿了要停住');
    assert.equal(h.cultivation, REALMS[h.realm].xpToNext);
    assert.ok(!serialize({ ...newGame('a'), hero: h }).includes('Infinity'));
  });
  test('第二回首領：旗標各自獨立', () => {
    const s = newGame('a'); s.explore.cloudpath = 100; s.flags.boss2 = true; s.flags.bossDefeated = true;
    const e = explore(s, 'cloudpath', mulberry32(1)).event;
    assert.equal(e.t, 'boss'); assert.equal(e.species, 'blightroc'); assert.equal(e.flag, 'boss2Defeated');
    const r = notify(s, { type: 'boss', flag: 'boss2Defeated' }); assert.equal(r.state.flags.boss2Defeated, true);
    assert.notEqual(explore(r.state, 'cloudpath', mulberry32(1)).event.t, 'boss');
  });
  test('第二回配方', () => {
    assert.equal(fusionResult(createMonster('cloudsheep', 12, 1), createMonster('cloudkoi', 12, 2)).species, 'skywhale');
    assert.equal(fusionResult(createMonster('sandtoad', 12, 1), createMonster('ashmouse', 12, 2)).species, 'sandscorp');
  });
  test('平衡：第二回（隊伍 lv16、築基初期加成 1.36）', () => {
    const rng = mulberry32(77); let wins = 0; const N = 1500;
    for (let i = 0; i < N; i++) {
      const sp = weightedPick(AREAS.cloudpath.table, rng), [lo, hi] = AREAS.cloudpath.levels, lv = lo + Math.floor(rng() * (hi - lo + 1));
      const me = createMonster(['tidalkoi', 'azureqilin', 'jadedeer'][i % 3], 16, 1); me.hp = stats(me, 1.36).hp;
      let st = startBattle({ party: [me], enemy: createMonster(sp, lv, 9), realmBonus: 1.36 }); let n = 0;
      while (!st.over && n++ < 100) st = resolveTurn(st, { type: 'skill', skill: bestPower(st.ally.party[st.ally.active]) }, rng).state;
      if (st.result === 'win') wins++;
    }
    console.log(`       浮雲棧道 lv16 單隻勝率 ${pct(wins / N)}`);
    if (wins / N < .8) warns.push(`浮雲棧道勝率 ${pct(wins / N)} < 80%`);
    [['tidalkoi', 'jadedeer', 'rockrhino'], ['skywhale', 'sandscorp', 'cloudsheep'], ['azureqilin', 'ashmouse', 'emberkit']].forEach((t, i) => {
      const r = simBoss(t, 1500, 300 + i, 1.36, 16, 'cloudpath');
      console.log(`       蝕羽鵬 vs ${t.join('+')} lv16  勝率 ${pct(r.rate)}  平均用丹 ${r.pills.toFixed(2)}`);
      if (i === 0 && (r.rate < .5 || r.rate > .92)) warns.push(`蝕羽鵬（無剋制隊）勝率 ${pct(r.rate)} 不在 50–92%`);
    });
  });
}
