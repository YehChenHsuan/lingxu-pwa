// 由 tools/gen_campaign.mjs 依 data/campaign_plan.json 自動產生，請勿手改；要調整請改產生器後重跑。
export const CAMPAIGN = {
 "MONSTERS": {
  "mirrorcrab": {
   "id": "mirrorcrab",
   "name": "鏡殼蟹",
   "element": "earth",
   "base": {
    "hp": 54,
    "atk": 11,
    "def": 15,
    "spd": 7
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "mudMirror",
    "harden"
   ],
   "catchRate": 0.42,
   "xpYield": 36,
   "desc": "背殼像一面小銅鏡的螃蟹，會把歪掉的倒影扶正。",
   "img": "mirrorcrab",
   "chapter": 3
  },
  "lotusbun": {
   "id": "lotusbun",
   "name": "蓮燈兔",
   "element": "wood",
   "base": {
    "hp": 48,
    "atk": 12,
    "def": 11,
    "spd": 11
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "lotusBloom",
    "photo"
   ],
   "catchRate": 0.42,
   "xpYield": 36,
   "desc": "頭頂一朵小蓮花，夜裡花瓣會發出柔柔的光。",
   "img": "lotusbun",
   "chapter": 3
  },
  "silvermoth": {
   "id": "silvermoth",
   "name": "銀鱗蛾",
   "element": "metal",
   "base": {
    "hp": 44,
    "atk": 12,
    "def": 11,
    "spd": 14
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "scaleFlash",
    "gale"
   ],
   "catchRate": 0.42,
   "xpYield": 36,
   "desc": "翅膀的銀粉會反光，常讓路過的魚誤以為是月亮。",
   "img": "silvermoth",
   "chapter": 3
  },
  "glowfly": {
   "id": "glowfly",
   "name": "燈螢蟲",
   "element": "fire",
   "base": {
    "hp": 42,
    "atk": 15,
    "def": 9,
    "spd": 13
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "glowPulse",
    "rally"
   ],
   "catchRate": 0.42,
   "xpYield": 36,
   "desc": "屁股上掛著一盞小燈，是迷路妖靈的最佳嚮導。",
   "img": "glowfly",
   "chapter": 3
  },
  "lilydew": {
   "id": "lilydew",
   "name": "蓮露仙",
   "element": "wood",
   "base": {
    "hp": 64,
    "atk": 17,
    "def": 15,
    "spd": 13
   },
   "growth": {
    "hp": 6.2,
    "atk": 2.8,
    "def": 2.5,
    "spd": 2.2
   },
   "skills": [
    "dewBloom",
    "photo"
   ],
   "catchRate": 0,
   "xpYield": 56,
   "fusionOnly": true,
   "desc": "荷葉為傘、露珠為燈，所到之處湖水都變得清亮。",
   "img": "lilydew",
   "chapter": 3
  },
  "prismcrab": {
   "id": "prismcrab",
   "name": "稜光蟹",
   "element": "metal",
   "base": {
    "hp": 64,
    "atk": 17,
    "def": 15,
    "spd": 13
   },
   "growth": {
    "hp": 6.2,
    "atk": 2.8,
    "def": 2.5,
    "spd": 2.2
   },
   "skills": [
    "prismBeam",
    "gale"
   ],
   "catchRate": 0,
   "xpYield": 56,
   "fusionOnly": true,
   "desc": "殼上鑲著七色稜鏡，能把陽光折成一道彩虹光束。",
   "img": "prismcrab",
   "chapter": 3
  },
  "blightmirror": {
   "id": "blightmirror",
   "name": "蝕鏡龜",
   "element": "water",
   "base": {
    "hp": 218,
    "atk": 17.3,
    "def": 16,
    "spd": 13
   },
   "growth": {
    "hp": 15.6,
    "atk": 3.47,
    "def": 2.5,
    "spd": 1.9
   },
   "skills": [
    "mistMirror",
    "miasma"
   ],
   "catchRate": 0,
   "xpYield": 190,
   "boss": true,
   "desc": "鏡湖守護靈，被黑霧侵染後把倒影越撐越大，淨化後恢復平靜。",
   "img": "blightmirror",
   "chapter": 3
  },
  "mistotter": {
   "id": "mistotter",
   "name": "霧絨獺",
   "element": "water",
   "base": {
    "hp": 52,
    "atk": 12,
    "def": 11,
    "spd": 10
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "fogSplash",
    "slime"
   ],
   "catchRate": 0.42,
   "xpYield": 38,
   "desc": "毛皮蓬鬆得像一團霧，玩水時會把整條街弄得濕答答。",
   "img": "mistotter",
   "chapter": 4
  },
  "tilebeetle": {
   "id": "tilebeetle",
   "name": "瓦甲蟲",
   "element": "earth",
   "base": {
    "hp": 54,
    "atk": 11,
    "def": 15,
    "spd": 7
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "tileCrash",
    "harden"
   ],
   "catchRate": 0.42,
   "xpYield": 38,
   "desc": "背著一片屋瓦走路，下雨天最愛躲在瓦下睡覺。",
   "img": "tilebeetle",
   "chapter": 4
  },
  "coincat": {
   "id": "coincat",
   "name": "銅錢貓",
   "element": "metal",
   "base": {
    "hp": 44,
    "atk": 12,
    "def": 11,
    "spd": 14
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "coinToss",
    "gale"
   ],
   "catchRate": 0.42,
   "xpYield": 38,
   "desc": "尾巴像一串銅錢，走路叮噹響，據說會招財。",
   "img": "coincat",
   "chapter": 4
  },
  "teasprout": {
   "id": "teasprout",
   "name": "茶芽團",
   "element": "wood",
   "base": {
    "hp": 48,
    "atk": 12,
    "def": 11,
    "spd": 11
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "steamTea",
    "photo"
   ],
   "catchRate": 0.42,
   "xpYield": 38,
   "desc": "頭上長著嫩茶芽，身上總是飄著暖暖的茶香。",
   "img": "teasprout",
   "chapter": 4
  },
  "goldpixiu": {
   "id": "goldpixiu",
   "name": "金焰貔貅",
   "element": "metal",
   "base": {
    "hp": 64,
    "atk": 17,
    "def": 15,
    "spd": 13
   },
   "growth": {
    "hp": 6.2,
    "atk": 2.8,
    "def": 2.5,
    "spd": 2.2
   },
   "skills": [
    "fortuneFlame",
    "gale"
   ],
   "catchRate": 0,
   "xpYield": 58,
   "fusionOnly": true,
   "desc": "口吐金色火焰的吉祥獸，市集老闆都想請牠鎮店。",
   "img": "goldpixiu",
   "chapter": 4
  },
  "teaturtle": {
   "id": "teaturtle",
   "name": "茶盞龜",
   "element": "earth",
   "base": {
    "hp": 64,
    "atk": 17,
    "def": 15,
    "spd": 13
   },
   "growth": {
    "hp": 6.2,
    "atk": 2.8,
    "def": 2.5,
    "spd": 2.2
   },
   "skills": [
    "porcelainGuard",
    "harden"
   ],
   "catchRate": 0,
   "xpYield": 58,
   "fusionOnly": true,
   "desc": "殼是一只青瓷茶盞，裡面永遠有一杯剛好的熱茶。",
   "img": "teaturtle",
   "chapter": 4
  },
  "blightlantern": {
   "id": "blightlantern",
   "name": "蝕燈獅",
   "element": "fire",
   "base": {
    "hp": 254,
    "atk": 18.3,
    "def": 16,
    "spd": 13
   },
   "growth": {
    "hp": 17.3,
    "atk": 3.65,
    "def": 2.5,
    "spd": 1.9
   },
   "skills": [
    "scorchMane",
    "miasma"
   ],
   "catchRate": 0,
   "xpYield": 200,
   "boss": true,
   "desc": "雲市燈火的獅形守護靈，被黑霧染黑而亂噴火，淨化後恢復。",
   "img": "blightlantern",
   "chapter": 4
  },
  "quillbee": {
   "id": "quillbee",
   "name": "筆鋒蜂",
   "element": "metal",
   "base": {
    "hp": 44,
    "atk": 12,
    "def": 11,
    "spd": 14
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "nibJab",
    "gale"
   ],
   "catchRate": 0.42,
   "xpYield": 40,
   "desc": "尾針像一支金筆，飛過的地方會留下閃亮的墨線。",
   "img": "quillbee",
   "chapter": 5
  },
  "wickmoth": {
   "id": "wickmoth",
   "name": "燈芯蛾",
   "element": "fire",
   "base": {
    "hp": 42,
    "atk": 15,
    "def": 9,
    "spd": 13
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "wickBurn",
    "rally"
   ],
   "catchRate": 0.42,
   "xpYield": 40,
   "desc": "翅膀像燭火般搖曳，總愛繞著讀書人的燈打轉。",
   "img": "wickmoth",
   "chapter": 5
  },
  "inkjelly": {
   "id": "inkjelly",
   "name": "墨水母",
   "element": "water",
   "base": {
    "hp": 52,
    "atk": 12,
    "def": 11,
    "spd": 10
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "inkSplash",
    "slime"
   ],
   "catchRate": 0.42,
   "xpYield": 40,
   "desc": "身體裡裝著半透明的墨汁，一緊張就會潑出黑點。",
   "img": "inkjelly",
   "chapter": 5
  },
  "inkstoad": {
   "id": "inkstoad",
   "name": "硯台蟾",
   "element": "earth",
   "base": {
    "hp": 54,
    "atk": 11,
    "def": 15,
    "spd": 7
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "stoneSeal",
    "harden"
   ],
   "catchRate": 0.42,
   "xpYield": 40,
   "desc": "背像一方石硯，常蹲在書桌邊幫忙壓住書頁。",
   "img": "inkstoad",
   "chapter": 5
  },
  "scrollfox": {
   "id": "scrollfox",
   "name": "墨卷狐",
   "element": "water",
   "base": {
    "hp": 64,
    "atk": 17,
    "def": 15,
    "spd": 13
   },
   "growth": {
    "hp": 6.2,
    "atk": 2.8,
    "def": 2.5,
    "spd": 2.2
   },
   "skills": [
    "scrollSpin",
    "slime"
   ],
   "catchRate": 0,
   "xpYield": 60,
   "fusionOnly": true,
   "desc": "尾巴是一卷會自己展開的書軸，上面寫滿水墨山河。",
   "img": "scrollfox",
   "chapter": 5
  },
  "lampquill": {
   "id": "lampquill",
   "name": "燈筆靈",
   "element": "fire",
   "base": {
    "hp": 64,
    "atk": 17,
    "def": 15,
    "spd": 13
   },
   "growth": {
    "hp": 6.2,
    "atk": 2.8,
    "def": 2.5,
    "spd": 2.2
   },
   "skills": [
    "lightWrite",
    "rally"
   ],
   "catchRate": 0,
   "xpYield": 60,
   "fusionOnly": true,
   "desc": "筆尖是一簇小火苗，寫下的字會發光三天三夜。",
   "img": "lampquill",
   "chapter": 5
  },
  "blightscroll": {
   "id": "blightscroll",
   "name": "蝕卷藤",
   "element": "wood",
   "base": {
    "hp": 302,
    "atk": 19.5,
    "def": 16,
    "spd": 13
   },
   "growth": {
    "hp": 19.7,
    "atk": 3.9,
    "def": 2.5,
    "spd": 1.9
   },
   "skills": [
    "vineLibrary",
    "miasma"
   ],
   "catchRate": 0,
   "xpYield": 210,
   "boss": true,
   "desc": "洞底的守書靈，被黑霧染後纏住所有書頁，淨化後恢復溫柔。",
   "img": "blightscroll",
   "chapter": 5
  },
  "warmpiper": {
   "id": "warmpiper",
   "name": "暖笛雀",
   "element": "fire",
   "base": {
    "hp": 42,
    "atk": 15,
    "def": 9,
    "spd": 13
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "warmTune",
    "rally"
   ],
   "catchRate": 0.42,
   "xpYield": 42,
   "desc": "胸前一圈暖橘羽毛，鳴叫聲像在吹一支溫暖的笛子。",
   "img": "warmpiper",
   "chapter": 6
  },
  "reedkit": {
   "id": "reedkit",
   "name": "蘆笛鼠",
   "element": "wood",
   "base": {
    "hp": 48,
    "atk": 12,
    "def": 11,
    "spd": 11
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "reedWhistle",
    "photo"
   ],
   "catchRate": 0.42,
   "xpYield": 42,
   "desc": "尾巴是一根蘆葦，吹過風就會發出清脆的哨音。",
   "img": "reedkit",
   "chapter": 6
  },
  "echogoat": {
   "id": "echogoat",
   "name": "回聲羊",
   "element": "earth",
   "base": {
    "hp": 54,
    "atk": 11,
    "def": 15,
    "spd": 7
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "echoStomp",
    "harden"
   ],
   "catchRate": 0.42,
   "xpYield": 42,
   "desc": "每一步都在山壁上留下回音，叫一聲能響三遍。",
   "img": "echogoat",
   "chapter": 6
  },
  "dewspider": {
   "id": "dewspider",
   "name": "弦露蛛",
   "element": "water",
   "base": {
    "hp": 52,
    "atk": 12,
    "def": 11,
    "spd": 10
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "stringSplash",
    "slime"
   ],
   "catchRate": 0.42,
   "xpYield": 42,
   "desc": "蛛絲上掛滿露珠，風一吹就像一把小豎琴。",
   "img": "dewspider",
   "chapter": 6
  },
  "shengdeer": {
   "id": "shengdeer",
   "name": "笙音鹿",
   "element": "wood",
   "base": {
    "hp": 64,
    "atk": 17,
    "def": 15,
    "spd": 13
   },
   "growth": {
    "hp": 6.2,
    "atk": 2.8,
    "def": 2.5,
    "spd": 2.2
   },
   "skills": [
    "shengChord",
    "photo"
   ],
   "catchRate": 0,
   "xpYield": 62,
   "fusionOnly": true,
   "desc": "鹿角是一排青竹笙管，風吹過時奏出清脆的樂章。",
   "img": "shengdeer",
   "chapter": 6
  },
  "harpgoat": {
   "id": "harpgoat",
   "name": "弦角羊",
   "element": "earth",
   "base": {
    "hp": 64,
    "atk": 17,
    "def": 15,
    "spd": 13
   },
   "growth": {
    "hp": 6.2,
    "atk": 2.8,
    "def": 2.5,
    "spd": 2.2
   },
   "skills": [
    "valleySong",
    "harden"
   ],
   "catchRate": 0,
   "xpYield": 62,
   "fusionOnly": true,
   "desc": "羊角繃著金色琴弦，彈一下山谷的石頭都會跟著唱。",
   "img": "harpgoat",
   "chapter": 6
  },
  "blighthawk": {
   "id": "blighthawk",
   "name": "蝕笛鷹",
   "element": "metal",
   "base": {
    "hp": 331,
    "atk": 20,
    "def": 16,
    "spd": 13
   },
   "growth": {
    "hp": 20.7,
    "atk": 3.99,
    "def": 2.5,
    "spd": 1.9
   },
   "skills": [
    "windRequiem",
    "miasma"
   ],
   "catchRate": 0,
   "xpYield": 220,
   "boss": true,
   "desc": "山口的樂靈，被黑霧困住只會吹同一段旋律，淨化後恢復。",
   "img": "blighthawk",
   "chapter": 6
  },
  "maskshroom": {
   "id": "maskshroom",
   "name": "面具菇",
   "element": "wood",
   "base": {
    "hp": 48,
    "atk": 12,
    "def": 11,
    "spd": 11
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "sporeFog",
    "photo"
   ],
   "catchRate": 0.42,
   "xpYield": 44,
   "desc": "頭上頂著一張笑臉面具，其實是自己長出來的菌傘。",
   "img": "maskshroom",
   "chapter": 7
  },
  "lampcub": {
   "id": "lampcub",
   "name": "燈籠崽",
   "element": "fire",
   "base": {
    "hp": 42,
    "atk": 15,
    "def": 9,
    "spd": 13
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "lampGlare",
    "rally"
   ],
   "catchRate": 0.42,
   "xpYield": 44,
   "desc": "整個身體像一盞圓燈籠，開心時會亮得像小太陽。",
   "img": "lampcub",
   "chapter": 7
  },
  "lockmouse": {
   "id": "lockmouse",
   "name": "鎖匣鼠",
   "element": "metal",
   "base": {
    "hp": 44,
    "atk": 12,
    "def": 11,
    "spd": 14
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "latchSnap",
    "gale"
   ],
   "catchRate": 0.42,
   "xpYield": 44,
   "desc": "抱著一只小鎖匣，只要有人靠近就會咔噠咔噠地響。",
   "img": "lockmouse",
   "chapter": 7
  },
  "canaleel": {
   "id": "canaleel",
   "name": "暗渠鰍",
   "element": "water",
   "base": {
    "hp": 52,
    "atk": 12,
    "def": 11,
    "spd": 10
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "canalFlush",
    "slime"
   ],
   "catchRate": 0.42,
   "xpYield": 44,
   "desc": "躲在暗渠裡滑來滑去，專門撿路人掉的小東西。",
   "img": "canaleel",
   "chapter": 7
  },
  "masktoad": {
   "id": "masktoad",
   "name": "假面蟾",
   "element": "earth",
   "base": {
    "hp": 64,
    "atk": 17,
    "def": 15,
    "spd": 13
   },
   "growth": {
    "hp": 6.2,
    "atk": 2.8,
    "def": 2.5,
    "spd": 2.2
   },
   "skills": [
    "masqueRush",
    "harden"
   ],
   "catchRate": 0,
   "xpYield": 64,
   "fusionOnly": true,
   "desc": "戴著一圈彩色面具，每一張臉都說自己才是真身。",
   "img": "masktoad",
   "chapter": 7
  },
  "moltenlock": {
   "id": "moltenlock",
   "name": "熔鎖獸",
   "element": "fire",
   "base": {
    "hp": 64,
    "atk": 17,
    "def": 15,
    "spd": 13
   },
   "growth": {
    "hp": 6.2,
    "atk": 2.8,
    "def": 2.5,
    "spd": 2.2
   },
   "skills": [
    "meltLatch",
    "rally"
   ],
   "catchRate": 0,
   "xpYield": 64,
   "fusionOnly": true,
   "desc": "全身是紅熱的鎖鏈，再結實的門也擋不住牠。",
   "img": "moltenlock",
   "chapter": 7
  },
  "blightmastiff": {
   "id": "blightmastiff",
   "name": "蝕岩獒",
   "element": "earth",
   "base": {
    "hp": 349,
    "atk": 20.1,
    "def": 16,
    "spd": 13
   },
   "growth": {
    "hp": 20.9,
    "atk": 4.02,
    "def": 2.5,
    "spd": 1.9
   },
   "skills": [
    "boulderMaul",
    "miasma"
   ],
   "catchRate": 0,
   "xpYield": 230,
   "boss": true,
   "desc": "看守黑市霧罈的岩甲獒犬，被黑霧逼得狂暴，淨化後恢復忠厚。",
   "img": "blightmastiff",
   "chapter": 7
  },
  "bronzegecko": {
   "id": "bronzegecko",
   "name": "古銅蜥",
   "element": "metal",
   "base": {
    "hp": 44,
    "atk": 12,
    "def": 11,
    "spd": 14
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "bronzeLash",
    "gale"
   ],
   "catchRate": 0.42,
   "xpYield": 46,
   "desc": "皮膚像舊銅器，趴在壁畫上就像一幅活的浮雕。",
   "img": "bronzegecko",
   "chapter": 8
  },
  "flintbird": {
   "id": "flintbird",
   "name": "燧石雀",
   "element": "fire",
   "base": {
    "hp": 42,
    "atk": 15,
    "def": 9,
    "spd": 13
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "flintSpark",
    "rally"
   ],
   "catchRate": 0.42,
   "xpYield": 46,
   "desc": "啄兩下石頭就能打出火花，是遺跡裡的點火小能手。",
   "img": "flintbird",
   "chapter": 8
  },
  "springsprite": {
   "id": "springsprite",
   "name": "泉眼精",
   "element": "water",
   "base": {
    "hp": 52,
    "atk": 12,
    "def": 11,
    "spd": 10
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "springBurst",
    "slime"
   ],
   "catchRate": 0.42,
   "xpYield": 46,
   "desc": "住在裂縫湧出的小泉裡，頭上頂著一滴永不乾的水。",
   "img": "springsprite",
   "chapter": 8
  },
  "pillarchip": {
   "id": "pillarchip",
   "name": "柱屑獸",
   "element": "earth",
   "base": {
    "hp": 54,
    "atk": 11,
    "def": 15,
    "spd": 7
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "chipFall",
    "harden"
   ],
   "catchRate": 0.42,
   "xpYield": 46,
   "desc": "由天柱碎屑變成的小獸，身上還留著古老的花紋。",
   "img": "pillarchip",
   "chapter": 8
  },
  "ancientdrake": {
   "id": "ancientdrake",
   "name": "古柱龍",
   "element": "metal",
   "base": {
    "hp": 64,
    "atk": 17,
    "def": 15,
    "spd": 13
   },
   "growth": {
    "hp": 6.2,
    "atk": 2.8,
    "def": 2.5,
    "spd": 2.2
   },
   "skills": [
    "pillarCoil",
    "gale"
   ],
   "catchRate": 0,
   "xpYield": 66,
   "fusionOnly": true,
   "desc": "盤著天柱殘片長大的小龍，鱗片刻著古老的符文。",
   "img": "ancientdrake",
   "chapter": 8
  },
  "mistphoenix": {
   "id": "mistphoenix",
   "name": "霧焰鳳",
   "element": "water",
   "base": {
    "hp": 64,
    "atk": 17,
    "def": 15,
    "spd": 13
   },
   "growth": {
    "hp": 6.2,
    "atk": 2.8,
    "def": 2.5,
    "spd": 2.2
   },
   "skills": [
    "steamWing",
    "slime"
   ],
   "catchRate": 0,
   "xpYield": 66,
   "fusionOnly": true,
   "desc": "翅膀一拍就蒸出霧氣，霧中隱約燃著一點小火。",
   "img": "mistphoenix",
   "chapter": 8
  },
  "blightroot": {
   "id": "blightroot",
   "name": "蝕根衛",
   "element": "wood",
   "base": {
    "hp": 375,
    "atk": 20.4,
    "def": 16,
    "spd": 13
   },
   "growth": {
    "hp": 21.6,
    "atk": 4.08,
    "def": 2.5,
    "spd": 1.9
   },
   "skills": [
    "rootSweep",
    "miasma"
   ],
   "catchRate": 0,
   "xpYield": 240,
   "boss": true,
   "desc": "守護天柱斷口的根鬚巨像，被黑霧染成亂根，淨化後恢復沉穩。",
   "img": "blightroot",
   "chapter": 8
  },
  "sandhare": {
   "id": "sandhare",
   "name": "星砂兔",
   "element": "earth",
   "base": {
    "hp": 54,
    "atk": 11,
    "def": 15,
    "spd": 7
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "stardustPat",
    "harden"
   ],
   "catchRate": 0.42,
   "xpYield": 48,
   "desc": "身上沾滿星砂，跳過的地方會留下一串閃亮的腳印。",
   "img": "sandhare",
   "chapter": 9
  },
  "starcat": {
   "id": "starcat",
   "name": "星火貓",
   "element": "fire",
   "base": {
    "hp": 42,
    "atk": 15,
    "def": 9,
    "spd": 13
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "meteorPounce",
    "rally"
   ],
   "catchRate": 0.42,
   "xpYield": 48,
   "desc": "尾巴尖是一顆小流星，生氣時會拖出一道火光。",
   "img": "starcat",
   "chapter": 9
  },
  "dialowl": {
   "id": "dialowl",
   "name": "星盤梟",
   "element": "metal",
   "base": {
    "hp": 44,
    "atk": 12,
    "def": 11,
    "spd": 14
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "dialSpin",
    "gale"
   ],
   "catchRate": 0.42,
   "xpYield": 48,
   "desc": "胸前是一面小小的星盤，轉動時能指出北方。",
   "img": "dialowl",
   "chapter": 9
  },
  "moonbud": {
   "id": "moonbud",
   "name": "月芽蝶",
   "element": "wood",
   "base": {
    "hp": 48,
    "atk": 12,
    "def": 11,
    "spd": 11
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "moonGlow",
    "photo"
   ],
   "catchRate": 0.42,
   "xpYield": 48,
   "desc": "翅膀像兩片月牙形的嫩葉，夜裡會發出柔和的綠光。",
   "img": "moonbud",
   "chapter": 9
  },
  "dunecloud": {
   "id": "dunecloud",
   "name": "沙雲獸",
   "element": "earth",
   "base": {
    "hp": 64,
    "atk": 17,
    "def": 15,
    "spd": 13
   },
   "growth": {
    "hp": 6.2,
    "atk": 2.8,
    "def": 2.5,
    "spd": 2.2
   },
   "skills": [
    "duneDrift",
    "harden"
   ],
   "catchRate": 0,
   "xpYield": 68,
   "fusionOnly": true,
   "desc": "背上扛著一座流動的小沙丘，雲絮飄在沙丘頂。",
   "img": "dunecloud",
   "chapter": 9
  },
  "astralpanther": {
   "id": "astralpanther",
   "name": "星軌豹",
   "element": "fire",
   "base": {
    "hp": 64,
    "atk": 17,
    "def": 15,
    "spd": 13
   },
   "growth": {
    "hp": 6.2,
    "atk": 2.8,
    "def": 2.5,
    "spd": 2.2
   },
   "skills": [
    "astralDash",
    "rally"
   ],
   "catchRate": 0,
   "xpYield": 68,
   "fusionOnly": true,
   "desc": "身上的火焰花紋像一圈星軌，奔跑時整夜空都跟著亮。",
   "img": "astralpanther",
   "chapter": 9
  },
  "shadetide": {
   "id": "shadetide",
   "name": "影潮鯨",
   "element": "water",
   "base": {
    "hp": 410,
    "atk": 20.9,
    "def": 16,
    "spd": 13
   },
   "growth": {
    "hp": 22.8,
    "atk": 4.19,
    "def": 2.5,
    "spd": 1.9
   },
   "skills": [
    "nightTide",
    "miasma"
   ],
   "catchRate": 0,
   "xpYield": 250,
   "boss": true,
   "desc": "黑衣人的妖靈，能把夜色化成潮水的黑鯨，淨化後露出藍色。",
   "img": "shadetide",
   "chapter": 9
  },
  "skyjelly": {
   "id": "skyjelly",
   "name": "雲階水母",
   "element": "water",
   "base": {
    "hp": 52,
    "atk": 12,
    "def": 11,
    "spd": 10
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "skyDrip",
    "slime"
   ],
   "catchRate": 0.42,
   "xpYield": 50,
   "desc": "輕飄飄地在雲階間游動，觸手落下的雨滴很清涼。",
   "img": "skyjelly",
   "chapter": 10
  },
  "steptortoise": {
   "id": "steptortoise",
   "name": "登階龜",
   "element": "earth",
   "base": {
    "hp": 54,
    "atk": 11,
    "def": 15,
    "spd": 7
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "stepStomp",
    "harden"
   ],
   "catchRate": 0.42,
   "xpYield": 50,
   "desc": "背著一座小石階爬山，一步一步，從不放棄。",
   "img": "steptortoise",
   "chapter": 10
  },
  "skybell": {
   "id": "skybell",
   "name": "天鈴鳥",
   "element": "metal",
   "base": {
    "hp": 44,
    "atk": 12,
    "def": 11,
    "spd": 14
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "bellStorm",
    "gale"
   ],
   "catchRate": 0.42,
   "xpYield": 50,
   "desc": "鳴聲像天上的風鈴，聽見的人都會精神一振。",
   "img": "skybell",
   "chapter": 10
  },
  "pinesquirrel": {
   "id": "pinesquirrel",
   "name": "松果鼠",
   "element": "wood",
   "base": {
    "hp": 48,
    "atk": 12,
    "def": 11,
    "spd": 11
   },
   "growth": {
    "hp": 5,
    "atk": 2.2,
    "def": 2,
    "spd": 1.8
   },
   "skills": [
    "pineVolley",
    "photo"
   ],
   "catchRate": 0.42,
   "xpYield": 50,
   "desc": "最愛在巔峰的老松樹上囤松果，扔起來又快又準。",
   "img": "pinesquirrel",
   "chapter": 10
  },
  "rainbowcrane": {
   "id": "rainbowcrane",
   "name": "虹霓鶴",
   "element": "water",
   "base": {
    "hp": 64,
    "atk": 17,
    "def": 15,
    "spd": 13
   },
   "growth": {
    "hp": 6.2,
    "atk": 2.8,
    "def": 2.5,
    "spd": 2.2
   },
   "skills": [
    "rainbowArc",
    "slime"
   ],
   "catchRate": 0,
   "xpYield": 70,
   "fusionOnly": true,
   "desc": "長腿掠過天階，羽尖拖出一道淡淡的彩虹。",
   "img": "rainbowcrane",
   "chapter": 10
  },
  "elderpine": {
   "id": "elderpine",
   "name": "古松龜",
   "element": "wood",
   "base": {
    "hp": 64,
    "atk": 17,
    "def": 15,
    "spd": 13
   },
   "growth": {
    "hp": 6.2,
    "atk": 2.8,
    "def": 2.5,
    "spd": 2.2
   },
   "skills": [
    "pineAegis",
    "photo"
   ],
   "catchRate": 0,
   "xpYield": 70,
   "fusionOnly": true,
   "desc": "背上長著一棵千年小松，吸足日月精華，從不著急。",
   "img": "elderpine",
   "chapter": 10
  },
  "mistcore": {
   "id": "mistcore",
   "name": "黑霧之核",
   "element": "fire",
   "base": {
    "hp": 441,
    "atk": 21.3,
    "def": 16,
    "spd": 13
   },
   "growth": {
    "hp": 23.6,
    "atk": 4.27,
    "def": 2.5,
    "spd": 1.9
   },
   "skills": [
    "coreBlaze",
    "miasma"
   ],
   "catchRate": 0,
   "xpYield": 260,
   "boss": true,
   "desc": "黑衣人養出的黑霧核心，化成巨大火焰，淨化後化為溫暖的光。",
   "img": "mistcore",
   "chapter": 10
  }
 },
 "SKILLS": {
  "mudMirror": {
   "id": "mudMirror",
   "name": "泥鏡擋",
   "element": "earth",
   "power": 52,
   "acc": 0.95,
   "desc": "抹出泥鏡擋下攻擊"
  },
  "lotusBloom": {
   "id": "lotusBloom",
   "name": "蓮華綻",
   "element": "wood",
   "power": 52,
   "acc": 0.95,
   "desc": "蓮花綻放並攻擊對手"
  },
  "scaleFlash": {
   "id": "scaleFlash",
   "name": "鱗光閃",
   "element": "metal",
   "power": 52,
   "acc": 0.95,
   "desc": "銀粉反光刺眼攻擊"
  },
  "glowPulse": {
   "id": "glowPulse",
   "name": "燈火脈",
   "element": "fire",
   "power": 52,
   "acc": 0.95,
   "desc": "小燈一閃噴出火花"
  },
  "dewBloom": {
   "id": "dewBloom",
   "name": "露華雨",
   "element": "wood",
   "power": 70,
   "acc": 0.92,
   "desc": "灑下露珠並回復己方"
  },
  "prismBeam": {
   "id": "prismBeam",
   "name": "稜光束",
   "element": "metal",
   "power": 70,
   "acc": 0.92,
   "desc": "折射光束貫穿對手"
  },
  "mistMirror": {
   "id": "mistMirror",
   "name": "迷鏡浪",
   "element": "water",
   "power": 64,
   "acc": 0.95,
   "desc": "映出幻影的濁浪席捲對手"
  },
  "fogSplash": {
   "id": "fogSplash",
   "name": "霧水濺",
   "element": "water",
   "power": 52,
   "acc": 0.95,
   "desc": "濺起霧水沖擊對手"
  },
  "tileCrash": {
   "id": "tileCrash",
   "name": "瓦片砸",
   "element": "earth",
   "power": 52,
   "acc": 0.95,
   "desc": "甩出瓦片重重砸下"
  },
  "coinToss": {
   "id": "coinToss",
   "name": "擲錢鏢",
   "element": "metal",
   "power": 52,
   "acc": 0.95,
   "desc": "甩出銅錢快速攻擊"
  },
  "steamTea": {
   "id": "steamTea",
   "name": "暖茶香",
   "element": "wood",
   "power": 52,
   "acc": 0.95,
   "desc": "暖茶香氣回復體力"
  },
  "fortuneFlame": {
   "id": "fortuneFlame",
   "name": "金焰吼",
   "element": "metal",
   "power": 70,
   "acc": 0.92,
   "desc": "金色火焰灼燒對手"
  },
  "porcelainGuard": {
   "id": "porcelainGuard",
   "name": "瓷盞護",
   "element": "earth",
   "power": 70,
   "acc": 0.92,
   "desc": "瓷盞護體提升防禦"
  },
  "scorchMane": {
   "id": "scorchMane",
   "name": "焦鬃火",
   "element": "fire",
   "power": 64,
   "acc": 0.95,
   "desc": "焦黑鬃毛噴出烈焰"
  },
  "nibJab": {
   "id": "nibJab",
   "name": "筆尖刺",
   "element": "metal",
   "power": 52,
   "acc": 0.95,
   "desc": "金筆尖快速連刺對手"
  },
  "wickBurn": {
   "id": "wickBurn",
   "name": "燭芯燙",
   "element": "fire",
   "power": 52,
   "acc": 0.95,
   "desc": "搖曳燭火灼傷對手"
  },
  "inkSplash": {
   "id": "inkSplash",
   "name": "潑墨彈",
   "element": "water",
   "power": 52,
   "acc": 0.95,
   "desc": "潑出墨汁淋向對手"
  },
  "stoneSeal": {
   "id": "stoneSeal",
   "name": "硯印壓",
   "element": "earth",
   "power": 52,
   "acc": 0.95,
   "desc": "石硯從上方重壓對手"
  },
  "scrollSpin": {
   "id": "scrollSpin",
   "name": "卷軸旋",
   "element": "water",
   "power": 70,
   "acc": 0.92,
   "desc": "展開卷軸捲起墨浪"
  },
  "lightWrite": {
   "id": "lightWrite",
   "name": "燈下疾書",
   "element": "fire",
   "power": 70,
   "acc": 0.92,
   "desc": "以火筆疾書連續攻擊"
  },
  "vineLibrary": {
   "id": "vineLibrary",
   "name": "纏書藤",
   "element": "wood",
   "power": 64,
   "acc": 0.95,
   "desc": "藤蔓纏住書頁與對手"
  },
  "warmTune": {
   "id": "warmTune",
   "name": "暖笛曲",
   "element": "fire",
   "power": 52,
   "acc": 0.95,
   "desc": "暖曲化成火星攻擊"
  },
  "reedWhistle": {
   "id": "reedWhistle",
   "name": "蘆哨聲",
   "element": "wood",
   "power": 52,
   "acc": 0.95,
   "desc": "哨聲震出草葉風刃"
  },
  "echoStomp": {
   "id": "echoStomp",
   "name": "迴響蹄",
   "element": "earth",
   "power": 52,
   "acc": 0.95,
   "desc": "蹄聲迴盪震擊對手"
  },
  "stringSplash": {
   "id": "stringSplash",
   "name": "弦露彈",
   "element": "water",
   "power": 52,
   "acc": 0.95,
   "desc": "撥動蛛弦射出露珠"
  },
  "shengChord": {
   "id": "shengChord",
   "name": "笙管和弦",
   "element": "wood",
   "power": 70,
   "acc": 0.92,
   "desc": "笙管奏出草木音波"
  },
  "valleySong": {
   "id": "valleySong",
   "name": "山谷謠",
   "element": "earth",
   "power": 70,
   "acc": 0.92,
   "desc": "琴弦共鳴震動大地"
  },
  "windRequiem": {
   "id": "windRequiem",
   "name": "鐵笛風",
   "element": "metal",
   "power": 64,
   "acc": 0.95,
   "desc": "鐵灰笛聲化成利風"
  },
  "sporeFog": {
   "id": "sporeFog",
   "name": "孢子霧",
   "element": "wood",
   "power": 52,
   "acc": 0.95,
   "desc": "噴出孢子霧嗆住對手"
  },
  "lampGlare": {
   "id": "lampGlare",
   "name": "燈籠亮",
   "element": "fire",
   "power": 52,
   "acc": 0.95,
   "desc": "強光灼熱照向對手"
  },
  "latchSnap": {
   "id": "latchSnap",
   "name": "咔噠鎖",
   "element": "metal",
   "power": 52,
   "acc": 0.95,
   "desc": "鎖匣猛然夾住對手"
  },
  "canalFlush": {
   "id": "canalFlush",
   "name": "暗渠沖",
   "element": "water",
   "power": 52,
   "acc": 0.95,
   "desc": "暗渠水流急沖對手"
  },
  "masqueRush": {
   "id": "masqueRush",
   "name": "假面衝",
   "element": "earth",
   "power": 70,
   "acc": 0.92,
   "desc": "戴著面具猛烈衝撞"
  },
  "meltLatch": {
   "id": "meltLatch",
   "name": "熔鎖斬",
   "element": "fire",
   "power": 70,
   "acc": 0.92,
   "desc": "熔化鎖鏈橫掃對手"
  },
  "boulderMaul": {
   "id": "boulderMaul",
   "name": "碎岩咬",
   "element": "earth",
   "power": 64,
   "acc": 0.95,
   "desc": "以岩甲利牙猛咬對手"
  },
  "bronzeLash": {
   "id": "bronzeLash",
   "name": "銅尾鞭",
   "element": "metal",
   "power": 52,
   "acc": 0.95,
   "desc": "銅色尾巴橫掃對手"
  },
  "flintSpark": {
   "id": "flintSpark",
   "name": "燧石火",
   "element": "fire",
   "power": 52,
   "acc": 0.95,
   "desc": "啄出火花連連攻擊"
  },
  "springBurst": {
   "id": "springBurst",
   "name": "泉湧擊",
   "element": "water",
   "power": 52,
   "acc": 0.95,
   "desc": "泉水從腳下噴湧而出"
  },
  "chipFall": {
   "id": "chipFall",
   "name": "碎屑雨",
   "element": "earth",
   "power": 52,
   "acc": 0.95,
   "desc": "碎石如雨砸向對手"
  },
  "pillarCoil": {
   "id": "pillarCoil",
   "name": "柱纏擊",
   "element": "metal",
   "power": 70,
   "acc": 0.92,
   "desc": "盤繞身軀勒緊對手"
  },
  "steamWing": {
   "id": "steamWing",
   "name": "霧焰翼",
   "element": "water",
   "power": 70,
   "acc": 0.92,
   "desc": "霧氣中拍出火焰雙翼"
  },
  "rootSweep": {
   "id": "rootSweep",
   "name": "亂根掃",
   "element": "wood",
   "power": 64,
   "acc": 0.95,
   "desc": "巨大根鬚橫掃一片"
  },
  "stardustPat": {
   "id": "stardustPat",
   "name": "星砂踏",
   "element": "earth",
   "power": 52,
   "acc": 0.95,
   "desc": "星砂震出小小爆炸"
  },
  "meteorPounce": {
   "id": "meteorPounce",
   "name": "流星撲",
   "element": "fire",
   "power": 52,
   "acc": 0.95,
   "desc": "拖著火光猛撲對手"
  },
  "dialSpin": {
   "id": "dialSpin",
   "name": "星盤旋",
   "element": "metal",
   "power": 52,
   "acc": 0.95,
   "desc": "星盤旋轉切向對手"
  },
  "moonGlow": {
   "id": "moonGlow",
   "name": "月光灑",
   "element": "wood",
   "power": 52,
   "acc": 0.95,
   "desc": "月光化作草葉風刃"
  },
  "duneDrift": {
   "id": "duneDrift",
   "name": "流沙雲",
   "element": "earth",
   "power": 70,
   "acc": 0.92,
   "desc": "流沙裹著雲朵衝擊"
  },
  "astralDash": {
   "id": "astralDash",
   "name": "星軌奔",
   "element": "fire",
   "power": 70,
   "acc": 0.92,
   "desc": "沿著星軌高速衝撞"
  },
  "nightTide": {
   "id": "nightTide",
   "name": "夜潮漫",
   "element": "water",
   "power": 64,
   "acc": 0.95,
   "desc": "夜色化成潮水沖刷"
  },
  "skyDrip": {
   "id": "skyDrip",
   "name": "天泉滴",
   "element": "water",
   "power": 52,
   "acc": 0.95,
   "desc": "天泉雨滴輕輕擊打"
  },
  "stepStomp": {
   "id": "stepStomp",
   "name": "登階踏",
   "element": "earth",
   "power": 52,
   "acc": 0.95,
   "desc": "踩著石階震擊地面"
  },
  "bellStorm": {
   "id": "bellStorm",
   "name": "天鈴潮",
   "element": "metal",
   "power": 52,
   "acc": 0.95,
   "desc": "鈴聲化作金屬音浪"
  },
  "pineVolley": {
   "id": "pineVolley",
   "name": "松果雨",
   "element": "wood",
   "power": 52,
   "acc": 0.95,
   "desc": "連續丟出松果攻擊"
  },
  "rainbowArc": {
   "id": "rainbowArc",
   "name": "虹霓弧",
   "element": "water",
   "power": 70,
   "acc": 0.92,
   "desc": "彩虹水浪橫掃對手"
  },
  "pineAegis": {
   "id": "pineAegis",
   "name": "古松護",
   "element": "wood",
   "power": 70,
   "acc": 0.92,
   "desc": "古松之力提升防禦"
  },
  "coreBlaze": {
   "id": "coreBlaze",
   "name": "核心焰",
   "element": "fire",
   "power": 64,
   "acc": 0.95,
   "desc": "黑霧火焰爆裂四射"
  }
 },
 "AREAS": {
  "mirrorlake": {
   "id": "mirrorlake",
   "name": "鏡湖",
   "bg": "bg_mirrorlake",
   "levels": [
    16,
    20
   ],
   "step": 5,
   "odds": {
    "battle": 0.72,
    "item": 0.18,
    "story": 0.1
   },
   "table": [
    [
     "mirrorcrab",
     3
    ],
    [
     "lotusbun",
     3
    ],
    [
     "silvermoth",
     3
    ],
    [
     "glowfly",
     3
    ]
   ],
   "loot": [
    [
     "tali",
     2
    ],
    [
     "tali_hi",
     2
    ],
    [
     "heal_s",
     1
    ],
    [
     "heal_l",
     2
    ],
    [
     "stones",
     3
    ]
   ],
   "stories": [
    "ev_ch3_1",
    "ev_ch3_2",
    "ev_ch3_3"
   ],
   "boss": {
    "species": "blightmirror",
    "level": 25,
    "at": 100,
    "unlock": "boss3",
    "defeated": "boss3Defeated"
   }
  },
  "fogalley": {
   "id": "fogalley",
   "name": "霧市迴廊",
   "bg": "bg_fogalley",
   "levels": [
    20,
    24
   ],
   "step": 5,
   "odds": {
    "battle": 0.72,
    "item": 0.18,
    "story": 0.1
   },
   "table": [
    [
     "mistotter",
     3
    ],
    [
     "tilebeetle",
     3
    ],
    [
     "coincat",
     3
    ],
    [
     "teasprout",
     3
    ],
    [
     "mirrorcrab",
     1
    ],
    [
     "lotusbun",
     1
    ]
   ],
   "loot": [
    [
     "tali",
     2
    ],
    [
     "tali_hi",
     2
    ],
    [
     "heal_s",
     1
    ],
    [
     "heal_l",
     2
    ],
    [
     "stones",
     3
    ]
   ],
   "stories": [
    "ev_ch4_1",
    "ev_ch4_2",
    "ev_ch4_3"
   ],
   "boss": {
    "species": "blightlantern",
    "level": 29,
    "at": 100,
    "unlock": "boss4",
    "defeated": "boss4Defeated"
   }
  },
  "scrollcave": {
   "id": "scrollcave",
   "name": "殘卷洞",
   "bg": "bg_scrollcave",
   "levels": [
    24,
    28
   ],
   "step": 5,
   "odds": {
    "battle": 0.72,
    "item": 0.18,
    "story": 0.1
   },
   "table": [
    [
     "quillbee",
     3
    ],
    [
     "wickmoth",
     3
    ],
    [
     "inkjelly",
     3
    ],
    [
     "inkstoad",
     3
    ],
    [
     "mistotter",
     1
    ],
    [
     "tilebeetle",
     1
    ]
   ],
   "loot": [
    [
     "tali",
     2
    ],
    [
     "tali_hi",
     2
    ],
    [
     "heal_s",
     1
    ],
    [
     "heal_l",
     2
    ],
    [
     "stones",
     3
    ]
   ],
   "stories": [
    "ev_ch5_1",
    "ev_ch5_2",
    "ev_ch5_3"
   ],
   "boss": {
    "species": "blightscroll",
    "level": 33,
    "at": 100,
    "unlock": "boss5",
    "defeated": "boss5Defeated"
   }
  },
  "windcanyon": {
   "id": "windcanyon",
   "name": "風笛山口",
   "bg": "bg_windcanyon",
   "levels": [
    28,
    32
   ],
   "step": 5,
   "odds": {
    "battle": 0.72,
    "item": 0.18,
    "story": 0.1
   },
   "table": [
    [
     "warmpiper",
     3
    ],
    [
     "reedkit",
     3
    ],
    [
     "echogoat",
     3
    ],
    [
     "dewspider",
     3
    ],
    [
     "quillbee",
     1
    ],
    [
     "wickmoth",
     1
    ]
   ],
   "loot": [
    [
     "tali",
     2
    ],
    [
     "tali_hi",
     2
    ],
    [
     "heal_s",
     1
    ],
    [
     "heal_l",
     2
    ],
    [
     "stones",
     3
    ]
   ],
   "stories": [
    "ev_ch6_1",
    "ev_ch6_2",
    "ev_ch6_3"
   ],
   "boss": {
    "species": "blighthawk",
    "level": 37,
    "at": 100,
    "unlock": "boss6",
    "defeated": "boss6Defeated"
   }
  },
  "lanternalley": {
   "id": "lanternalley",
   "name": "燈火暗巷",
   "bg": "bg_lanternalley",
   "levels": [
    32,
    36
   ],
   "step": 5,
   "odds": {
    "battle": 0.72,
    "item": 0.18,
    "story": 0.1
   },
   "table": [
    [
     "maskshroom",
     3
    ],
    [
     "lampcub",
     3
    ],
    [
     "lockmouse",
     3
    ],
    [
     "canaleel",
     3
    ],
    [
     "warmpiper",
     1
    ],
    [
     "reedkit",
     1
    ]
   ],
   "loot": [
    [
     "tali",
     2
    ],
    [
     "tali_hi",
     2
    ],
    [
     "heal_s",
     1
    ],
    [
     "heal_l",
     2
    ],
    [
     "stones",
     3
    ]
   ],
   "stories": [
    "ev_ch7_1",
    "ev_ch7_2",
    "ev_ch7_3"
   ],
   "boss": {
    "species": "blightmastiff",
    "level": 41,
    "at": 100,
    "unlock": "boss7",
    "defeated": "boss7Defeated"
   }
  },
  "pillarruins": {
   "id": "pillarruins",
   "name": "天柱遺跡",
   "bg": "bg_pillarruins",
   "levels": [
    36,
    40
   ],
   "step": 5,
   "odds": {
    "battle": 0.72,
    "item": 0.18,
    "story": 0.1
   },
   "table": [
    [
     "bronzegecko",
     3
    ],
    [
     "flintbird",
     3
    ],
    [
     "springsprite",
     3
    ],
    [
     "pillarchip",
     3
    ],
    [
     "maskshroom",
     1
    ],
    [
     "lampcub",
     1
    ]
   ],
   "loot": [
    [
     "tali",
     2
    ],
    [
     "tali_hi",
     2
    ],
    [
     "heal_s",
     1
    ],
    [
     "heal_l",
     2
    ],
    [
     "stones",
     3
    ]
   ],
   "stories": [
    "ev_ch8_1",
    "ev_ch8_2",
    "ev_ch8_3"
   ],
   "boss": {
    "species": "blightroot",
    "level": 45,
    "at": 100,
    "unlock": "boss8",
    "defeated": "boss8Defeated"
   }
  },
  "starsea": {
   "id": "starsea",
   "name": "星海雲原",
   "bg": "bg_starsea",
   "levels": [
    40,
    44
   ],
   "step": 5,
   "odds": {
    "battle": 0.72,
    "item": 0.18,
    "story": 0.1
   },
   "table": [
    [
     "sandhare",
     3
    ],
    [
     "starcat",
     3
    ],
    [
     "dialowl",
     3
    ],
    [
     "moonbud",
     3
    ],
    [
     "bronzegecko",
     1
    ],
    [
     "flintbird",
     1
    ]
   ],
   "loot": [
    [
     "tali",
     2
    ],
    [
     "tali_hi",
     2
    ],
    [
     "heal_s",
     1
    ],
    [
     "heal_l",
     2
    ],
    [
     "stones",
     3
    ]
   ],
   "stories": [
    "ev_ch9_1",
    "ev_ch9_2",
    "ev_ch9_3"
   ],
   "boss": {
    "species": "shadetide",
    "level": 49,
    "at": 100,
    "unlock": "boss9",
    "defeated": "boss9Defeated"
   }
  },
  "skysummit": {
   "id": "skysummit",
   "name": "天柱之巔",
   "bg": "bg_skysummit",
   "levels": [
    44,
    48
   ],
   "step": 5,
   "odds": {
    "battle": 0.72,
    "item": 0.18,
    "story": 0.1
   },
   "table": [
    [
     "skyjelly",
     3
    ],
    [
     "steptortoise",
     3
    ],
    [
     "skybell",
     3
    ],
    [
     "pinesquirrel",
     3
    ],
    [
     "sandhare",
     1
    ],
    [
     "starcat",
     1
    ]
   ],
   "loot": [
    [
     "tali",
     2
    ],
    [
     "tali_hi",
     2
    ],
    [
     "heal_s",
     1
    ],
    [
     "heal_l",
     2
    ],
    [
     "stones",
     3
    ]
   ],
   "stories": [
    "ev_ch10_1",
    "ev_ch10_2",
    "ev_ch10_3"
   ],
   "boss": {
    "species": "mistcore",
    "level": 53,
    "at": 100,
    "unlock": "boss10",
    "defeated": "boss10Defeated"
   }
  }
 },
 "QUESTS": {
  "m14": {
   "id": "m14",
   "kind": "main",
   "title": "啟程映月",
   "desc": "前往映月村，鏡湖探索 15%。",
   "goal": {
    "type": "explore",
    "target": "mirrorlake",
    "count": 15
   },
   "reward": {
    "stones": 160,
    "items": {
     "tali_hi": 2
    }
   },
   "next": "m15"
  },
  "m15": {
   "id": "m15",
   "kind": "main",
   "title": "萬靈再錄",
   "desc": "萬靈錄收服數達到 17 種。",
   "goal": {
    "type": "catchKinds",
    "count": 17
   },
   "reward": {
    "cultivation": 300,
    "items": {
     "heal_l": 1
    }
   },
   "next": "m16"
  },
  "m16": {
   "id": "m16",
   "kind": "main",
   "title": "鼎中新篇",
   "desc": "用煉妖鼎煉出一隻配方妖靈。",
   "goal": {
    "type": "recipe",
    "count": 1
   },
   "reward": {
    "stones": 180
   },
   "next": "m17"
  },
  "m17": {
   "id": "m17",
   "kind": "main",
   "title": "鏡湖深處",
   "desc": "鏡湖探索度達到 100%。",
   "goal": {
    "type": "explore",
    "target": "mirrorlake",
    "count": 100
   },
   "reward": {
    "items": {
     "heal_l": 2
    },
    "unlock": "boss3"
   },
   "next": "m18"
  },
  "m18": {
   "id": "m18",
   "kind": "main",
   "title": "淨化鏡龜",
   "desc": "擊敗被黑霧侵染的蝕鏡龜。",
   "goal": {
    "type": "boss",
    "count": 1
   },
   "reward": {
    "cultivation": 400,
    "stones": 290,
    "items": {
     "jindanfruit": 1
    }
   },
   "next": "m19"
  },
  "m19": {
   "id": "m19",
   "kind": "main",
   "title": "凝結金丹",
   "desc": "修煉境界繼續提升。",
   "goal": {
    "type": "realm",
    "count": 12
   },
   "reward": {
    "stones": 290,
    "items": {
     "tali_hi": 3
    }
   },
   "next": "m20"
  },
  "s7": {
   "id": "s7",
   "kind": "side",
   "title": "阿漪的委託",
   "desc": "累計擊敗 15 隻妖靈。",
   "goal": {
    "type": "defeat",
    "count": 15
   },
   "reward": {
    "stones": 210,
    "items": {
     "heal_l": 1
    }
   }
  },
  "s8": {
   "id": "s8",
   "kind": "side",
   "title": "萬靈長卷",
   "desc": "萬靈錄收服數達到 20 種。",
   "goal": {
    "type": "catchKinds",
    "count": 20
   },
   "reward": {
    "items": {
     "tali_hi": 3
    },
    "cultivation": 200
   }
  },
  "m20": {
   "id": "m20",
   "kind": "main",
   "title": "啟程雲市",
   "desc": "前往雲市，霧市迴廊探索 15%。",
   "goal": {
    "type": "explore",
    "target": "fogalley",
    "count": 15
   },
   "reward": {
    "stones": 180,
    "items": {
     "tali_hi": 2
    }
   },
   "next": "m21"
  },
  "m21": {
   "id": "m21",
   "kind": "main",
   "title": "萬靈再錄",
   "desc": "萬靈錄收服數達到 21 種。",
   "goal": {
    "type": "catchKinds",
    "count": 21
   },
   "reward": {
    "cultivation": 450,
    "items": {
     "heal_l": 1
    }
   },
   "next": "m22"
  },
  "m22": {
   "id": "m22",
   "kind": "main",
   "title": "鼎中新篇",
   "desc": "用煉妖鼎煉出一隻配方妖靈。",
   "goal": {
    "type": "recipe",
    "count": 1
   },
   "reward": {
    "stones": 200
   },
   "next": "m23"
  },
  "m23": {
   "id": "m23",
   "kind": "main",
   "title": "霧市迴廊深處",
   "desc": "霧市迴廊探索度達到 100%。",
   "goal": {
    "type": "explore",
    "target": "fogalley",
    "count": 100
   },
   "reward": {
    "items": {
     "heal_l": 2
    },
    "unlock": "boss4"
   },
   "next": "m24"
  },
  "m24": {
   "id": "m24",
   "kind": "main",
   "title": "淨化燈獅",
   "desc": "擊敗被黑霧侵染的蝕燈獅。",
   "goal": {
    "type": "boss",
    "count": 1
   },
   "reward": {
    "cultivation": 600,
    "stones": 320
   },
   "next": "m25"
  },
  "m25": {
   "id": "m25",
   "kind": "main",
   "title": "丹心漸固",
   "desc": "修煉境界繼續提升。",
   "goal": {
    "type": "realm",
    "count": 13
   },
   "reward": {
    "stones": 320,
    "items": {
     "tali_hi": 3
    }
   },
   "next": "m26"
  },
  "s9": {
   "id": "s9",
   "kind": "side",
   "title": "丹丹的委託",
   "desc": "累計擊敗 15 隻妖靈。",
   "goal": {
    "type": "defeat",
    "count": 15
   },
   "reward": {
    "stones": 230,
    "items": {
     "heal_l": 1
    }
   }
  },
  "s10": {
   "id": "s10",
   "kind": "side",
   "title": "萬靈長卷",
   "desc": "萬靈錄收服數達到 24 種。",
   "goal": {
    "type": "catchKinds",
    "count": 24
   },
   "reward": {
    "items": {
     "tali_hi": 3
    },
    "cultivation": 300
   }
  },
  "m26": {
   "id": "m26",
   "kind": "main",
   "title": "啟程藏書",
   "desc": "前往藏書閣，殘卷洞探索 15%。",
   "goal": {
    "type": "explore",
    "target": "scrollcave",
    "count": 15
   },
   "reward": {
    "stones": 200,
    "items": {
     "tali_hi": 2
    }
   },
   "next": "m27"
  },
  "m27": {
   "id": "m27",
   "kind": "main",
   "title": "萬靈再錄",
   "desc": "萬靈錄收服數達到 25 種。",
   "goal": {
    "type": "catchKinds",
    "count": 25
   },
   "reward": {
    "cultivation": 600,
    "items": {
     "heal_l": 1
    }
   },
   "next": "m28"
  },
  "m28": {
   "id": "m28",
   "kind": "main",
   "title": "鼎中新篇",
   "desc": "用煉妖鼎煉出一隻配方妖靈。",
   "goal": {
    "type": "recipe",
    "count": 1
   },
   "reward": {
    "stones": 220
   },
   "next": "m29"
  },
  "m29": {
   "id": "m29",
   "kind": "main",
   "title": "殘卷洞深處",
   "desc": "殘卷洞探索度達到 100%。",
   "goal": {
    "type": "explore",
    "target": "scrollcave",
    "count": 100
   },
   "reward": {
    "items": {
     "heal_l": 2
    },
    "unlock": "boss5"
   },
   "next": "m30"
  },
  "m30": {
   "id": "m30",
   "kind": "main",
   "title": "淨化卷藤",
   "desc": "擊敗被黑霧侵染的蝕卷藤。",
   "goal": {
    "type": "boss",
    "count": 1
   },
   "reward": {
    "cultivation": 800,
    "stones": 350
   },
   "next": "m31"
  },
  "m31": {
   "id": "m31",
   "kind": "main",
   "title": "金丹大成",
   "desc": "修煉境界繼續提升。",
   "goal": {
    "type": "realm",
    "count": 14
   },
   "reward": {
    "stones": 350,
    "items": {
     "tali_hi": 3
    }
   },
   "next": "m32"
  },
  "s11": {
   "id": "s11",
   "kind": "side",
   "title": "墨老的委託",
   "desc": "累計擊敗 15 隻妖靈。",
   "goal": {
    "type": "defeat",
    "count": 15
   },
   "reward": {
    "stones": 250,
    "items": {
     "heal_l": 1
    }
   }
  },
  "s12": {
   "id": "s12",
   "kind": "side",
   "title": "萬靈長卷",
   "desc": "萬靈錄收服數達到 28 種。",
   "goal": {
    "type": "catchKinds",
    "count": 28
   },
   "reward": {
    "items": {
     "tali_hi": 3
    },
    "cultivation": 400
   }
  },
  "m32": {
   "id": "m32",
   "kind": "main",
   "title": "啟程風笛",
   "desc": "前往風笛驛，風笛山口探索 15%。",
   "goal": {
    "type": "explore",
    "target": "windcanyon",
    "count": 15
   },
   "reward": {
    "stones": 220,
    "items": {
     "tali_hi": 2
    }
   },
   "next": "m33"
  },
  "m33": {
   "id": "m33",
   "kind": "main",
   "title": "萬靈再錄",
   "desc": "萬靈錄收服數達到 29 種。",
   "goal": {
    "type": "catchKinds",
    "count": 29
   },
   "reward": {
    "cultivation": 750,
    "items": {
     "heal_l": 1
    }
   },
   "next": "m34"
  },
  "m34": {
   "id": "m34",
   "kind": "main",
   "title": "鼎中新篇",
   "desc": "用煉妖鼎煉出一隻配方妖靈。",
   "goal": {
    "type": "recipe",
    "count": 1
   },
   "reward": {
    "stones": 240
   },
   "next": "m35"
  },
  "m35": {
   "id": "m35",
   "kind": "main",
   "title": "風笛山口深處",
   "desc": "風笛山口探索度達到 100%。",
   "goal": {
    "type": "explore",
    "target": "windcanyon",
    "count": 100
   },
   "reward": {
    "items": {
     "heal_l": 2
    },
    "unlock": "boss6"
   },
   "next": "m36"
  },
  "m36": {
   "id": "m36",
   "kind": "main",
   "title": "淨化笛鷹",
   "desc": "擊敗被黑霧侵染的蝕笛鷹。",
   "goal": {
    "type": "boss",
    "count": 1
   },
   "reward": {
    "cultivation": 1000,
    "stones": 380
   },
   "next": "m37"
  },
  "m37": {
   "id": "m37",
   "kind": "main",
   "title": "淬鍊心性",
   "desc": "累計擊敗 30 隻妖靈，淬鍊心性。",
   "goal": {
    "type": "defeat",
    "count": 30
   },
   "reward": {
    "stones": 380,
    "items": {
     "tali_hi": 3
    }
   },
   "next": "m38"
  },
  "s13": {
   "id": "s13",
   "kind": "side",
   "title": "笛兒的委託",
   "desc": "累計擊敗 15 隻妖靈。",
   "goal": {
    "type": "defeat",
    "count": 15
   },
   "reward": {
    "stones": 270,
    "items": {
     "heal_l": 1
    }
   }
  },
  "s14": {
   "id": "s14",
   "kind": "side",
   "title": "萬靈長卷",
   "desc": "萬靈錄收服數達到 32 種。",
   "goal": {
    "type": "catchKinds",
    "count": 32
   },
   "reward": {
    "items": {
     "tali_hi": 3
    },
    "cultivation": 500
   }
  },
  "m38": {
   "id": "m38",
   "kind": "main",
   "title": "啟程黑市",
   "desc": "前往黑市，燈火暗巷探索 15%。",
   "goal": {
    "type": "explore",
    "target": "lanternalley",
    "count": 15
   },
   "reward": {
    "stones": 240,
    "items": {
     "tali_hi": 2
    }
   },
   "next": "m39"
  },
  "m39": {
   "id": "m39",
   "kind": "main",
   "title": "萬靈再錄",
   "desc": "萬靈錄收服數達到 33 種。",
   "goal": {
    "type": "catchKinds",
    "count": 33
   },
   "reward": {
    "cultivation": 900,
    "items": {
     "heal_l": 1
    }
   },
   "next": "m40"
  },
  "m40": {
   "id": "m40",
   "kind": "main",
   "title": "鼎中新篇",
   "desc": "用煉妖鼎煉出一隻配方妖靈。",
   "goal": {
    "type": "recipe",
    "count": 1
   },
   "reward": {
    "stones": 260
   },
   "next": "m41"
  },
  "m41": {
   "id": "m41",
   "kind": "main",
   "title": "燈火暗巷深處",
   "desc": "燈火暗巷探索度達到 100%。",
   "goal": {
    "type": "explore",
    "target": "lanternalley",
    "count": 100
   },
   "reward": {
    "items": {
     "heal_l": 2
    },
    "unlock": "boss7"
   },
   "next": "m42"
  },
  "m42": {
   "id": "m42",
   "kind": "main",
   "title": "淨化岩獒",
   "desc": "擊敗被黑霧侵染的蝕岩獒。",
   "goal": {
    "type": "boss",
    "count": 1
   },
   "reward": {
    "cultivation": 1200,
    "stones": 410,
    "items": {
     "yuanyingdew": 1
    }
   },
   "next": "m43"
  },
  "m43": {
   "id": "m43",
   "kind": "main",
   "title": "元嬰初成",
   "desc": "修煉境界繼續提升。",
   "goal": {
    "type": "realm",
    "count": 15
   },
   "reward": {
    "stones": 410,
    "items": {
     "tali_hi": 3
    }
   },
   "next": "m44"
  },
  "s15": {
   "id": "s15",
   "kind": "side",
   "title": "阿七的委託",
   "desc": "累計擊敗 15 隻妖靈。",
   "goal": {
    "type": "defeat",
    "count": 15
   },
   "reward": {
    "stones": 290,
    "items": {
     "heal_l": 1
    }
   }
  },
  "s16": {
   "id": "s16",
   "kind": "side",
   "title": "萬靈長卷",
   "desc": "萬靈錄收服數達到 36 種。",
   "goal": {
    "type": "catchKinds",
    "count": 36
   },
   "reward": {
    "items": {
     "tali_hi": 3
    },
    "cultivation": 600
   }
  },
  "m44": {
   "id": "m44",
   "kind": "main",
   "title": "啟程遺跡",
   "desc": "前往遺跡營地，天柱遺跡探索 15%。",
   "goal": {
    "type": "explore",
    "target": "pillarruins",
    "count": 15
   },
   "reward": {
    "stones": 260,
    "items": {
     "tali_hi": 2
    }
   },
   "next": "m45"
  },
  "m45": {
   "id": "m45",
   "kind": "main",
   "title": "萬靈再錄",
   "desc": "萬靈錄收服數達到 37 種。",
   "goal": {
    "type": "catchKinds",
    "count": 37
   },
   "reward": {
    "cultivation": 1050,
    "items": {
     "heal_l": 1
    }
   },
   "next": "m46"
  },
  "m46": {
   "id": "m46",
   "kind": "main",
   "title": "鼎中新篇",
   "desc": "用煉妖鼎煉出一隻配方妖靈。",
   "goal": {
    "type": "recipe",
    "count": 1
   },
   "reward": {
    "stones": 280
   },
   "next": "m47"
  },
  "m47": {
   "id": "m47",
   "kind": "main",
   "title": "天柱遺跡深處",
   "desc": "天柱遺跡探索度達到 100%。",
   "goal": {
    "type": "explore",
    "target": "pillarruins",
    "count": 100
   },
   "reward": {
    "items": {
     "heal_l": 2
    },
    "unlock": "boss8"
   },
   "next": "m48"
  },
  "m48": {
   "id": "m48",
   "kind": "main",
   "title": "淨化根衛",
   "desc": "擊敗被黑霧侵染的蝕根衛。",
   "goal": {
    "type": "boss",
    "count": 1
   },
   "reward": {
    "cultivation": 1400,
    "stones": 440
   },
   "next": "m49"
  },
  "m49": {
   "id": "m49",
   "kind": "main",
   "title": "元嬰漸固",
   "desc": "修煉境界繼續提升。",
   "goal": {
    "type": "realm",
    "count": 16
   },
   "reward": {
    "stones": 440,
    "items": {
     "tali_hi": 3
    }
   },
   "next": "m50"
  },
  "s17": {
   "id": "s17",
   "kind": "side",
   "title": "石晴的委託",
   "desc": "累計擊敗 15 隻妖靈。",
   "goal": {
    "type": "defeat",
    "count": 15
   },
   "reward": {
    "stones": 310,
    "items": {
     "heal_l": 1
    }
   }
  },
  "s18": {
   "id": "s18",
   "kind": "side",
   "title": "萬靈長卷",
   "desc": "萬靈錄收服數達到 40 種。",
   "goal": {
    "type": "catchKinds",
    "count": 40
   },
   "reward": {
    "items": {
     "tali_hi": 3
    },
    "cultivation": 700
   }
  },
  "m50": {
   "id": "m50",
   "kind": "main",
   "title": "啟程觀星",
   "desc": "前往觀星台，星海雲原探索 15%。",
   "goal": {
    "type": "explore",
    "target": "starsea",
    "count": 15
   },
   "reward": {
    "stones": 280,
    "items": {
     "tali_hi": 2
    }
   },
   "next": "m51"
  },
  "m51": {
   "id": "m51",
   "kind": "main",
   "title": "萬靈再錄",
   "desc": "萬靈錄收服數達到 41 種。",
   "goal": {
    "type": "catchKinds",
    "count": 41
   },
   "reward": {
    "cultivation": 1200,
    "items": {
     "heal_l": 1
    }
   },
   "next": "m52"
  },
  "m52": {
   "id": "m52",
   "kind": "main",
   "title": "鼎中新篇",
   "desc": "用煉妖鼎煉出一隻配方妖靈。",
   "goal": {
    "type": "recipe",
    "count": 1
   },
   "reward": {
    "stones": 300
   },
   "next": "m53"
  },
  "m53": {
   "id": "m53",
   "kind": "main",
   "title": "星海雲原深處",
   "desc": "星海雲原探索度達到 100%。",
   "goal": {
    "type": "explore",
    "target": "starsea",
    "count": 100
   },
   "reward": {
    "items": {
     "heal_l": 2
    },
    "unlock": "boss9"
   },
   "next": "m54"
  },
  "m54": {
   "id": "m54",
   "kind": "main",
   "title": "淨化影潮鯨",
   "desc": "擊敗被黑霧侵染的影潮鯨。",
   "goal": {
    "type": "boss",
    "count": 1
   },
   "reward": {
    "cultivation": 1600,
    "stones": 470
   },
   "next": "m55"
  },
  "m55": {
   "id": "m55",
   "kind": "main",
   "title": "元嬰大成",
   "desc": "修煉境界繼續提升。",
   "goal": {
    "type": "realm",
    "count": 17
   },
   "reward": {
    "stones": 470,
    "items": {
     "tali_hi": 3
    }
   },
   "next": "m56"
  },
  "s19": {
   "id": "s19",
   "kind": "side",
   "title": "星老的委託",
   "desc": "累計擊敗 15 隻妖靈。",
   "goal": {
    "type": "defeat",
    "count": 15
   },
   "reward": {
    "stones": 330,
    "items": {
     "heal_l": 1
    }
   }
  },
  "s20": {
   "id": "s20",
   "kind": "side",
   "title": "萬靈長卷",
   "desc": "萬靈錄收服數達到 44 種。",
   "goal": {
    "type": "catchKinds",
    "count": 44
   },
   "reward": {
    "items": {
     "tali_hi": 3
    },
    "cultivation": 800
   }
  },
  "m56": {
   "id": "m56",
   "kind": "main",
   "title": "啟程天柱",
   "desc": "前往天柱基座，天柱之巔探索 15%。",
   "goal": {
    "type": "explore",
    "target": "skysummit",
    "count": 15
   },
   "reward": {
    "stones": 300,
    "items": {
     "tali_hi": 2
    }
   },
   "next": "m57"
  },
  "m57": {
   "id": "m57",
   "kind": "main",
   "title": "萬靈再錄",
   "desc": "萬靈錄收服數達到 45 種。",
   "goal": {
    "type": "catchKinds",
    "count": 45
   },
   "reward": {
    "cultivation": 1350,
    "items": {
     "heal_l": 1
    }
   },
   "next": "m58"
  },
  "m58": {
   "id": "m58",
   "kind": "main",
   "title": "鼎中新篇",
   "desc": "用煉妖鼎煉出一隻配方妖靈。",
   "goal": {
    "type": "recipe",
    "count": 1
   },
   "reward": {
    "stones": 320
   },
   "next": "m59"
  },
  "m59": {
   "id": "m59",
   "kind": "main",
   "title": "天柱之巔深處",
   "desc": "天柱之巔探索度達到 100%。",
   "goal": {
    "type": "explore",
    "target": "skysummit",
    "count": 100
   },
   "reward": {
    "items": {
     "heal_l": 2
    },
    "unlock": "boss10"
   },
   "next": "m60"
  },
  "m60": {
   "id": "m60",
   "kind": "main",
   "title": "淨化黑霧之核",
   "desc": "擊敗被黑霧侵染的黑霧之核。",
   "goal": {
    "type": "boss",
    "count": 1
   },
   "reward": {
    "cultivation": 1800,
    "stones": 500,
    "items": {
     "huashenlotus": 1
    }
   },
   "next": "m61"
  },
  "m61": {
   "id": "m61",
   "kind": "main",
   "title": "化神歸一",
   "desc": "修煉境界繼續提升。",
   "goal": {
    "type": "realm",
    "count": 18
   },
   "reward": {
    "stones": 500,
    "items": {
     "tali_hi": 3
    }
   }
  },
  "s21": {
   "id": "s21",
   "kind": "side",
   "title": "小柱的委託",
   "desc": "累計擊敗 15 隻妖靈。",
   "goal": {
    "type": "defeat",
    "count": 15
   },
   "reward": {
    "stones": 350,
    "items": {
     "heal_l": 1
    }
   }
  },
  "s22": {
   "id": "s22",
   "kind": "side",
   "title": "萬靈長卷",
   "desc": "萬靈錄收服數達到 48 種。",
   "goal": {
    "type": "catchKinds",
    "count": 48
   },
   "reward": {
    "items": {
     "tali_hi": 3
    },
    "cultivation": 900
   }
  }
 },
 "RECIPES": [
  {
   "a": "lotusbun",
   "b": "dewfrog",
   "result": "lilydew"
  },
  {
   "a": "mirrorcrab",
   "b": "glowfly",
   "result": "prismcrab"
  },
  {
   "a": "coincat",
   "b": "emberkit",
   "result": "goldpixiu"
  },
  {
   "a": "teasprout",
   "b": "tilebeetle",
   "result": "teaturtle"
  },
  {
   "a": "inkjelly",
   "b": "bamboo",
   "result": "scrollfox"
  },
  {
   "a": "quillbee",
   "b": "wickmoth",
   "result": "lampquill"
  },
  {
   "a": "reedkit",
   "b": "cloudsheep",
   "result": "shengdeer"
  },
  {
   "a": "echogoat",
   "b": "dewspider",
   "result": "harpgoat"
  },
  {
   "a": "maskshroom",
   "b": "sandtoad",
   "result": "masktoad"
  },
  {
   "a": "lockmouse",
   "b": "lampcub",
   "result": "moltenlock"
  },
  {
   "a": "bronzegecko",
   "b": "vinegecko",
   "result": "ancientdrake"
  },
  {
   "a": "flintbird",
   "b": "springsprite",
   "result": "mistphoenix"
  },
  {
   "a": "sandhare",
   "b": "cloudsheep",
   "result": "dunecloud"
  },
  {
   "a": "starcat",
   "b": "dialowl",
   "result": "astralpanther"
  },
  {
   "a": "skyjelly",
   "b": "skybell",
   "result": "rainbowcrane"
  },
  {
   "a": "pinesquirrel",
   "b": "steptortoise",
   "result": "elderpine"
  }
 ],
 "CHAIN": [
  {
   "chapter": 3,
   "last": "m13",
   "first": "m14",
   "sides": [
    "s7",
    "s8"
   ],
   "unlock": "village"
  },
  {
   "chapter": 4,
   "last": "m19",
   "first": "m20",
   "sides": [
    "s9",
    "s10"
   ],
   "unlock": "market"
  },
  {
   "chapter": 5,
   "last": "m25",
   "first": "m26",
   "sides": [
    "s11",
    "s12"
   ],
   "unlock": "library"
  },
  {
   "chapter": 6,
   "last": "m31",
   "first": "m32",
   "sides": [
    "s13",
    "s14"
   ],
   "unlock": "windpass"
  },
  {
   "chapter": 7,
   "last": "m37",
   "first": "m38",
   "sides": [
    "s15",
    "s16"
   ],
   "unlock": "blackmarket"
  },
  {
   "chapter": 8,
   "last": "m43",
   "first": "m44",
   "sides": [
    "s17",
    "s18"
   ],
   "unlock": "ruincamp"
  },
  {
   "chapter": 9,
   "last": "m49",
   "first": "m50",
   "sides": [
    "s19",
    "s20"
   ],
   "unlock": "starobs"
  },
  {
   "chapter": 10,
   "last": "m55",
   "first": "m56",
   "sides": [
    "s21",
    "s22"
   ],
   "unlock": "pillarbase"
  }
 ],
 "HUBS": {
  "village": {
   "name": "映月村",
   "bg": "bg_village",
   "npcs": [
    {
     "id": "ayi",
     "name": "阿漪",
     "img": "ayi",
     "x": 760,
     "y": 1150,
     "h": 440,
     "talk": {
      "rotate": [
       "npc_ayi_1",
       "npc_ayi_2",
       "npc_ayi_3"
      ]
     }
    },
    {
     "id": "suyao_ch3",
     "name": "蘇瑤",
     "img": "suyao",
     "x": 250,
     "y": 1120,
     "h": 380,
     "talk": {
      "story": "npc_suyao_ch3"
     }
    },
    {
     "id": "healer_ch3",
     "name": "藥鋪",
     "icon": "藥",
     "x": 300,
     "y": 700,
     "talk": {
      "heal": "npc_healer"
     }
    },
    {
     "id": "shop_ch3",
     "name": "雜貨攤",
     "icon": "商",
     "x": 820,
     "y": 700,
     "talk": {
      "shop": true
     }
    }
   ]
  },
  "market": {
   "name": "雲市",
   "bg": "bg_market",
   "npcs": [
    {
     "id": "dandan",
     "name": "丹丹",
     "img": "dandan",
     "x": 760,
     "y": 1150,
     "h": 440,
     "talk": {
      "rotate": [
       "npc_dandan_1",
       "npc_dandan_2",
       "npc_dandan_3"
      ]
     }
    },
    {
     "id": "suyao_ch4",
     "name": "蘇瑤",
     "img": "suyao",
     "x": 250,
     "y": 1120,
     "h": 380,
     "talk": {
      "story": "npc_suyao_ch4"
     }
    },
    {
     "id": "healer_ch4",
     "name": "藥鋪",
     "icon": "藥",
     "x": 300,
     "y": 700,
     "talk": {
      "heal": "npc_healer"
     }
    },
    {
     "id": "shop_ch4",
     "name": "雜貨攤",
     "icon": "商",
     "x": 820,
     "y": 700,
     "talk": {
      "shop": true
     }
    }
   ]
  },
  "library": {
   "name": "藏書閣",
   "bg": "bg_library",
   "npcs": [
    {
     "id": "moelder",
     "name": "墨老",
     "img": "moelder",
     "x": 760,
     "y": 1150,
     "h": 440,
     "talk": {
      "rotate": [
       "npc_moelder_1",
       "npc_moelder_2",
       "npc_moelder_3"
      ]
     }
    },
    {
     "id": "suyao_ch5",
     "name": "蘇瑤",
     "img": "suyao",
     "x": 250,
     "y": 1120,
     "h": 380,
     "talk": {
      "story": "npc_suyao_ch5"
     }
    },
    {
     "id": "healer_ch5",
     "name": "藥鋪",
     "icon": "藥",
     "x": 300,
     "y": 700,
     "talk": {
      "heal": "npc_healer"
     }
    },
    {
     "id": "shop_ch5",
     "name": "雜貨攤",
     "icon": "商",
     "x": 820,
     "y": 700,
     "talk": {
      "shop": true
     }
    }
   ]
  },
  "windpass": {
   "name": "風笛驛",
   "bg": "bg_windpass",
   "npcs": [
    {
     "id": "dier",
     "name": "笛兒",
     "img": "dier",
     "x": 760,
     "y": 1150,
     "h": 440,
     "talk": {
      "rotate": [
       "npc_dier_1",
       "npc_dier_2",
       "npc_dier_3"
      ]
     }
    },
    {
     "id": "suyao_ch6",
     "name": "蘇瑤",
     "img": "suyao",
     "x": 250,
     "y": 1120,
     "h": 380,
     "talk": {
      "story": "npc_suyao_ch6"
     }
    },
    {
     "id": "healer_ch6",
     "name": "藥鋪",
     "icon": "藥",
     "x": 300,
     "y": 700,
     "talk": {
      "heal": "npc_healer"
     }
    },
    {
     "id": "shop_ch6",
     "name": "雜貨攤",
     "icon": "商",
     "x": 820,
     "y": 700,
     "talk": {
      "shop": true
     }
    }
   ]
  },
  "blackmarket": {
   "name": "黑市",
   "bg": "bg_blackmarket",
   "npcs": [
    {
     "id": "aqi",
     "name": "阿七",
     "img": "aqi",
     "x": 760,
     "y": 1150,
     "h": 440,
     "talk": {
      "rotate": [
       "npc_aqi_1",
       "npc_aqi_2",
       "npc_aqi_3"
      ]
     }
    },
    {
     "id": "suyao_ch7",
     "name": "蘇瑤",
     "img": "suyao",
     "x": 250,
     "y": 1120,
     "h": 380,
     "talk": {
      "story": "npc_suyao_ch7"
     }
    },
    {
     "id": "healer_ch7",
     "name": "藥鋪",
     "icon": "藥",
     "x": 300,
     "y": 700,
     "talk": {
      "heal": "npc_healer"
     }
    },
    {
     "id": "shop_ch7",
     "name": "雜貨攤",
     "icon": "商",
     "x": 820,
     "y": 700,
     "talk": {
      "shop": true
     }
    }
   ]
  },
  "ruincamp": {
   "name": "遺跡營地",
   "bg": "bg_ruincamp",
   "npcs": [
    {
     "id": "shiqing",
     "name": "石晴",
     "img": "shiqing",
     "x": 760,
     "y": 1150,
     "h": 440,
     "talk": {
      "rotate": [
       "npc_shiqing_1",
       "npc_shiqing_2",
       "npc_shiqing_3"
      ]
     }
    },
    {
     "id": "suyao_ch8",
     "name": "蘇瑤",
     "img": "suyao",
     "x": 250,
     "y": 1120,
     "h": 380,
     "talk": {
      "story": "npc_suyao_ch8"
     }
    },
    {
     "id": "healer_ch8",
     "name": "藥鋪",
     "icon": "藥",
     "x": 300,
     "y": 700,
     "talk": {
      "heal": "npc_healer"
     }
    },
    {
     "id": "shop_ch8",
     "name": "雜貨攤",
     "icon": "商",
     "x": 820,
     "y": 700,
     "talk": {
      "shop": true
     }
    }
   ]
  },
  "starobs": {
   "name": "觀星台",
   "bg": "bg_starobs",
   "npcs": [
    {
     "id": "starelder",
     "name": "星老",
     "img": "starelder",
     "x": 760,
     "y": 1150,
     "h": 440,
     "talk": {
      "rotate": [
       "npc_starelder_1",
       "npc_starelder_2",
       "npc_starelder_3"
      ]
     }
    },
    {
     "id": "suyao_ch9",
     "name": "蘇瑤",
     "img": "suyao",
     "x": 250,
     "y": 1120,
     "h": 380,
     "talk": {
      "story": "npc_suyao_ch9"
     }
    },
    {
     "id": "healer_ch9",
     "name": "藥鋪",
     "icon": "藥",
     "x": 300,
     "y": 700,
     "talk": {
      "heal": "npc_healer"
     }
    },
    {
     "id": "shop_ch9",
     "name": "雜貨攤",
     "icon": "商",
     "x": 820,
     "y": 700,
     "talk": {
      "shop": true
     }
    }
   ]
  },
  "pillarbase": {
   "name": "天柱基座",
   "bg": "bg_pillarbase",
   "npcs": [
    {
     "id": "xiaozhu",
     "name": "小柱",
     "img": "xiaozhu",
     "x": 760,
     "y": 1150,
     "h": 440,
     "talk": {
      "rotate": [
       "npc_xiaozhu_1",
       "npc_xiaozhu_2",
       "npc_xiaozhu_3"
      ]
     }
    },
    {
     "id": "suyao_ch10",
     "name": "蘇瑤",
     "img": "suyao",
     "x": 250,
     "y": 1120,
     "h": 380,
     "talk": {
      "story": "npc_suyao_ch10"
     }
    },
    {
     "id": "healer_ch10",
     "name": "藥鋪",
     "icon": "藥",
     "x": 300,
     "y": 700,
     "talk": {
      "heal": "npc_healer"
     }
    },
    {
     "id": "shop_ch10",
     "name": "雜貨攤",
     "icon": "商",
     "x": 820,
     "y": 700,
     "talk": {
      "shop": true
     }
    }
   ]
  }
 },
 "CHAPTERS": [
  {
   "n": 3,
   "title": "第三回　鏡湖迷蹤",
   "hub": "village",
   "unlock": "village",
   "lockText": "完成第二回後開放",
   "travel": "前往映月村",
   "first": "m14",
   "last": "m19",
   "clearFlag": "ch3Clear",
   "ending": "ch3_ending",
   "intro": "ch3_intro",
   "introSeen": "ch3IntroSeen",
   "hubFirst": "ch3_hub_first",
   "hubSeen": "villageSeen",
   "areas": [
    {
     "id": "mirrorlake",
     "enter": "ch3_area_enter",
     "seen": "mirrorlakeSeen"
    }
   ],
   "boss": {
    "area": "mirrorlake",
    "name": "蝕鏡龜",
    "img": "blightmirror",
    "scenes": [
     "boss3_unlock",
     "boss3_before",
     "boss3_after"
    ],
    "unlockStory": "boss3_unlock",
    "before": "boss3_before",
    "after": "boss3_after",
    "label": "迎戰蝕鏡龜",
    "appear": "黑霧翻湧"
   },
   "summary": "雲舟靠上映月村外的鏡湖，湖面映出許多不存在的倒影，妖靈們看見自己的影子，就以為遇上敵人，集體在蘆葦間迷路打轉。擺渡少女阿漪帶著青禾繞過假岸，一隻隻安撫並收服迷路的妖靈。蘇瑤發現所有倒影都朝向湖心，那裡沉著第二塊天柱殘片，守護靈蝕鏡龜被黑霧困住，把倒影越撐越大。青禾請土屬妖靈築起堤岸，穩住湖水，淨化了牠，取得殘片。回程時錄錄發現，書頁上那行陌生字跡又多了一句，像在回應他們。船夫們說，下一站雲市正在辦大市集。",
   "hint": "阿漪：「老輩說，水怕土。要穩住鏡湖，就得先把湖岸堵牢，土屬的妖靈最拿手。」",
   "npcName": "阿漪",
   "npcRole": "映月村的擺渡少女",
   "npcPersonality": "活潑俐落、愛笑，說話像划槳一樣一下一下很有節奏，緊張時會哼小調。"
  },
  {
   "n": 4,
   "title": "第四回　雲市奇談",
   "hub": "market",
   "unlock": "market",
   "lockText": "完成第三回後開放",
   "travel": "前往雲市",
   "first": "m20",
   "last": "m25",
   "clearFlag": "ch4Clear",
   "ending": "ch4_ending",
   "intro": "ch4_intro",
   "introSeen": "ch4IntroSeen",
   "hubFirst": "ch4_hub_first",
   "hubSeen": "marketSeen",
   "areas": [
    {
     "id": "fogalley",
     "enter": "ch4_area_enter",
     "seen": "fogalleySeen"
    }
   ],
   "boss": {
    "area": "fogalley",
    "name": "蝕燈獅",
    "img": "blightlantern",
    "scenes": [
     "boss4_unlock",
     "boss4_before",
     "boss4_after"
    ],
    "unlockStory": "boss4_unlock",
    "before": "boss4_before",
    "after": "boss4_after",
    "label": "迎戰蝕燈獅",
    "appear": "黑霧翻湧"
   },
   "summary": "雲舟駛抵浮陸上最熱鬧的雲市，攤販叫賣聲此起彼落。青禾聽到一則傳聞：只要三隻妖靈同入一鼎，據說能煉出傳說妖靈，但沒人真的成功過。自稱小丹師的孩子丹丹熱心帶路，卻以開爐費為名騙走青禾所有靈石，原來是為了給生病的奶奶買藥。青禾哭笑不得，蘇瑤氣得想追，錄錄卻心軟了。霧市迴廊深處，守護市集燈火的蝕燈獅被黑霧染成焦黑，把燈籠燒得亂七八糟。眾人以水屬妖靈降下細雨，淨化了牠。丹丹偷偷放回一半靈石，並留下半張殘破丹方。",
   "hint": "丹丹：「燈獅脾氣火爆？嘿嘿，用水澆熄啊！這可是我免費送的建議，不收錢。」",
   "npcName": "丹丹",
   "npcRole": "自稱小丹師的雲市孩子",
   "npcPersonality": "機靈嘴甜、愛吹牛，被拆穿就會紅著臉結巴，其實心地很軟。"
  },
  {
   "n": 5,
   "title": "第五回　古方殘頁",
   "hub": "library",
   "unlock": "library",
   "lockText": "完成第四回後開放",
   "travel": "前往藏書閣",
   "first": "m26",
   "last": "m31",
   "clearFlag": "ch5Clear",
   "ending": "ch5_ending",
   "intro": "ch5_intro",
   "introSeen": "ch5IntroSeen",
   "hubFirst": "ch5_hub_first",
   "hubSeen": "librarySeen",
   "areas": [
    {
     "id": "scrollcave",
     "enter": "ch5_area_enter",
     "seen": "scrollcaveSeen"
    }
   ],
   "boss": {
    "area": "scrollcave",
    "name": "蝕卷藤",
    "img": "blightscroll",
    "scenes": [
     "boss5_unlock",
     "boss5_before",
     "boss5_after"
    ],
    "unlockStory": "boss5_unlock",
    "before": "boss5_before",
    "after": "boss5_after",
    "label": "迎戰蝕卷藤",
    "appear": "黑霧翻湧"
   },
   "summary": "丹丹留下的半張丹方，讓錄錄忽然想起一段過往：萬靈錄原本是兩部，另一部在很久以前被人取走了，它自己的記憶也因此缺了一角。青禾決定先找回所有遺失的古方。眾人來到藏書閣，館員墨老帶他們進入殘卷洞，洞裡堆滿受潮散落的古籍，書頁間還藏著迷路的妖靈。洞底的蝕卷藤把書頁纏成一團，黑霧讓牠誤把所有人當成偷書賊。青禾以金屬妖靈剪開藤蔓，淨化了牠，換回一頁完整古方。離開前，蘇瑤聽見遠方傳來一陣奇怪的笛聲，一遍又一遍。",
   "hint": "墨老：「書最怕什麼？怕蟲蛀怕藤纏，一把金屬小刀，就能把藤條剪得乾乾淨淨。」",
   "npcName": "墨老",
   "npcRole": "藏書閣的老館員",
   "npcPersonality": "慢條斯理、愛翻書，說話愛引經據典，最怕有人把書角折起來。"
  },
  {
   "n": 6,
   "title": "第六回　風笛山口",
   "hub": "windpass",
   "unlock": "windpass",
   "lockText": "完成第五回後開放",
   "travel": "前往風笛驛",
   "first": "m32",
   "last": "m37",
   "clearFlag": "ch6Clear",
   "ending": "ch6_ending",
   "intro": "ch6_intro",
   "introSeen": "ch6IntroSeen",
   "hubFirst": "ch6_hub_first",
   "hubSeen": "windpassSeen",
   "areas": [
    {
     "id": "windcanyon",
     "enter": "ch6_area_enter",
     "seen": "windcanyonSeen"
    }
   ],
   "boss": {
    "area": "windcanyon",
    "name": "蝕笛鷹",
    "img": "blighthawk",
    "scenes": [
     "boss6_unlock",
     "boss6_before",
     "boss6_after"
    ],
    "unlockStory": "boss6_unlock",
    "before": "boss6_before",
    "after": "boss6_after",
    "label": "迎戰蝕笛鷹",
    "appear": "黑霧翻湧"
   },
   "summary": "山口的風總是吹著同一首曲子，聽久了讓人心頭發悶。進入風笛驛，青禾遇見少女笛兒，她是隨身帶著竹笛的音律師，正為這首停不下來的曲子發愁。原來樂靈蝕笛鷹被黑霧困住，只會一遍遍吹同一段旋律求救。笛兒答應同行，教青禾用節拍安撫沿路的妖靈，一路在山口收服了好幾隻愛聽曲的妖靈。山口深處，青禾請火屬妖靈用暖暖的火光融化鐵灰色的羽翼，淨化了蝕笛鷹，終於吹完完整的曲子。笛兒加入了隊伍，並帶來消息：黑市正在偷賣假的築基丹。",
   "hint": "笛兒：「鐵灰色的羽翼最怕熱。用火光慢慢烘暖它，笛聲就會鬆開來。」",
   "npcName": "笛兒",
   "npcRole": "隨行的音律少女",
   "npcPersonality": "溫柔安靜卻很有主見，說話像哼歌，喜歡用音階形容心情。"
  },
  {
   "n": 7,
   "title": "第七回　黑市燈火",
   "hub": "blackmarket",
   "unlock": "blackmarket",
   "lockText": "完成第六回後開放",
   "travel": "前往黑市",
   "first": "m38",
   "last": "m43",
   "clearFlag": "ch7Clear",
   "ending": "ch7_ending",
   "intro": "ch7_intro",
   "introSeen": "ch7IntroSeen",
   "hubFirst": "ch7_hub_first",
   "hubSeen": "blackmarketSeen",
   "areas": [
    {
     "id": "lanternalley",
     "enter": "ch7_area_enter",
     "seen": "lanternalleySeen"
    }
   ],
   "boss": {
    "area": "lanternalley",
    "name": "蝕岩獒",
    "img": "blightmastiff",
    "scenes": [
     "boss7_unlock",
     "boss7_before",
     "boss7_after"
    ],
    "unlockStory": "boss7_unlock",
    "before": "boss7_before",
    "after": "boss7_after",
    "label": "迎戰蝕岩獒",
    "appear": "黑霧翻湧"
   },
   "summary": "笛兒帶來的消息把眾人引到黑市：入夜後燈籠一盞盞亮起，攤位上擺著顏色可疑的丹藥，卻掛著築基丹的招牌。情報販子阿七賣給他們一條線索：黑衣人的手下正在大量兜售偽造的築基丹。青禾與蘇瑤喬裝潛入，沿著燈火暗巷追查，收服了躲在雜物堆裡的妖靈。在暗巷盡頭，他們撞見一只霧氣翻湧的陶罈，才明白黑霧並非意外，而是被人養出來的。守罈的蝕岩獒狂化撲來，青禾請木屬妖靈以根鬚纏住牠，淨化了牠。罈底的帳冊上，寫著一個地點：天柱底端。",
   "hint": "阿七：「石頭狗啊？嘿，這種一身土味的東西，最怕草木的根鬚。免費送你，下回再收錢。」",
   "npcName": "阿七",
   "npcRole": "黑市的情報販子",
   "npcPersonality": "油嘴滑舌、見錢眼開，但收了錢就守信用，說話愛壓低聲音，句尾愛加「嘿」。"
  },
  {
   "n": 8,
   "title": "第八回　天柱遺跡",
   "hub": "ruincamp",
   "unlock": "ruincamp",
   "lockText": "完成第七回後開放",
   "travel": "前往遺跡營地",
   "first": "m44",
   "last": "m49",
   "clearFlag": "ch8Clear",
   "ending": "ch8_ending",
   "intro": "ch8_intro",
   "introSeen": "ch8IntroSeen",
   "hubFirst": "ch8_hub_first",
   "hubSeen": "ruincampSeen",
   "areas": [
    {
     "id": "pillarruins",
     "enter": "ch8_area_enter",
     "seen": "pillarruinsSeen"
    }
   ],
   "boss": {
    "area": "pillarruins",
    "name": "蝕根衛",
    "img": "blightroot",
    "scenes": [
     "boss8_unlock",
     "boss8_before",
     "boss8_after"
    ],
    "unlockStory": "boss8_unlock",
    "before": "boss8_before",
    "after": "boss8_after",
    "label": "迎戰蝕根衛",
    "appear": "黑霧翻湧"
   },
   "summary": "帳冊上的地點把大家帶到天柱底端。遺跡營地裡，考古學者石晴正對著半截斷柱發愁，她告訴青禾，這根天柱並不是被折斷的，斷面光滑得像被切走的蛋糕，原來有一截被人取走了。眾人進入天柱遺跡，在倒塌的石階與古老壁畫間收服了守遺跡的妖靈。壁畫裡的圖案喚醒了錄錄的記憶，拼出了一半的過去。遺跡深處，守護斷口的蝕根衛被黑霧染成巨大根鬚，青禾以金屬妖靈砍斷根鬚，淨化了牠。出口的石壁上，有人以溫和的字跡留下一句話：觀星台見。",
   "hint": "石晴：「這種纏人的老根，只怕鋒利的東西。刀、斧、鐵片，什麼金屬都行！」",
   "npcName": "石晴",
   "npcRole": "遺跡營地的考古學者",
   "npcPersonality": "熱情專注、一說到古蹟就停不下來，會突然蹲下用刷子刷地。"
  },
  {
   "n": 9,
   "title": "第九回　兩書相遇",
   "hub": "starobs",
   "unlock": "starobs",
   "lockText": "完成第八回後開放",
   "travel": "前往觀星台",
   "first": "m50",
   "last": "m55",
   "clearFlag": "ch9Clear",
   "ending": "ch9_ending",
   "intro": "ch9_intro",
   "introSeen": "ch9IntroSeen",
   "hubFirst": "ch9_hub_first",
   "hubSeen": "starobsSeen",
   "areas": [
    {
     "id": "starsea",
     "enter": "ch9_area_enter",
     "seen": "starseaSeen"
    }
   ],
   "boss": {
    "area": "starsea",
    "name": "影潮鯨",
    "img": "shadetide",
    "scenes": [
     "boss9_unlock",
     "boss9_before",
     "boss9_after"
    ],
    "unlockStory": "boss9_unlock",
    "before": "boss9_before",
    "after": "boss9_after",
    "label": "迎戰影潮鯨",
    "appear": "黑霧翻湧"
   },
   "summary": "遺跡石壁上的字跡指引眾人登上觀星台。星老指著滿天星斗說，今夜是兩書最容易感應的日子。黑衣人早已等在台上，溫和地亮出另一部萬靈錄，提議青禾合書：兩書合一，就能補全所有記憶。錄錄第一次沉默，兩部書在空氣中互相感應，嗡嗡共鳴。青禾必須在信任與保護錄錄之間做出選擇。他拒絕了。黑衣人微微一笑，放出自己的妖靈影潮鯨，阻止他們離開。青禾請土屬妖靈築起堤岸，淨化了牠，帶著錄錄走出觀星台。黑衣人只留下一句話：天柱之巔，等你們來。",
   "hint": "星老：「水象星辰最怕大地呢。把腳下的地踩穩，潮水就會乖乖退去。」",
   "npcName": "星老",
   "npcRole": "觀星台的守星人",
   "npcPersonality": "慈祥又神祕，說話像在念星象，句尾愛加「呢」，其實很怕黑。"
  },
  {
   "n": 10,
   "title": "第十回　天柱重立",
   "hub": "pillarbase",
   "unlock": "pillarbase",
   "lockText": "完成第九回後開放",
   "travel": "前往天柱基座",
   "first": "m56",
   "last": "m61",
   "clearFlag": "ch10Clear",
   "ending": "ch10_ending",
   "intro": "ch10_intro",
   "introSeen": "ch10IntroSeen",
   "hubFirst": "ch10_hub_first",
   "hubSeen": "pillarbaseSeen",
   "areas": [
    {
     "id": "skysummit",
     "enter": "ch10_area_enter",
     "seen": "skysummitSeen"
    }
   ],
   "boss": {
    "area": "skysummit",
    "name": "黑霧之核",
    "img": "mistcore",
    "scenes": [
     "boss10_unlock",
     "boss10_before",
     "boss10_after"
    ],
    "unlockStory": "boss10_unlock",
    "before": "boss10_before",
    "after": "boss10_after",
    "label": "迎戰黑霧之核",
    "appear": "黑霧翻湧"
   },
   "summary": "登上天柱之巔，眾人把一路收服的妖靈之力，匯聚到手中的天柱殘片。黑衣人現身，原來他用黑霧養出了黑霧之核，想以它重寫天柱。核心化成巨大的火焰，每一次跳動都讓靈脈顫抖。青禾與妖靈、蘇瑤、笛兒、錄錄並肩，請水屬妖靈降下清涼的雨，淨化了黑霧之核。殘片飛回天柱斷口，一道光柱貫穿天地，浮陸輕輕靠攏，只是天柱並未完全復原。黑衣人退場前微笑著留下一句話：第一根，只是第一根。青禾握緊書頁，知道旅程才剛開始。結尾，錄錄以最溫柔的聲音說：宿主，辛苦了。",
   "hint": "小柱：「那團火，其實很怕水……下一場雨，就能讓它安靜下來。」",
   "npcName": "小柱",
   "npcRole": "天柱基座的守靈童子",
   "npcPersonality": "天真好奇、笑聲像風鈴，說話愛重複最後兩個字，非常期待天柱重新立起。"
  }
 ],
 "SPEAKERS": {
  "ayi": [
   "阿漪",
   "ayi"
  ],
  "dandan": [
   "丹丹",
   "dandan"
  ],
  "moelder": [
   "墨老",
   "moelder"
  ],
  "dier": [
   "笛兒",
   "dier"
  ],
  "aqi": [
   "阿七",
   "aqi"
  ],
  "shiqing": [
   "石晴",
   "shiqing"
  ],
  "starelder": [
   "星老",
   "starelder"
  ],
  "xiaozhu": [
   "小柱",
   "xiaozhu"
  ]
 },
 "ITEMS": {
  "jindanfruit": {
   "id": "jindanfruit",
   "name": "結丹靈果",
   "kind": "key",
   "value": 0,
   "price": 0,
   "desc": "築基後期圓滿後服下，凝結金丹。"
  },
  "yuanyingdew": {
   "id": "yuanyingdew",
   "name": "元嬰仙露",
   "kind": "key",
   "value": 0,
   "price": 0,
   "desc": "金丹後期圓滿後服下，孕育元嬰。"
  },
  "huashenlotus": {
   "id": "huashenlotus",
   "name": "化神蓮",
   "kind": "key",
   "value": 0,
   "price": 0,
   "desc": "元嬰後期圓滿後服下，化神歸一。"
  }
 }
};
