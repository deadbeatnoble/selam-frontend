import { Language } from "./i18n";
import type { AssessmentScores } from "./bookRecommendations";

export type ExperienceCategory = "resort" | "community" | "learning" | "wellness" | "culture";

export interface ExperiencePick {
  title: string;
  category: ExperienceCategory;
  location: string;
  description: string;
  reason: string;
  link?: string;
}

type RiskKey = "green" | "yellow" | "red";

const EXPERIENCE_POOLS: Record<Language, Record<RiskKey, ExperiencePick[]>> = {
  en: {
    green: [
      {
        title: "ALX Creativity Workshop",
        category: "learning",
        location: "Addis Ababa",
        description: "Hands-on sessions on creative thinking, storytelling, and self-expression.",
        reason: "A fun outlet when you're feeling steady and curious.",
        link: "https://www.alxafrica.com",
      },
      {
        title: "Entoto Park Nature Walk",
        category: "wellness",
        location: "Addis Ababa",
        description: "Fresh air, green trails, and calm views above the city.",
        reason: "Light movement and nature help maintain your balance.",
      },
      {
        title: "Fendika Cultural Evening",
        category: "culture",
        location: "Addis Ababa",
        description: "Live music, art, and community in a welcoming cultural space.",
        reason: "Connection and joy through shared culture.",
        link: "https://www.fendika.org",
      },
    ],
    yellow: [
      {
        title: "Kuriftu Resort & Spa",
        category: "resort",
        location: "Bishoftu (Lake Kuriftu)",
        description: "Lakeside retreat with spa treatments, calm water views, and restful weekends.",
        reason: "A gentle reset when stress or anxiety has been building.",
        link: "https://kuriftu.com",
      },
      {
        title: "ALX Public Speaking Lab",
        category: "learning",
        location: "Addis Ababa",
        description: "Supportive workshops to build confidence speaking in front of others.",
        reason: "Structured growth can ease social anxiety and self-doubt.",
        link: "https://www.alxafrica.com",
      },
      {
        title: "Community Yoga & Mindfulness",
        category: "wellness",
        location: "Addis Ababa",
        description: "Group sessions for breathwork, stretching, and quiet reflection.",
        reason: "Shared calm can make wellness feel less lonely.",
      },
      {
        title: "Unity Park Stroll & Reflection",
        category: "community",
        location: "Addis Ababa",
        description: "Open green space for walking, sitting, and unwinding at your own pace.",
        reason: "Low-pressure time outdoors when your mind feels crowded.",
      },
    ],
    red: [
      {
        title: "Kuriftu Entoto Mountain Retreat",
        category: "resort",
        location: "Addis Ababa (Entoto)",
        description: "Quiet mountain lodge with spa services and peaceful forest surroundings.",
        reason: "Rest and professional calm when you need to step away and breathe.",
        link: "https://kuriftu.com",
      },
      {
        title: "Kuriftu Lake Kuriftu Day Spa",
        category: "resort",
        location: "Bishoftu",
        description: "Short spa visits — massage, sauna, and lakeside quiet without a full trip.",
        reason: "Small acts of care matter when everything feels heavy.",
        link: "https://kuriftu.com",
      },
      {
        title: "ALX Peer Community Events",
        category: "community",
        location: "Addis Ababa",
        description: "Meetups on creativity, career growth, and building confidence with peers.",
        reason: "Belonging and purpose can help when isolation feels loud.",
        link: "https://www.alxafrica.com",
      },
      {
        title: "Volunteer Morning (Red Cross / Local NGO)",
        category: "community",
        location: "Addis Ababa",
        description: "Short volunteer shifts that connect you to others and small wins.",
        reason: "Gentle structure and meaning on hard days — only if you have the energy.",
      },
    ],
  },
  am: {
    green: [
      {
        title: "ALX የፈጠራ ወርክሾፕ",
        category: "learning",
        location: "አዲስ አበባ",
        description: "ስለ ፈጠራ አሰባሳቢነት፣ ታሪክ ማዘጋጃ እና ራስን ማቅረብ።",
        reason: "በተረጋጋ ስሜት ላይ ሲሆኑ ለቁምነገር መውጫ።",
        link: "https://www.alxafrica.com",
      },
      {
        title: "እንጦጦ ፓርክ የተራራ ጉዞ",
        category: "wellness",
        location: "አዲስ አበባ",
        description: "ንጹህ አየር፣ አረንጓዴ መንገዶች እና ሰላማዊ እይታ።",
        reason: "ቀላል እንቅስቃሴ እና ተፈጥሮ ሚዛንዎን ይጠብቃል።",
      },
      {
        title: "ፌንዲካ ባህላዊ ምሽት",
        category: "culture",
        location: "አዲስ አበባ",
        description: "ቀጥታ ሙዚቃ፣ ስነ-ጥበብ እና ማህበረሰብ።",
        reason: "በጋራ ባህል አገናኝነት እና ደስታ።",
        link: "https://www.fendika.org",
      },
    ],
    yellow: [
      {
        title: "ኩሪፍቱ ሪዞርት እና ስፓ",
        category: "resort",
        location: "ብሾፍቱ (ሐይቅ ኩሪፍቱ)",
        description: "በሐይቅ ዳርቻ ስፓ፣ ሰላማዊ እይታ እና ዕረፍት።",
        reason: "ጭንቀት ወይም ድብርት ሲጨምር ለስላሳ እንቅስቃሴ።",
        link: "https://kuriftu.com",
      },
      {
        title: "ALX የህዝብ ንግግር ላብ",
        category: "learning",
        location: "አዲስ አበባ",
        description: "በሌሎች ፊት በማንሳት ላይ ለመተማመን የሚረዱ ወርክሾፖች።",
        reason: "የተዋቀረ እድገት ማህበራዊ ጭንቀትን ሊቀንስ ይችላል።",
        link: "https://www.alxafrica.com",
      },
      {
        title: "የማህበረሰብ ዮጋ እና ማሰብ",
        category: "wellness",
        location: "አዲስ አበባ",
        description: "ለመተንፈስ፣ ለመዘርጋት እና ለማረጋጋት የቡድን ክፍለ ጊዜዎች።",
        reason: "ጋራ ሰላም ደህንነትን ብቸኛ አድርጎ አያሰማው።",
      },
      {
        title: "ዩኒቲ ፓርክ ጉዞ",
        category: "community",
        location: "አዲስ አበባ",
        description: "ለእግር ጉዞ፣ ለመቀመጥ እና በፍጥነትዎ ለማረጋጋት ክፍት ቦታ።",
        reason: "አእምሮ ሲከብድ ዝቅተኛ ግፊት ያለው ጊዜ በአየር ክፍት።",
      },
    ],
    red: [
      {
        title: "ኩሪፍቱ እንጦጦ ተራራ ሪዞርት",
        category: "resort",
        location: "አዲስ አበባ (እንጦጦ)",
        description: "ሰላማዊ ተራራ ሎጅ ከስፓ እና ከደን ጋር።",
        reason: "ሁሉም ነገር ሲከብድ ለማርፍት እና ለመተንፈስ።",
        link: "https://kuriftu.com",
      },
      {
        title: "ኩሪፍቱ ቀን ስፓ",
        category: "resort",
        location: "ብሾፍቱ",
        description: "አጭር ስፓ ጉብኝት — ማሳስት እና በሐይቅ ዳርቻ ሰላም።",
        reason: "ትናንሽ እንክብካቤ በከባድ ቀናት ትርጉም አለው።",
        link: "https://kuriftu.com",
      },
      {
        title: "ALX የእኩዮች ማህበረሰብ ዝግጅቶች",
        category: "community",
        location: "አዲስ አበባ",
        description: "ስለ ፈጠራ፣ ሙያ እና በእኩዮች ጋር መተማመን ስብሰባዎች።",
        reason: "ብቸኝነት ሲጠናከር የማህበረሰብ ተሳትፎ ይረዳል።",
        link: "https://www.alxafrica.com",
      },
      {
        title: "የበጎ ፈቃድ ጠዋት (ቀይ መስቀል / NGO)",
        category: "community",
        location: "አዲስ አበባ",
        description: "ከሌሎች ጋር የሚያገናኝ አጭር የበጎ ፈቃድ ተግባር።",
        reason: "በከባድ ቀናት ትንሽ ትርጉም — ኃይል ካለዎት ብቻ።",
      },
    ],
  },
  om: {
    green: [
      {
        title: "ALX Workshop Uumamaa",
        category: "learning",
        location: "Finfinnee",
        description: "Waa'ee yaada uumamaa, seenaa fi of agarsiisuu.",
        reason: "Bahuuf fedhii qabaachuu yeroo tasgabbaa'aa.",
        link: "https://www.alxafrica.com",
      },
      {
        title: "Entoto Park Deemsa Uumamaa",
        category: "wellness",
        location: "Finfinnee",
        description: "Qilleensa qulqulluu fi daandii magariisa.",
        reason: "Sochiin salphaa fi uumanni madaala kee eega.",
      },
      {
        title: "Fendika Galgala Aadaa",
        category: "culture",
        location: "Finfinnee",
        description: "Muuziqaa, aartii fi hawaasa walitti fidu.",
        reason: "Gammachuu aadaa waliin qooduun.",
        link: "https://www.fendika.org",
      },
    ],
    yellow: [
      {
        title: "Kuriftu Resort & Spa",
        category: "resort",
        location: "Bishooftu (Haroo Kuriftu)",
        description: "Boqonnaa haroo, spa fi daawwitii tasgabbaa'aa.",
        reason: "Yeroo dhiphini yookaan yaaddoon dabalu madda haaraa.",
        link: "https://kuriftu.com",
      },
      {
        title: "ALX Public Speaking Lab",
        category: "learning",
        location: "Finfinnee",
        description: "Workshop amantii dubbachuu namoota biraatiif.",
        reason: "Guddina qindaa'aa yaaddoo hawaasummaa hir'isa.",
        link: "https://www.alxafrica.com",
      },
      {
        title: "Yoga Hawaasaa",
        category: "wellness",
        location: "Finfinnee",
        description: "Hafuura baafachuu, dheekkamsa fi yaada tasgabbaa'aa.",
        reason: "Tasgabbaa'aa waliinii cophaa hin dhaga'amu.",
      },
      {
        title: "Unity Park Deemsa",
        category: "community",
        location: "Finfinnee",
        description: "Bakka banaa deemsaafi boqonnaa salphaa.",
        reason: "Yeroo sammuu kee ulfaatu ala tasgabbaa'i.",
      },
    ],
    red: [
      {
        title: "Kuriftu Entoto Mountain Retreat",
        category: "resort",
        location: "Finfinnee (Entoto)",
        description: "Lodjii gaaraa tasgabbaa'aa spa wajjin.",
        reason: "Boqonnaa yeroo hundi ulfaatu.",
        link: "https://kuriftu.com",
      },
      {
        title: "Kuriftu Day Spa",
        category: "resort",
        location: "Bishooftu",
        description: "Daawwitii spa gabaabaa — massage fi tasgabbaa'aa.",
        reason: "Tarkaanfiin xixiqqoo guyyaa ulfaataa keessatti barbaachisa.",
        link: "https://kuriftu.com",
      },
      {
        title: "ALX Community Events",
        category: "community",
        location: "Finfinnee",
        description: "Walgahii uumamaa, ogummaa fi amantii hiriyoota wajjin.",
        reason: "Cophaan ulfaatu yeroo hiika argatu.",
        link: "https://www.alxafrica.com",
      },
      {
        title: "Volunteer Morning",
        category: "community",
        location: "Finfinnee",
        description: "Hojii gargaarsaa gabaabaa namoota waliin wal qunnamsiisu.",
        reason: "Hiika salphaa guyyaa ulfaataa — humna yoo qabaatte qofa.",
      },
    ],
  },
};

