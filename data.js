// ============================================================
// CURRICULUM — 10 progressive units
// Card fields: id, korean, meaning, romanization, type, hint?
// ============================================================

const UNITS = [
  // ============================================================
  // UNIT 0 — Consonnes (자음)
  // ============================================================
  {
    id: "consonants",
    title: "자음 — Consonnes",
    emoji: "🔤",
    subtitle: "Les 14 consonnes de base du Hangul",
    unlockThreshold: 0,
    cards: [
      { id: "c_g",  korean: "ㄱ", meaning: "g / k",      romanization: "g/k",  type: "consonant", hint: "Comme 'g' dans 'gâteau'" },
      { id: "c_n",  korean: "ㄴ", meaning: "n",           romanization: "n",    type: "consonant", hint: "Comme 'n' dans 'nuit'" },
      { id: "c_d",  korean: "ㄷ", meaning: "d / t",      romanization: "d/t",  type: "consonant", hint: "Comme 'd' dans 'doux'" },
      { id: "c_r",  korean: "ㄹ", meaning: "r / l",      romanization: "r/l",  type: "consonant", hint: "Entre 'r' et 'l'" },
      { id: "c_m",  korean: "ㅁ", meaning: "m",           romanization: "m",    type: "consonant", hint: "Comme 'm' dans 'mer'" },
      { id: "c_b",  korean: "ㅂ", meaning: "b / p",      romanization: "b/p",  type: "consonant", hint: "Comme 'b' dans 'bateau'" },
      { id: "c_s",  korean: "ㅅ", meaning: "s",           romanization: "s",    type: "consonant", hint: "Comme 's' dans 'soleil'" },
      { id: "c_ng", korean: "ㅇ", meaning: "muet / ng",  romanization: "-/ng", type: "consonant", hint: "Muet en début, 'ng' en fin de syllabe" },
      { id: "c_j",  korean: "ㅈ", meaning: "j",           romanization: "j",    type: "consonant", hint: "Comme 'j' dans 'jardin'" },
      { id: "c_ch", korean: "ㅊ", meaning: "ch",          romanization: "ch",   type: "consonant", hint: "Comme 'tch' dans 'tchèque'" },
      { id: "c_k",  korean: "ㅋ", meaning: "k (aspiré)", romanization: "k",    type: "consonant", hint: "Comme 'k' dans 'karaté'" },
      { id: "c_t",  korean: "ㅌ", meaning: "t (aspiré)", romanization: "t",    type: "consonant", hint: "Comme 't' dans 'toit'" },
      { id: "c_p",  korean: "ㅍ", meaning: "p (aspiré)", romanization: "p",    type: "consonant", hint: "Comme 'p' dans 'pain'" },
      { id: "c_h",  korean: "ㅎ", meaning: "h",           romanization: "h",    type: "consonant", hint: "Comme 'h' dans 'hiver'" },
    ]
  },

  // ============================================================
  // UNIT 1 — Voyelles (모음)
  // ============================================================
  {
    id: "vowels",
    title: "모음 — Voyelles",
    emoji: "🗣️",
    subtitle: "Les 10 voyelles de base du Hangul",
    unlockThreshold: 60,
    cards: [
      { id: "v_a",   korean: "ㅏ", meaning: "a",   romanization: "a",   type: "vowel", hint: "Comme 'a' dans 'patte'" },
      { id: "v_eo",  korean: "ㅓ", meaning: "eo",  romanization: "eo",  type: "vowel", hint: "Comme 'eu' dans 'peur'" },
      { id: "v_o",   korean: "ㅗ", meaning: "o",   romanization: "o",   type: "vowel", hint: "Comme 'o' dans 'beau'" },
      { id: "v_u",   korean: "ㅜ", meaning: "u",   romanization: "u",   type: "vowel", hint: "Comme 'ou' dans 'loup'" },
      { id: "v_eu",  korean: "ㅡ", meaning: "eu",  romanization: "eu",  type: "vowel", hint: "Comme 'u' dans 'lune'" },
      { id: "v_i",   korean: "ㅣ", meaning: "i",   romanization: "i",   type: "vowel", hint: "Comme 'i' dans 'île'" },
      { id: "v_ae",  korean: "ㅐ", meaning: "ae",  romanization: "ae",  type: "vowel", hint: "Comme 'è' dans 'fête'" },
      { id: "v_e",   korean: "ㅔ", meaning: "e",   romanization: "e",   type: "vowel", hint: "Comme 'é' dans 'été'" },
      { id: "v_ya",  korean: "ㅑ", meaning: "ya",  romanization: "ya",  type: "vowel", hint: "Comme 'ya' dans 'yaourt'" },
      { id: "v_yeo", korean: "ㅕ", meaning: "yeo", romanization: "yeo", type: "vowel", hint: "Comme 'yeu' dans 'yeux'" },
      { id: "v_yo",  korean: "ㅛ", meaning: "yo",  romanization: "yo",  type: "vowel", hint: "Comme 'yo' dans 'yogi'" },
      { id: "v_yu",  korean: "ㅠ", meaning: "yu",  romanization: "yu",  type: "vowel", hint: "Comme 'you' dans 'you'" },
    ]
  },

  // ============================================================
  // UNIT 2 — Salutations (인사)
  // ============================================================
  {
    id: "greetings",
    title: "인사 — Salutations",
    emoji: "👋",
    subtitle: "Les phrases essentielles pour commencer",
    unlockThreshold: 60,
    cards: [
      { id: "gr_hello_f",   korean: "안녕하세요",      romanization: "annyeonghaseyo",    meaning: "Bonjour (formel)",         type: "greeting" },
      { id: "gr_hello_i",   korean: "안녕",           romanization: "annyeong",          meaning: "Salut (informel)",          type: "greeting" },
      { id: "gr_thanks_f",  korean: "감사합니다",      romanization: "gamsahamnida",      meaning: "Merci (formel)",            type: "greeting" },
      { id: "gr_thanks_i",  korean: "고마워",          romanization: "gomawo",            meaning: "Merci (informel)",          type: "greeting" },
      { id: "gr_sorry_f",   korean: "죄송합니다",      romanization: "joesonghamnida",    meaning: "Je suis désolé(e) (formel)", type: "greeting" },
      { id: "gr_sorry_i",   korean: "미안해",          romanization: "mianhae",           meaning: "Désolé(e) (informel)",      type: "greeting" },
      { id: "gr_yes",       korean: "네",              romanization: "ne",                meaning: "Oui",                       type: "greeting" },
      { id: "gr_no",        korean: "아니요",          romanization: "aniyo",             meaning: "Non",                       type: "greeting" },
      { id: "gr_okay",      korean: "괜찮아요",        romanization: "gwaenchanayo",      meaning: "Ça va / C'est okay",        type: "greeting" },
      { id: "gr_nice",      korean: "반가워요",        romanization: "bangawoyo",         meaning: "Ravi(e) de vous rencontrer", type: "greeting" },
      { id: "gr_bye_go",    korean: "안녕히 가세요",   romanization: "annyeonghi gaseyo", meaning: "Au revoir (à celui qui part)", type: "greeting" },
      { id: "gr_bye_stay",  korean: "안녕히 계세요",   romanization: "annyeonghi gyeseyo", meaning: "Au revoir (à celui qui reste)", type: "greeting" },
    ]
  },

  // ============================================================
  // UNIT 3 — Chiffres (숫자)
  // ============================================================
  {
    id: "numbers",
    title: "숫자 — Chiffres",
    emoji: "🔢",
    subtitle: "Les nombres sino-coréens (dates, argent)",
    unlockThreshold: 60,
    cards: [
      { id: "n_1",    korean: "일",  romanization: "il",    meaning: "1",          type: "number" },
      { id: "n_2",    korean: "이",  romanization: "i",     meaning: "2",          type: "number" },
      { id: "n_3",    korean: "삼",  romanization: "sam",   meaning: "3",          type: "number" },
      { id: "n_4",    korean: "사",  romanization: "sa",    meaning: "4",          type: "number" },
      { id: "n_5",    korean: "오",  romanization: "o",     meaning: "5",          type: "number" },
      { id: "n_6",    korean: "육",  romanization: "yuk",   meaning: "6",          type: "number" },
      { id: "n_7",    korean: "칠",  romanization: "chil",  meaning: "7",          type: "number" },
      { id: "n_8",    korean: "팔",  romanization: "pal",   meaning: "8",          type: "number" },
      { id: "n_9",    korean: "구",  romanization: "gu",    meaning: "9",          type: "number" },
      { id: "n_10",   korean: "십",  romanization: "sip",   meaning: "10",         type: "number" },
      { id: "n_100",  korean: "백",  romanization: "baek",  meaning: "100",        type: "number" },
      { id: "n_1000", korean: "천",  romanization: "cheon", meaning: "1000",       type: "number" },
      { id: "n_h1",   korean: "하나", romanization: "hana",  meaning: "1 (natif)", type: "number" },
      { id: "n_h2",   korean: "둘",  romanization: "dul",   meaning: "2 (natif)", type: "number" },
      { id: "n_h3",   korean: "셋",  romanization: "set",   meaning: "3 (natif)", type: "number" },
    ]
  },

  // ============================================================
  // UNIT 4 — Jours & Temps (날짜)
  // ============================================================
  {
    id: "time",
    title: "날짜 — Jours & Temps",
    emoji: "📅",
    subtitle: "Les jours de la semaine et expressions temporelles",
    unlockThreshold: 60,
    cards: [
      { id: "t_today",  korean: "오늘",   romanization: "oneul",    meaning: "Aujourd'hui", type: "time" },
      { id: "t_yest",   korean: "어제",   romanization: "eoje",     meaning: "Hier",        type: "time" },
      { id: "t_tomor",  korean: "내일",   romanization: "naeil",    meaning: "Demain",      type: "time" },
      { id: "t_now",    korean: "지금",   romanization: "jigeum",   meaning: "Maintenant",  type: "time" },
      { id: "t_mon",    korean: "월요일", romanization: "woryoil",  meaning: "Lundi",       type: "time" },
      { id: "t_tue",    korean: "화요일", romanization: "hwayoil",  meaning: "Mardi",       type: "time" },
      { id: "t_wed",    korean: "수요일", romanization: "suyoil",   meaning: "Mercredi",    type: "time" },
      { id: "t_thu",    korean: "목요일", romanization: "mogyoil",  meaning: "Jeudi",       type: "time" },
      { id: "t_fri",    korean: "금요일", romanization: "geumyoil", meaning: "Vendredi",    type: "time" },
      { id: "t_sat",    korean: "토요일", romanization: "toyoil",   meaning: "Samedi",      type: "time" },
      { id: "t_sun",    korean: "일요일", romanization: "iryoil",   meaning: "Dimanche",    type: "time" },
    ]
  },

  // ============================================================
  // UNIT 5 — Nourriture (음식)
  // ============================================================
  {
    id: "food",
    title: "음식 — Nourriture",
    emoji: "🍚",
    subtitle: "Les aliments et boissons coréens",
    unlockThreshold: 60,
    cards: [
      { id: "f_rice",       korean: "밥",    romanization: "bap",       meaning: "Riz / Repas",        type: "food" },
      { id: "f_water",      korean: "물",    romanization: "mul",       meaning: "Eau",                type: "food" },
      { id: "f_kimchi",     korean: "김치",  romanization: "gimchi",    meaning: "Kimchi",             type: "food" },
      { id: "f_bibimbap",   korean: "비빔밥", romanization: "bibimbap",  meaning: "Bibimbap",           type: "food" },
      { id: "f_tteok",      korean: "떡볶이", romanization: "tteokbokki", meaning: "Tteokbokki (gâteaux de riz épicés)", type: "food" },
      { id: "f_ramen",      korean: "라면",  romanization: "ramyeon",   meaning: "Ramyeon (nouilles)",  type: "food" },
      { id: "f_chicken",    korean: "치킨",  romanization: "chikin",    meaning: "Poulet frit",        type: "food" },
      { id: "f_coffee",     korean: "커피",  romanization: "keopi",     meaning: "Café",               type: "food" },
      { id: "f_tea",        korean: "차",    romanization: "cha",       meaning: "Thé",                type: "food" },
      { id: "f_soju",       korean: "소주",  romanization: "soju",      meaning: "Soju (alcool coréen)", type: "food" },
      { id: "f_bread",      korean: "빵",    romanization: "ppang",     meaning: "Pain",               type: "food" },
      { id: "f_fruit",      korean: "과일",  romanization: "gwail",     meaning: "Fruit",              type: "food" },
    ]
  },

  // ============================================================
  // UNIT 6 — Famille (가족)
  // ============================================================
  {
    id: "family",
    title: "가족 — Famille",
    emoji: "👨‍👩‍👧",
    subtitle: "Les membres de la famille",
    unlockThreshold: 60,
    cards: [
      { id: "fam_mom",    korean: "엄마",   romanization: "eomma",     meaning: "Maman (informel)",             type: "family" },
      { id: "fam_dad",    korean: "아빠",   romanization: "appa",      meaning: "Papa (informel)",              type: "family" },
      { id: "fam_mother", korean: "어머니", romanization: "eomeoni",   meaning: "Mère (formel)",                type: "family" },
      { id: "fam_father", korean: "아버지", romanization: "abeoji",    meaning: "Père (formel)",                type: "family" },
      { id: "fam_ob_f",   korean: "오빠",   romanization: "oppa",      meaning: "Grand frère (dit par une femme)", type: "family" },
      { id: "fam_ob_m",   korean: "형",     romanization: "hyeong",    meaning: "Grand frère (dit par un homme)", type: "family" },
      { id: "fam_os_f",   korean: "언니",   romanization: "eonni",     meaning: "Grande sœur (dit par une femme)", type: "family" },
      { id: "fam_os_m",   korean: "누나",   romanization: "nuna",      meaning: "Grande sœur (dit par un homme)", type: "family" },
      { id: "fam_sib",    korean: "동생",   romanization: "dongsaeng", meaning: "Petit(e) frère/sœur",          type: "family" },
      { id: "fam_gma",    korean: "할머니", romanization: "halmeoni",  meaning: "Grand-mère",                   type: "family" },
      { id: "fam_gpa",    korean: "할아버지", romanization: "harabeoji", meaning: "Grand-père",                  type: "family" },
      { id: "fam_friend", korean: "친구",   romanization: "chingu",    meaning: "Ami(e)",                       type: "family" },
    ]
  },

  // ============================================================
  // UNIT 7 — Verbes (동사)
  // ============================================================
  {
    id: "verbs",
    title: "동사 — Verbes",
    emoji: "🏃",
    subtitle: "Les verbes d'action essentiels",
    unlockThreshold: 60,
    cards: [
      { id: "vb_go",     korean: "가다",   romanization: "gada",     meaning: "Aller",       type: "verb" },
      { id: "vb_come",   korean: "오다",   romanization: "oda",      meaning: "Venir",       type: "verb" },
      { id: "vb_eat",    korean: "먹다",   romanization: "meokda",   meaning: "Manger",      type: "verb" },
      { id: "vb_drink",  korean: "마시다", romanization: "masida",   meaning: "Boire",       type: "verb" },
      { id: "vb_sleep",  korean: "자다",   romanization: "jada",     meaning: "Dormir",      type: "verb" },
      { id: "vb_study",  korean: "공부하다", romanization: "gongbuhada", meaning: "Étudier", type: "verb" },
      { id: "vb_work",   korean: "일하다", romanization: "ilhada",   meaning: "Travailler",  type: "verb" },
      { id: "vb_see",    korean: "보다",   romanization: "boda",     meaning: "Voir / Regarder", type: "verb" },
      { id: "vb_listen", korean: "듣다",   romanization: "deutda",   meaning: "Écouter",     type: "verb" },
      { id: "vb_speak",  korean: "말하다", romanization: "malhada",  meaning: "Parler",      type: "verb" },
      { id: "vb_read",   korean: "읽다",   romanization: "ikda",     meaning: "Lire",        type: "verb" },
      { id: "vb_write",  korean: "쓰다",   romanization: "sseuda",   meaning: "Écrire",      type: "verb" },
      { id: "vb_buy",    korean: "사다",   romanization: "sada",     meaning: "Acheter",     type: "verb" },
      { id: "vb_know",   korean: "알다",   romanization: "alda",     meaning: "Savoir",      type: "verb" },
      { id: "vb_want",   korean: "원하다", romanization: "wonhada",  meaning: "Vouloir",     type: "verb" },
    ]
  },

  // ============================================================
  // UNIT 8 — Couleurs & Adjectifs (색상)
  // ============================================================
  {
    id: "colors",
    title: "색상 — Couleurs",
    emoji: "🎨",
    subtitle: "Couleurs et adjectifs de base",
    unlockThreshold: 60,
    cards: [
      { id: "col_red",    korean: "빨간색", romanization: "ppalgan-saek", meaning: "Rouge",      type: "color" },
      { id: "col_blue",   korean: "파란색", romanization: "paran-saek",   meaning: "Bleu",       type: "color" },
      { id: "col_green",  korean: "초록색", romanization: "chorok-saek",  meaning: "Vert",       type: "color" },
      { id: "col_yellow", korean: "노란색", romanization: "noran-saek",   meaning: "Jaune",      type: "color" },
      { id: "col_white",  korean: "흰색",   romanization: "huin-saek",    meaning: "Blanc",      type: "color" },
      { id: "col_black",  korean: "검은색", romanization: "geomeum-saek", meaning: "Noir",       type: "color" },
      { id: "col_orange", korean: "주황색", romanization: "juhwang-saek", meaning: "Orange",     type: "color" },
      { id: "col_purple", korean: "보라색", romanization: "bora-saek",    meaning: "Violet",     type: "color" },
      { id: "adj_big",    korean: "크다",   romanization: "keuda",         meaning: "Grand",      type: "adjective" },
      { id: "adj_small",  korean: "작다",   romanization: "jakda",         meaning: "Petit",      type: "adjective" },
      { id: "adj_good",   korean: "좋다",   romanization: "jota",          meaning: "Bon / Bien", type: "adjective" },
      { id: "adj_bad",    korean: "나쁘다", romanization: "nappeuda",      meaning: "Mauvais",    type: "adjective" },
    ]
  },

  // ============================================================
  // UNIT 9 — Lieux (장소)
  // ============================================================
  {
    id: "places",
    title: "장소 — Lieux",
    emoji: "🗺️",
    subtitle: "Les lieux et expressions de lieu",
    unlockThreshold: 60,
    cards: [
      { id: "pl_house",  korean: "집",    romanization: "jip",        meaning: "Maison",          type: "place" },
      { id: "pl_school", korean: "학교",  romanization: "hakgyo",     meaning: "École",           type: "place" },
      { id: "pl_work",   korean: "회사",  romanization: "hoesa",      meaning: "Entreprise",      type: "place" },
      { id: "pl_hosp",   korean: "병원",  romanization: "byeongwon",  meaning: "Hôpital",         type: "place" },
      { id: "pl_rest",   korean: "식당",  romanization: "sikdang",    meaning: "Restaurant",      type: "place" },
      { id: "pl_store",  korean: "가게",  romanization: "gage",       meaning: "Boutique",        type: "place" },
      { id: "pl_bank",   korean: "은행",  romanization: "eunhaeng",   meaning: "Banque",          type: "place" },
      { id: "pl_stat",   korean: "역",    romanization: "yeok",       meaning: "Gare / Station",  type: "place" },
      { id: "pl_air",    korean: "공항",  romanization: "gonghang",   meaning: "Aéroport",        type: "place" },
      { id: "pl_here",   korean: "여기",  romanization: "yeogi",      meaning: "Ici",             type: "place" },
      { id: "pl_there",  korean: "거기",  romanization: "geogi",      meaning: "Là-bas",          type: "place" },
      { id: "pl_where",  korean: "어디",  romanization: "eodi",       meaning: "Où",              type: "place" },
    ]
  },
];

// Flat map of all cards for distractor selection
const ALL_CARDS = UNITS.flatMap(u => u.cards);
