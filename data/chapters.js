// 章節資料：據點 NPC、地圖、劇情觸發、首領資訊。main.js 只讀這份資料，新增一回不必改程式。
// talk：{ story } 單一對話｜{ rotate:[...], gate } 輪流（gate 旗標未開時只講第一句）｜{ heal } 對話後回復｜{ shop:true }
export const HUBS = {
  town: { name: '青嵐鎮', bg: 'bg_town', npcs: [
    { id: 'suyao', name: '蘇瑤', img: 'suyao', x: 230, y: 1130, h: 400, talk: { rotate: ['npc_suyao_1', 'npc_suyao_2', 'npc_suyao_3'], gate: 'cauldron' } },
    { id: 'mayor', name: '秦鎮長', icon: '長', x: 820, y: 640, talk: { story: 'npc_mayor' } },
    { id: 'healer', name: '藥鋪', icon: '藥', x: 540, y: 860, talk: { heal: 'npc_healer' } },
    { id: 'shop', name: '雜貨攤', icon: '商', x: 850, y: 1060, talk: { shop: true } },
  ] },
  dock: { name: '雲渡口', bg: 'bg_dock', npcs: [
    { id: 'boatman', name: '老錨', img: 'boatman', x: 760, y: 1150, h: 440, talk: { rotate: ['npc_boatman_1', 'npc_boatman_2', 'npc_boatman_3'] } },
    { id: 'suyao2', name: '蘇瑤', img: 'suyao', x: 250, y: 1120, h: 380, talk: { story: 'npc_suyao_dock' } },
    { id: 'healer2', name: '藥鋪', icon: '藥', x: 300, y: 700, talk: { heal: 'npc_healer' } },
    { id: 'shop2', name: '雜貨攤', icon: '商', x: 820, y: 700, talk: { shop: true } },
  ] },
};

// 每回：據點、探索區（含進入劇情）、主線起訖、開放條件、首領劇情。
// ending 在 last 主線完成時播放；intro 在上一回結局後、或首次進入本回據點時播放（舊存檔補播）。
export const CHAPTERS = [
  { n: 1, title: '第一回　青嵐初醒', hub: 'town', first: 'm1', last: 'm7', clearFlag: 'demoClear', ending: 'ending', intro: null, hubFirst: null,
    areas: [
      { id: 'forest', enter: 'forest_enter', seen: 'forestSeen' },
      { id: 'valley', enter: 'valley_enter', seen: 'valleySeen', unlock: 'valley', lockText: '練氣四層後開放' } ],
    boss: { area: 'valley', name: '蝕心蛟', img: 'blightjiao', scenes: ['boss_before', 'boss_after'], unlockToast: '【叮！】寒潭封印鬆動，首領出現了！',
      before: 'boss_before', after: 'boss_after', afterToast: '【叮！】任務「一念築基」已發布：打開「修煉」服下築基丹！', label: '挑戰寒潭之主', appear: '寒潭翻湧' } },
  { n: 2, title: '第二回　浮陸渡口', hub: 'dock', unlock: 'dock', lockText: '突破築基後開放', travel: '搭雲舟前往雲渡口',
    first: 'm8', last: 'm13', clearFlag: 'ch2Clear', ending: 'ch2_ending', intro: 'ch2_intro', introSeen: 'ch2IntroSeen', hubFirst: 'dock_first', hubSeen: 'dockSeen',
    areas: [{ id: 'cloudpath', enter: 'cloudpath_enter', seen: 'cloudSeen' }],
    boss: { area: 'cloudpath', name: '蝕羽鵬', img: 'blightroc', scenes: ['boss2_unlock', 'boss2_before', 'boss2_after'], unlockStory: 'boss2_unlock',
      before: 'boss2_before', after: 'boss2_after', label: '迎戰蝕羽鵬', appear: '狂風驟起' } },
];
export const FINAL_CHAPTER = 10;   // 全篇回數；尚未製作的回數在地圖上顯示「製作中」

// ── 第三～十回 ──
import { CAMPAIGN } from './campaign.js';
Object.assign(HUBS, CAMPAIGN.HUBS);
CHAPTERS.push(...CAMPAIGN.CHAPTERS);
export const SPEAKERS = CAMPAIGN.SPEAKERS;   // 各回 NPC 在對話框的名字與立繪
