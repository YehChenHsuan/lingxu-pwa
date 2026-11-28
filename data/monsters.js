// 妖靈圖鑑資料（lead 維護）。能力值 = base + growth × (level - 1)，再乘宿主境界加成。
export const ELEMENTS = ['metal', 'wood', 'earth', 'water', 'fire'];
export const ELEMENT_NAME = { metal: '金', wood: '木', earth: '土', water: '水', fire: '火' };
export const ELEMENT_COLOR = { metal: '#f7c948', wood: '#4fc38a', earth: '#c98a4b', water: '#59b8f0', fire: '#f2665e' };
// 五行相剋環：key 剋 value（×1.5）；反過來被剋（×0.67）
export const BEATS = { metal: 'wood', wood: 'earth', earth: 'water', water: 'fire', fire: 'metal' };

const G = { hp: 5, atk: 2.2, def: 2, spd: 1.8 };            // 一般成長
const GF = { hp: 6.2, atk: 2.8, def: 2.5, spd: 2.2 };       // 配方限定成長

export const MONSTERS = {
  moss:       { id: 'moss', name: '苔丸', element: 'wood', base: { hp: 46, atk: 11, def: 11, spd: 8 }, growth: G, skills: ['vine', 'photo'], catchRate: .55, xpYield: 20, desc: '圓滾滾的苔蘚團，曬太陽就會自己回血。', img: 'moss' },
  emberkit:   { id: 'emberkit', name: '焰尾狸', element: 'fire', base: { hp: 40, atk: 12, def: 8, spd: 11 }, growth: G, skills: ['spark', 'rally'], catchRate: .55, xpYield: 20, desc: '尾巴尖端燃著小火苗，興奮時火會變大。', img: 'emberkit' },
  dewfrog:    { id: 'dewfrog', name: '露珠蛙', element: 'water', base: { hp: 44, atk: 11, def: 10, spd: 10 }, growth: G, skills: ['bubble', 'slime'], catchRate: .55, xpYield: 20, desc: '背上頂著一顆不會破的露珠，是牠的寶貝。', img: 'dewfrog' },
  pebble:     { id: 'pebble', name: '石墩墩', element: 'earth', base: { hp: 52, atk: 9, def: 14, spd: 5 }, growth: G, skills: ['rock', 'harden'], catchRate: .5, xpYield: 22, desc: '睡著時常被誤認成路邊的石頭。', img: 'pebble' },
  bellfinch:  { id: 'bellfinch', name: '金鈴雀', element: 'metal', base: { hp: 36, atk: 11, def: 8, spd: 13 }, growth: G, skills: ['featherBlade', 'gale'], catchRate: .5, xpYield: 22, desc: '羽毛像薄金片，飛過時會發出鈴聲。', img: 'bellfinch' },
  bamboo:     { id: 'bamboo', name: '竹影鼬', element: 'wood', base: { hp: 40, atk: 12, def: 9, spd: 12 }, growth: G, skills: ['leafBlade', 'gale'], catchRate: .45, xpYield: 24, desc: '在竹林裡來去如影，最愛偷吃筍子。', img: 'bamboo' },
  magmashell: { id: 'magmashell', name: '熔岩龜', element: 'fire', base: { hp: 54, atk: 11, def: 15, spd: 5 }, growth: G, skills: ['lavaSpray', 'harden'], catchRate: .4, xpYield: 28, desc: '龜殼縫隙流著暖暖的岩漿，冬天很受歡迎。', img: 'magmashell' },
  cloudkoi:   { id: 'cloudkoi', name: '雲紋鯉', element: 'water', base: { hp: 44, atk: 12, def: 10, spd: 11 }, growth: G, skills: ['whirl', 'rally'], catchRate: .4, xpYield: 28, desc: '鱗片上有雲紋，能在霧氣裡游泳。', img: 'cloudkoi' },
  // ── 第二回 浮陸渡口 新妖靈 ──
  cloudsheep: { id: 'cloudsheep', name: '雲絨羊', element: 'metal', base: { hp: 50, atk: 11, def: 13, spd: 9 }, growth: G, skills: ['bellRing', 'harden'], catchRate: .42, xpYield: 30, desc: '羊毛像一朵雲，脖子上的銅鈴能定住亂流。', img: 'cloudsheep' },
  ashmouse:   { id: 'ashmouse', name: '燼尾鼠', element: 'fire', base: { hp: 38, atk: 14, def: 8, spd: 15 }, growth: G, skills: ['emberDash', 'gale'], catchRate: .42, xpYield: 30, desc: '尾巴拖著餘燼，最怕下雨，一看到水就躲。', img: 'ashmouse' },
  vinegecko:  { id: 'vinegecko', name: '藤壁虎', element: 'wood', base: { hp: 44, atk: 13, def: 10, spd: 13 }, growth: G, skills: ['leafBlade', 'photo'], catchRate: .42, xpYield: 30, desc: '黏在雲舟的纜繩上打盹，身上長著小藤蔓。', img: 'vinegecko' },
  sandtoad:   { id: 'sandtoad', name: '砂鼓蟾', element: 'earth', base: { hp: 56, atk: 12, def: 14, spd: 6 }, growth: G, skills: ['drumQuake', 'harden'], catchRate: .4, xpYield: 32, desc: '肚子一鼓就震出沙浪，是渡口的報時鐘。', img: 'sandtoad' },
  // ── 煉妖鼎配方限定 ──
  jadedeer:   { id: 'jadedeer', name: '靈木鹿', element: 'wood', base: { hp: 58, atk: 14, def: 13, spd: 12 }, growth: GF, skills: ['thornBind', 'photo'], catchRate: 0, xpYield: 40, fusionOnly: true, desc: '鹿角開著不謝的花，所到之處草木復甦。', img: 'jadedeer' },
  azureqilin: { id: 'azureqilin', name: '青焰麒', element: 'fire', base: { hp: 54, atk: 17, def: 11, spd: 15 }, growth: GF, skills: ['azureFlame', 'featherBlade'], catchRate: 0, xpYield: 40, fusionOnly: true, desc: '腳踏青色火焰的小麒麟，跑起來像一道光。', img: 'azureqilin' },
  rockrhino:  { id: 'rockrhino', name: '磐岩犀', element: 'earth', base: { hp: 66, atk: 15, def: 18, spd: 7 }, growth: GF, skills: ['quake', 'harden'], catchRate: 0, xpYield: 40, fusionOnly: true, desc: '一步一個坑，衝撞時連山壁都會震動。', img: 'rockrhino' },
  tidalkoi:   { id: 'tidalkoi', name: '滄瀾鯉龍', element: 'water', base: { hp: 60, atk: 16, def: 13, spd: 13 }, growth: GF, skills: ['whirl', 'slime'], catchRate: 0, xpYield: 40, fusionOnly: true, desc: '鯉魚躍過靈脈瀑布後化成的小龍。', img: 'tidalkoi' },
  skywhale:   { id: 'skywhale', name: '浮空雲鯨', element: 'water', base: { hp: 72, atk: 16, def: 15, spd: 11 }, growth: GF, skills: ['cloudTide', 'photo'], catchRate: 0, xpYield: 48, fusionOnly: true, desc: '背著一整片雲海遨遊的小鯨，雲舟都靠牠引路。', img: 'skywhale' },
  sandscorp:  { id: 'sandscorp', name: '赤砂蠍', element: 'earth', base: { hp: 64, atk: 18, def: 16, spd: 12 }, growth: GF, skills: ['drumQuake', 'emberDash'], catchRate: 0, xpYield: 48, fusionOnly: true, desc: '甲殼裡封著火星，尾刺一揮捲起赤色沙暴。', img: 'sandscorp' },
  // ── 首領 ──
  blightroc:  { id: 'blightroc', name: '蝕羽鵬', element: 'metal', base: { hp: 226, atk: 18.3, def: 16, spd: 13 }, growth: { hp: 15, atk: 3.4, def: 2.4, spd: 1.8 }, skills: ['ironGale', 'miasma'], catchRate: 0, xpYield: 160, boss: true, desc: '守護浮陸航道的大鵬，羽毛被黑霧染成鐵灰色。', img: 'blightroc' },
  blightjiao: { id: 'blightjiao', name: '蝕心蛟', element: 'water', base: { hp: 134, atk: 16.5, def: 14, spd: 10 }, growth: { hp: 9, atk: 2.4, def: 2.2, spd: 1.6 }, skills: ['blightWave', 'miasma'], catchRate: 0, xpYield: 120, boss: true, desc: '被蝕心黑霧侵染的寒潭守護靈，眼中只剩痛苦。', img: 'blightjiao' },
};
import { CAMPAIGN } from './campaign.js';
Object.assign(MONSTERS, CAMPAIGN.MONSTERS);   // 第三～十回
export const STARTERS = ['moss', 'emberkit', 'dewfrog'];
