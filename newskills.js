// 新しい7系統のスキル（名前・種類だけ。まだ仕組みにはつないでいない。見本でアイコンとカードを確かめる）
export const NEW_SKILL_ROADS = [
 {
  "name": "血",
  "skills": [
   {
    "id": "kekki",
    "name": "血気",
    "kind": "入口"
   },
   {
    "id": "bloodshot",
    "name": "血弾",
    "kind": "目覚め"
   },
   {
    "id": "bloodspear",
    "name": "血の槍",
    "kind": "分岐"
   },
   {
    "id": "splatter",
    "name": "血しぶき",
    "kind": "分岐"
   },
   {
    "id": "circulate",
    "name": "血の巡り",
    "kind": "両立"
   },
   {
    "id": "bloodstorm",
    "name": "鮮血の嵐",
    "kind": "奥義"
   },
   {
    "id": "donate",
    "name": "献血",
    "kind": "目覚め"
   },
   {
    "id": "thickblood",
    "name": "濃い血",
    "kind": "分岐"
   },
   {
    "id": "kin",
    "name": "血族",
    "kind": "分岐"
   },
   {
    "id": "redglow",
    "name": "赤い光",
    "kind": "両立"
   },
   {
    "id": "bloodking",
    "name": "血の王",
    "kind": "奥義"
   },
   {
    "id": "frenzy",
    "name": "狂化",
    "kind": "目覚め"
   },
   {
    "id": "redeye",
    "name": "紅眼",
    "kind": "分岐"
   },
   {
    "id": "rage",
    "name": "激昂",
    "kind": "分岐"
   },
   {
    "id": "painmem",
    "name": "痛みの記憶",
    "kind": "両立"
   },
   {
    "id": "shura",
    "name": "修羅",
    "kind": "奥義"
   }
  ],
  "id": "blood"
 },
 {
  "name": "傀儡",
  "skills": [
   {
    "id": "puppet",
    "name": "傀儡",
    "kind": "入口"
   },
   {
    "id": "dominate",
    "name": "支配",
    "kind": "目覚め"
   },
   {
    "id": "crowd",
    "name": "群衆",
    "kind": "分岐"
   },
   {
    "id": "elitepup",
    "name": "精鋭",
    "kind": "分岐"
   },
   {
    "id": "meatwall",
    "name": "肉の壁",
    "kind": "両立"
   },
   {
    "id": "hyakki",
    "name": "百鬼夜行",
    "kind": "奥義"
   },
   {
    "id": "reborn",
    "name": "転生",
    "kind": "目覚め"
   },
   {
    "id": "ram",
    "name": "体当たり",
    "kind": "分岐"
   },
   {
    "id": "assimilate",
    "name": "同化",
    "kind": "分岐"
   },
   {
    "id": "memorial",
    "name": "供養",
    "kind": "両立"
   },
   {
    "id": "samsara",
    "name": "輪廻転生",
    "kind": "奥義"
   },
   {
    "id": "bind",
    "name": "呪縛",
    "kind": "目覚め"
   },
   {
    "id": "strings",
    "name": "操り糸",
    "kind": "分岐"
   },
   {
    "id": "tiethread",
    "name": "縛り糸",
    "kind": "分岐"
   },
   {
    "id": "spindle",
    "name": "糸車",
    "kind": "両立"
   },
   {
    "id": "puppeteer",
    "name": "大傀儡師",
    "kind": "奥義"
   }
  ],
  "id": "puppet"
 },
 {
  "name": "時",
  "skills": [
   {
    "id": "quicken",
    "name": "早回し",
    "kind": "入口"
   },
   {
    "id": "echo",
    "name": "残響",
    "kind": "目覚め"
   },
   {
    "id": "multiecho",
    "name": "多重残響",
    "kind": "分岐"
   },
   {
    "id": "timelag",
    "name": "時差",
    "kind": "分岐"
   },
   {
    "id": "memory",
    "name": "記憶",
    "kind": "両立"
   },
   {
    "id": "rebirth",
    "name": "輪廻",
    "kind": "奥義"
   },
   {
    "id": "instant",
    "name": "刹那",
    "kind": "目覚め"
   },
   {
    "id": "firstmove",
    "name": "先手",
    "kind": "分岐"
   },
   {
    "id": "sweep",
    "name": "一掃",
    "kind": "分岐"
   },
   {
    "id": "silence",
    "name": "静寂",
    "kind": "両立"
   },
   {
    "id": "flashkill",
    "name": "瞬殺",
    "kind": "奥義"
   },
   {
    "id": "aging",
    "name": "老化",
    "kind": "目覚め"
   },
   {
    "id": "weather",
    "name": "風化",
    "kind": "分岐"
   },
   {
    "id": "timeweight",
    "name": "時の重み",
    "kind": "分岐"
   },
   {
    "id": "lifespan",
    "name": "寿命",
    "kind": "両立"
   },
   {
    "id": "demise",
    "name": "終焉",
    "kind": "奥義"
   }
  ],
  "id": "time"
 },
 {
  "name": "運",
  "skills": [
   {
    "id": "dice",
    "name": "サイコロ",
    "kind": "入口"
   },
   {
    "id": "roulette",
    "name": "ルーレット",
    "kind": "目覚め"
   },
   {
    "id": "aimspot",
    "name": "狙い目",
    "kind": "分岐"
   },
   {
    "id": "streak",
    "name": "連続当たり",
    "kind": "分岐"
   },
   {
    "id": "nomiss",
    "name": "外れなし",
    "kind": "両立"
   },
   {
    "id": "allwin",
    "name": "全部当たり",
    "kind": "奥義"
   },
   {
    "id": "lottery",
    "name": "くじ",
    "kind": "目覚め"
   },
   {
    "id": "fukubiki",
    "name": "福引き",
    "kind": "分岐"
   },
   {
    "id": "firstprize",
    "name": "一等賞",
    "kind": "分岐"
   },
   {
    "id": "consolation",
    "name": "残念賞",
    "kind": "両立"
   },
   {
    "id": "jackpot",
    "name": "宝くじ",
    "kind": "奥義"
   },
   {
    "id": "fatewheel",
    "name": "運命の輪",
    "kind": "目覚め"
   },
   {
    "id": "lucky",
    "name": "当たり分身",
    "kind": "分岐"
   },
   {
    "id": "whim",
    "name": "気まぐれ",
    "kind": "分岐"
   },
   {
    "id": "luckchain",
    "name": "幸運の連鎖",
    "kind": "両立"
   },
   {
    "id": "heavenluck",
    "name": "天運",
    "kind": "奥義"
   }
  ],
  "id": "luck"
 },
 {
  "name": "絆",
  "skills": [
   {
    "id": "lingering",
    "name": "名残",
    "kind": "入口"
   },
   {
    "id": "inherit",
    "name": "継承",
    "kind": "目覚め"
   },
   {
    "id": "lineage",
    "name": "血統",
    "kind": "分岐"
   },
   {
    "id": "lastwill",
    "name": "遺志",
    "kind": "分岐"
   },
   {
    "id": "familytree",
    "name": "家系図",
    "kind": "両立"
   },
   {
    "id": "eternity",
    "name": "永劫",
    "kind": "奥義"
   },
   {
    "id": "nestle",
    "name": "寄り添い",
    "kind": "目覚め"
   },
   {
    "id": "reins",
    "name": "手綱",
    "kind": "分岐"
   },
   {
    "id": "cover",
    "name": "肩代わり",
    "kind": "分岐"
   },
   {
    "id": "cheer",
    "name": "励まし",
    "kind": "両立"
   },
   {
    "id": "oneness",
    "name": "一心同体",
    "kind": "奥義"
   },
   {
    "id": "merge",
    "name": "合体",
    "kind": "目覚め"
   },
   {
    "id": "splitart",
    "name": "分身術",
    "kind": "分岐"
   },
   {
    "id": "stackshot",
    "name": "重ね撃ち",
    "kind": "分岐"
   },
   {
    "id": "harmony",
    "name": "融和",
    "kind": "両立"
   },
   {
    "id": "megamerge",
    "name": "大合体",
    "kind": "奥義"
   }
  ],
  "id": "bond"
 },
 {
  "name": "守",
  "skills": [
   {
    "id": "ironbody",
    "name": "鉄の体",
    "kind": "入口"
   },
   {
    "id": "heavyarmor",
    "name": "重装",
    "kind": "目覚め"
   },
   {
    "id": "guardstance",
    "name": "盾の構え",
    "kind": "分岐"
   },
   {
    "id": "armorweight",
    "name": "鎧の重み",
    "kind": "分岐"
   },
   {
    "id": "steelwill",
    "name": "鋼の意志",
    "kind": "両立"
   },
   {
    "id": "fortbody",
    "name": "要塞の身",
    "kind": "奥義"
   },
   {
    "id": "grit",
    "name": "粘り",
    "kind": "目覚め"
   },
   {
    "id": "holdout",
    "name": "踏ん張り",
    "kind": "分岐"
   },
   {
    "id": "adversity",
    "name": "逆境",
    "kind": "分岐"
   },
   {
    "id": "rally",
    "name": "立て直し",
    "kind": "両立"
   },
   {
    "id": "irongrit",
    "name": "鉄壁の粘り",
    "kind": "奥義"
   },
   {
    "id": "unmoving",
    "name": "不動",
    "kind": "目覚め"
   },
   {
    "id": "stance",
    "name": "構え",
    "kind": "分岐"
   },
   {
    "id": "earth",
    "name": "大地の力",
    "kind": "分岐"
   },
   {
    "id": "settle",
    "name": "腰を据える",
    "kind": "両立"
   },
   {
    "id": "citadel",
    "name": "金城鉄壁",
    "kind": "奥義"
   }
  ],
  "id": "guard"
 },
 {
  "name": "育成",
  "skills": [
   {
    "id": "veteran",
    "name": "古株",
    "kind": "入口"
   },
   {
    "id": "bigtree",
    "name": "大樹",
    "kind": "目覚め"
   },
   {
    "id": "rings",
    "name": "年輪",
    "kind": "分岐"
   },
   {
    "id": "sunbeam",
    "name": "木漏れ日",
    "kind": "分岐"
   },
   {
    "id": "harvestfruit",
    "name": "実り",
    "kind": "両立"
   },
   {
    "id": "worldtree",
    "name": "世界樹",
    "kind": "奥義"
   },
   {
    "id": "exp",
    "name": "経験",
    "kind": "目覚め"
   },
   {
    "id": "mentor",
    "name": "師弟",
    "kind": "分岐"
   },
   {
    "id": "mastery",
    "name": "熟練",
    "kind": "分岐"
   },
   {
    "id": "showtime",
    "name": "見せ場",
    "kind": "両立"
   },
   {
    "id": "master",
    "name": "達人",
    "kind": "奥義"
   },
   {
    "id": "sprout",
    "name": "芽吹き",
    "kind": "目覚め"
   },
   {
    "id": "sapling",
    "name": "若木",
    "kind": "分岐"
   },
   {
    "id": "bloom",
    "name": "満開",
    "kind": "分岐"
   },
   {
    "id": "water",
    "name": "水やり",
    "kind": "両立"
   },
   {
    "id": "fullbloom",
    "name": "花盛り",
    "kind": "奥義"
   }
  ],
  "id": "grow"
 }
];