const CATEGORY_EMOJI: Record<ExperienceCategory, string> = {
  resort: "🏝️",
  community: "🤝",
  learning: "🎤",
  wellness: "🧘",
  culture: "🎭",
};

export function getCategoryEmoji(category: ExperienceCategory): string {
  return CATEGORY_EMOJI[category];
}

export function getExperiencesForAssessment(
  riskLevel: string,
  language: Language,
  scores?: AssessmentScores | null
): ExperiencePick[] {
  const key = riskLevel as RiskKey;
  if (!["green", "yellow", "red"].includes(key)) return [];

  const pool = EXPERIENCE_POOLS[language]?.[key] || EXPERIENCE_POOLS.en[key];
  const count = key === "green" ? 1 : key === "yellow" ? 2 : 2;

  if (pool.length <= count) return [...pool];

  const offset = scores
    ? (scores.stress_score + scores.anxiety_score * 2 + scores.depression_score) % pool.length
    : 0;

  const picked: ExperiencePick[] = [];
  const used = new Set<string>();
  for (let i = 0; picked.length < count && i < pool.length * 2; i++) {
    const item = pool[(offset + i) % pool.length];
    if (!used.has(item.title)) {
      picked.push(item);
      used.add(item.title);
    }
  }
  return picked;
}

const MOOD_TO_RISK: Record<string, RiskKey> = {
  great: "green",
  fine: "green",
  stressed: "yellow",
  overwhelmed: "red",
};

export function getExperiencesForMood(mood: string, language: Language): ExperiencePick[] {
  const risk = MOOD_TO_RISK[mood];
  if (!risk) return [];
  return getExperiencesForAssessment(risk, language, null);
}
