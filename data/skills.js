// 技能資料。power 為 0 的是輔助技；effect.type: heal（回復最大血量比例）、atkUp/defUp/spdUp（自身階級 +value）、defDown（對手防禦階級 -value）
// 階級上限 ±2，每階 ±25%。
export const SKILLS = {
  vine:         { id: 'vine', name: '藤鞭', element: 'wood', power: 40, acc: 1, desc: '甩出藤蔓抽打對手。' },
  photo:        { id: 'photo', name: '光合回春', element: 'wood', power: 0, acc: 1, effect: { type: 'heal', value: .35, target: 'self' }, desc: '吸收陽光，回復 35% 體力。' },
  leafBlade:    { id: 'leafBlade', name: '竹葉飛刃', element: 'wood', power: 50, acc: .92, desc: '射出鋒利的竹葉。' },
  thornBind:    { id: 'thornBind', name: '青藤纏縛', element: 'wood', power: 62, acc: .92, desc: '花藤纏住對手猛力收緊。' },
  spark:        { id: 'spark', name: '火星彈', element: 'fire', power: 40, acc: 1, desc: '從尾巴彈出一顆小火球。' },
  lavaSpray:    { id: 'lavaSpray', name: '熔岩噴', element: 'fire', power: 52, acc: .9, desc: '從殼縫噴出熾熱岩漿。' },
  azureFlame:   { id: 'azureFlame', name: '青焰踏', element: 'fire', power: 64, acc: .92, desc: '踏著青焰衝撞。' },
  bubble:       { id: 'bubble', name: '水泡彈', element: 'water', power: 40, acc: 1, desc: '吐出一串水泡。' },
  whirl:        { id: 'whirl', name: '漩渦衝', element: 'water', power: 54, acc: .92, desc: '捲起漩渦撞向對手。' },
  blightWave:   { id: 'blightWave', name: '蝕心濁浪', element: 'water', power: 58, acc: .95, desc: '夾帶黑霧的濁浪。' },
  rock:         { id: 'rock', name: '落石', element: 'earth', power: 42, acc: .95, desc: '讓石頭從天而降。' },
  quake:        { id: 'quake', name: '震地衝', element: 'earth', power: 64, acc: .9, desc: '跺地引發小地震。' },
  featherBlade: { id: 'featherBlade', name: '金羽刃', element: 'metal', power: 42, acc: 1, desc: '射出金屬般的羽毛。' },
  slime:        { id: 'slime', name: '濕滑黏液', element: 'water', power: 0, acc: .95, effect: { type: 'defDown', value: 1, target: 'foe' }, desc: '讓對手防禦下降一階。' },
  rally:        { id: 'rally', name: '鼓起幹勁', element: 'fire', power: 0, acc: 1, effect: { type: 'atkUp', value: 1, target: 'self' }, desc: '攻擊提升一階。' },
  harden:       { id: 'harden', name: '岩甲', element: 'earth', power: 0, acc: 1, effect: { type: 'defUp', value: 1, target: 'self' }, desc: '防禦提升一階。' },
  gale:         { id: 'gale', name: '疾風步', element: 'metal', power: 0, acc: 1, effect: { type: 'spdUp', value: 1, target: 'self' }, desc: '速度提升一階。' },
  bellRing:     { id: 'bellRing', name: '定風銅鈴', element: 'metal', power: 48, acc: .95, desc: '銅鈴聲化成音刃。' },
  emberDash:    { id: 'emberDash', name: '燼尾衝', element: 'fire', power: 50, acc: .95, desc: '拖著餘燼高速衝撞。' },
  drumQuake:    { id: 'drumQuake', name: '鼓腹沙浪', element: 'earth', power: 54, acc: .92, desc: '鼓起肚子震出沙浪。' },
  cloudTide:    { id: 'cloudTide', name: '雲潮', element: 'water', power: 66, acc: .92, desc: '掀起雲海般的浪潮。' },
  ironGale:     { id: 'ironGale', name: '鐵羽狂風', element: 'metal', power: 60, acc: .95, desc: '鐵灰色羽毛隨狂風射出。' },
  miasma:       { id: 'miasma', name: '黑霧侵蝕', element: 'water', power: 0, acc: .9, effect: { type: 'defDown', value: 1, target: 'foe' }, desc: '黑霧讓對手防禦下降一階。' },
};

// 第三～十回
import { CAMPAIGN } from './campaign.js';
Object.assign(SKILLS, CAMPAIGN.SKILLS);