// 見本カード用の短い説明（入口・型1の目覚め・型1の奥義）
export const NEW_SKILL_DESC = {
 "kekki": "HPが減っているほど、分身の攻撃力が上がる",
 "bloodshot": "3秒ごとにHPを少し使い、強い血の弾を撃つ",
 "bloodstorm": "HPが半分以下の間、0.5秒ごとに血弾を撃つ",
 "puppet": "倒した敵が10%で味方の傀儡になり、8秒間ほかの敵に体当たり",
 "dominate": "傀儡が、元の戦い方（撃つ・突進など）で戦う",
 "hyakki": "15秒ごとに、一番強い敵3体（ボス以外）が5秒間傀儡になる",
 "quicken": "フェーズが進んだ時間に応じて、分身の撃つ速さが上がる（最大+30%）",
 "echo": "分身の弾が1秒後、同じ場所からもう一度撃たれる（半分の威力）",
 "rebirth": "倒した敵の30%が戻ってくる。戻った敵を倒すとかけら2倍",
 "dice": "10秒ごとにサイコロを振り、出目×5%だけ10秒間 攻撃力が上がる",
 "roulette": "15秒ごとに回り、止まった力（雷・氷・毒など）が10秒続く",
 "allwin": "30秒ごとに、ルーレットの全部の力が5秒同時に出る",
 "lingering": "押し出されて消えた分身が、5秒その場に影として残って撃つ",
 "inherit": "押し出された分身の攻撃力の20%が、新しい分身に受け継がれる",
 "eternity": "受け継ぎの上限が +100% から +200% になる",
 "ironbody": "受けるダメージ −5%（Lvごとに −3%）",
 "heavyarmor": "動きが10%遅くなる代わりに、受けるダメージ −20%",
 "fortbody": "重装の動きの遅さがなくなる",
 "veteran": "1フェーズ生き残るたびに、その分身の攻撃力 +10%（最大+50%）",
 "bigtree": "一番古い分身が、フェーズごとに強く・少し大きくなる",
 "worldtree": "大樹の近くの分身も、大樹と同じだけ強くなる"
};
