import { Language } from "./i18n";

export interface BookPick {
  title: string;
  author: string;
  description: string;
  reason: string;
  tags?: string[];
}

export interface AssessmentScores {
  stress_score: number;
  anxiety_score: number;
  depression_score: number;
  risk_level: string;
}

type RiskKey = "green" | "yellow" | "red";

const BOOK_POOLS: Record<Language, Record<RiskKey, BookPick[]>> = {
  en: {
    green: [
      {
        title: "Atomic Habits",
        author: "James Clear",
        description: "Small daily habits to keep your positive momentum going.",
        reason: "Build on the energy your assessment shows you're already carrying.",
        tags: ["habits"],
      },
      {
        title: "Ikigai",
        author: "Héctor García & Francesc Miralles",
        description: "Gentle lessons on purpose, balance, and everyday joy.",
        reason: "A calm read for sustaining wellbeing when things feel good.",
        tags: ["purpose"],
      },
      {
        title: "Big Magic",
        author: "Elizabeth Gilbert",
        description: "Creative living beyond fear — playful and uplifting.",
        reason: "Spark curiosity and creativity alongside your steady mood.",
        tags: ["creativity"],
      },
      {
        title: "The Power of Now",
        author: "Eckhart Tolle",
        description: "Mindfulness for staying present and grounded.",
        reason: "Helps you protect the balance you're building.",
        tags: ["mindfulness"],
      },
      {
        title: "Four Thousand Weeks",
        author: "Oliver Burkeman",
        description: "A humane take on time, priorities, and what matters.",
        reason: "Thoughtful perspective for students and busy lives.",
        tags: ["balance"],
      },
      {
        title: "The Gifts of Imperfection",
        author: "Brené Brown",
        description: "Warm encouragement for self-compassion and authenticity.",
        reason: "Keeps self-kindness strong even when you're doing well.",
        tags: ["self-compassion"],
      },
    ],
    yellow: [
      {
        title: "Why Has Nobody Told Me This Before?",
        author: "Dr. Julie Smith",
        description: "Practical tools for stress, anxiety, and low mood.",
        reason: "Straightforward strategies matched to moderate strain.",
        tags: ["anxiety", "stress"],
      },
      {
        title: "The Anxiety Toolkit",
        author: "Alice Boyes",
        description: "Research-backed exercises for worry and overthinking.",
        reason: "Useful when anxiety scores are elevated.",
        tags: ["anxiety"],
      },
      {
        title: "Burnout",
        author: "Emily Nagoski & Amelia Nagoski",
        description: "Understanding stress cycles and how to complete them.",
        reason: "Especially helpful when stress feels stuck in your body.",
        tags: ["stress"],
      },
      {
        title: "Maybe You Should Talk to Someone",
        author: "Lori Gottlieb",
        description: "Honest stories about therapy, change, and being human.",
        reason: "Normalizes asking for help without feeling clinical.",
        tags: ["hope", "therapy"],
      },
      {
        title: "Daring Greatly",
        author: "Brené Brown",
        description: "Vulnerability, courage, and connection in hard seasons.",
        reason: "Gentle courage for when life feels emotionally heavy.",
        tags: ["self-compassion"],
      },
      {
        title: "Feeling Good",
        author: "David D. Burns",
        description: "Classic CBT techniques for mood and negative thoughts.",
        reason: "Structured tools when low mood loops repeat.",
        tags: ["wellbeing"],
      },
      {
        title: "Untamed",
        author: "Glennon Doyle",
        description: "Memoir about trusting yourself through transitions.",
        reason: "Emotional honesty for times of uncertainty.",
        tags: ["hope"],
      },
      {
        title: "Mindfulness in Plain English",
        author: "Bhante Henepola Gunaratana",
        description: "Simple meditation guidance without jargon.",
        reason: "A steady companion for daily calming practice.",
        tags: ["mindfulness"],
      },
    ],
    red: [
      {
        title: "Reasons to Stay Alive",
        author: "Matt Haig",
        description: "Honest, hopeful reflections on getting through hard times.",
        reason: "Warm and direct when you need hope without pressure.",
        tags: ["hope"],
      },
      {
        title: "The Midnight Library",
        author: "Matt Haig",
        description: "A tender story about regret, choice, and second chances.",
        reason: "Fiction that meets pain with compassion.",
        tags: ["hope"],
      },
      {
        title: "It's OK That You're Not OK",
        author: "Megan Devine",
        description: "Meeting grief and suffering without rushing to fix it.",
        reason: "Validates deep hurt without toxic positivity.",
        tags: ["wellbeing"],
      },
      {
        title: "Lost Connections",
        author: "Johann Hari",
        description: "Explores loneliness, meaning, and reconnection.",
        reason: "Helpful when isolation amplifies low mood.",
        tags: ["connection"],
      },
      {
        title: "Man's Search for Meaning",
        author: "Viktor E. Frankl",
        description: "Finding purpose even in unbearable circumstances.",
        reason: "A profound, steady voice for very dark stretches.",
        tags: ["purpose"],
      },
      {
        title: "The Boy, the Mole, the Fox and the Horse",
        author: "Charlie Mackesy",
        description: "Illustrated wisdom about kindness and asking for help.",
        reason: "Short, gentle pages when concentration is hard.",
        tags: ["hope"],
      },
      {
        title: "When Things Fall Apart",
        author: "Pema Chödrön",
        description: "Buddhist-inspired comfort for crisis and uncertainty.",
        reason: "Soft grounding when everything feels unstable.",
        tags: ["mindfulness"],
      },
      {
        title: "You Are Here",
        author: "Thich Nhat Hanh",
        description: "Breath-by-breath guidance back to the present moment.",
        reason: "Calm, minimal steps when overwhelm is high.",
        tags: ["mindfulness"],
      },
    ],
  },
  am: {
    green: [
      {
        title: "Atomic Habits",
        author: "James Clear",
        description: "አዎንታዊ ጉልበትዎን ለመጠበቅ ለአነስተኛ ዕለታዊ ልምዶች።",
        reason: "ግምገማዎ ጥሩ እንደሆነ ያሳያል — በዚህ ላይ ይገንቡ።",
        tags: ["habits"],
      },
      {
        title: "Ikigai",
        author: "Héctor García & Francesc Miralles",
        description: "ስለ ዓላማ፣ ሚዛን እና ዕለታዊ ደስታ ለስላሳ ትምህርቶች።",
        reason: "ጤናማ ስሜት ሲኖርዎት ለመጠበቅ የሚረዳ ንባብ።",
        tags: ["purpose"],
      },
      {
        title: "Big Magic",
        author: "Elizabeth Gilbert",
        description: "ከፍርሃት በላይ ለፈጠራ እና ለደስታ።",
        reason: "ለፈጠራ እና ለቁምነገር ጉጉት ያነሳል።",
        tags: ["creativity"],
      },
      {
        title: "The Power of Now",
        author: "Eckhart Tolle",
        description: "በአሁኑ ቀን ለመቆየት እና ለመረጋጋት።",
        reason: "የእርስዎን ሚዛን ለመጠበቅ ይረዳል።",
        tags: ["mindfulness"],
      },
      {
        title: "Four Thousand Weeks",
        author: "Oliver Burkeman",
        description: "ስለ ጊዜ፣ ቅድሚያዎች እና አስፈላጊ ነገሮች።",
        reason: "ለተማሪዎች እና ለተጠመቁ ሕይወቶች አስተላላፊ እይታ።",
        tags: ["balance"],
      },
      {
        title: "The Gifts of Imperfection",
        author: "Brené Brown",
        description: "ለራስ ላይ ታላቅነት እና ለእውነተኝነት ሞቅ ያለ ምክር።",
        reason: "ጥሩ ሲሆኑ እንኳን ራስን በቀስታ ማድረግ።",
        tags: ["self-compassion"],
      },
    ],
    yellow: [
      {
        title: "Why Has Nobody Told Me This Before?",
        author: "Dr. Julie Smith",
        description: "ለጭንቀት፣ ድብርት እና ዝቅተኛ ስሜት ተግባራዊ መሳሪያዎች።",
        reason: "ለመካከለኛ ጫና ቀላል ስትራቴጂዎች።",
        tags: ["anxiety", "stress"],
      },
      {
        title: "The Anxiety Toolkit",
        author: "Alice Boyes",
        description: "ለጭንቀት እና ለከፍተኛ አሰባሳቢነት የተመሰረቱ ልምምዶች።",
        reason: "የጭንቀት ነጥብ ከፍ ሲል በጣም ጠቃሚ።",
        tags: ["anxiety"],
      },
      {
        title: "Burnout",
        author: "Emily Nagoski & Amelia Nagoski",
        description: "የጭንቀት ዑደት እና እንዴት እንደሚያበቃ ይማራል።",
        reason: "ጭንቀት በሰውነት ሲቆይ ለሚያስቸጥር ጊዜ።",
        tags: ["stress"],
      },
      {
        title: "Maybe You Should Talk to Someone",
        author: "Lori Gottlieb",
        description: "ስለ ለውጥ፣ ሕክምና እና ሰው መሆን እውነተኛ ታሪኮች።",
        reason: "እርዳታ መጠየቅን ተፈጥሮአዊ ያደርገዋል።",
        tags: ["hope", "therapy"],
      },
      {
        title: "Daring Greatly",
        author: "Brené Brown",
        description: "በከባድ ጊዜ ለስላሳነት እና ለግንኙነት።",
        reason: "ስሜት ሲከብድ ለስላሳ ድፍረት።",
        tags: ["self-compassion"],
      },
      {
        title: "Feeling Good",
        author: "David D. Burns",
        description: "ለስሜት እና ለአሉታዊ አሰባሳቢነት ቀላል CBT ቴክኒኮች።",
        reason: "ዝቅተኛ ስሜት ሲደጋገም መዋቅር ያለው መሳሪያ።",
        tags: ["wellbeing"],
      },
      {
        title: "Untamed",
        author: "Glennon Doyle",
        description: "በለውጥ ውስጥ ራስን ማመን።",
        reason: "ለእርግጠኝነት ጊዜ ስሜታዊ ታማኝነት።",
        tags: ["hope"],
      },
      {
        title: "Mindfulness in Plain English",
        author: "Bhante Henepola Gunaratana",
        description: "ቀላል የማሰብ ማሰብ መመሪያ።",
        reason: "ለዕለታዊ ማረጋጋት ታማኝ ጓደኛ።",
        tags: ["mindfulness"],
      },
    ],
    red: [
      {
        title: "Reasons to Stay Alive",
        author: "Matt Haig",
        description: "በከባድ ጊዜ ተስፋ የሚሰጥ ሐሳቦች።",
        reason: "በጣም ከባድ ሲሆን ሞቅ ያለ ተስፋ።",
        tags: ["hope"],
      },
      {
        title: "The Midnight Library",
        author: "Matt Haig",
        description: "ስለ ምርጫ፣ ንግሥት እና ሁለተኛ እድል ለስላሳ ታሪክ።",
        reason: "ህመምን በራህምት የሚያገናኝ ልብ ያነጠቀ ታሪክ።",
        tags: ["hope"],
      },
      {
        title: "It's OK That You're Not OK",
        author: "Megan Devine",
        description: "ህመምን በፍጥነት ሳይፈልግ መቀበል።",
        reason: "ጥልቅ ህመምን ያረጋግጣል።",
        tags: ["wellbeing"],
      },
      {
        title: "Lost Connections",
        author: "Johann Hari",
        description: "ስለ ብቸኝነት፣ ትርጉም እና እንደገና መገናኘት።",
        reason: "ብቸኝነት ስሜትን ሲያባብስ ጠቃሚ።",
        tags: ["connection"],
      },
      {
        title: "Man's Search for Meaning",
        author: "Viktor E. Frankl",
        description: "በከባድ ሁኔታ ውስጥም ዓላማ ማግኘት።",
        reason: "በጣም ጨለማ ያለበት ጊዜ ጠንካራ ድምፅ።",
        tags: ["purpose"],
      },
      {
        title: "The Boy, the Mole, the Fox and the Horse",
        author: "Charlie Mackesy",
        description: "ስለ ደግነት እና እርዳታ መጠየቅ አጭር ጥበብ።",
        reason: "ትኩረት ሲከብድ አጭር እና ለስላሳ ገጾች።",
        tags: ["hope"],
      },
      {
        title: "When Things Fall Apart",
        author: "Pema Chödrön",
        description: "ለአደጋ እና ለእርግጠኝነት ለስላሳ ማጽናኛ።",
        reason: "ሁሉም ሲፈሽጥ ለመረጋጋት።",
        tags: ["mindfulness"],
      },
      {
        title: "You Are Here",
        author: "Thich Nhat Hanh",
        description: "ወደ አሁኑ ቀን ትንሽ ትንሽ መመለስ።",
        reason: "ከብዛት ሲከብድ ለስላሳ እርምጃዎች።",
        tags: ["mindfulness"],
      },
    ],
  },
  om: {
    green: [
      {
        title: "Atomic Habits",
        author: "James Clear",
        description: "Gammachuu kee eeguuf amala guyyaa guyyaa xiqqaa.",
        reason: "Madaalliin kee gaarii akka jiru agarsiisa — irratti ijaari.",
        tags: ["habits"],
      },
      {
        title: "Ikigai",
        author: "Héctor García & Francesc Miralas",
        description: "Waa'ee kaayyoo, madaala fi gammachuu guyyaa guyyaa.",
        reason: "Yeroo tasgabbaa'aa jirtu eeguuf dubbisa tasgabbaa'aa.",
        tags: ["purpose"],
      },
      {
        title: "Big Magic",
        author: "Elizabeth Gilbert",
        description: "Jireenya uumamaa sodaachisaa ol ka'uun.",
        reason: "Fedhii uumamaa fi dinqisiisa kaasa.",
        tags: ["creativity"],
      },
      {
        title: "The Power of Now",
        author: "Eckhart Tolle",
        description: "Amma irratti tasgabbaa'uuf qajeelfama.",
        reason: "Madaala kee eeguuf si gargaara.",
        tags: ["mindfulness"],
      },
      {
        title: "Four Thousand Weeks",
        author: "Oliver Burkeman",
        description: "Waa'ee yeroo fi wantoota barbaachisoo.",
        reason: "Barattootaaf ilaalcha gaarii.",
        tags: ["balance"],
      },
      {
        title: "The Gifts of Imperfection",
        author: "Brené Brown",
        description: "Of-jalabbii fi amanamummaa.",
        reason: "Yeroo gaarii taatan ofii kee jaaladhu.",
        tags: ["self-compassion"],
      },
    ],
    yellow: [
      {
        title: "Why Has Nobody Told Me This Before?",
        author: "Dr. Julie Smith",
        description: "Meeshaalee dhiphinaaf fi yaaddoo tiif.",
        reason: "Tooftaalee salphaa dhiphina giddu galeessaaf.",
        tags: ["anxiety", "stress"],
      },
      {
        title: "The Anxiety Toolkit",
        author: "Alice Boyes",
        description: "Shaakala yaaddoo fi yaada garmalee tiif.",
        reason: "Yeroo yaaddoon ol ka'u gargaara.",
        tags: ["anxiety"],
      },
      {
        title: "Burnout",
        author: "Emily Nagoski & Amelia Nagoski",
        description: "Marsaa dhiphinaa fi akkamitti xumuramu.",
        reason: "Yeroo dhiphini qaama kee keessa qabdu.",
        tags: ["stress"],
      },
      {
        title: "Maybe You Should Talk to Someone",
        author: "Lori Gottlieb",
        description: "Seenaa jijjiiramaa fi gargaarsa.",
        reason: "Gargaarsa gaafachuu akka waan uumamaa ta'e.",
        tags: ["hope", "therapy"],
      },
      {
        title: "Daring Greatly",
        author: "Brené Brown",
        description: "Ciminaa fi walitti dhufeenya yeroo ulfaataa.",
        reason: "Ciminaa tasgabbaa'aa yeroo ulfaataa.",
        tags: ["self-compassion"],
      },
      {
        title: "Feeling Good",
        author: "David D. Burns",
        description: "Too'annoo CBT moodii fi yaada negaatiivii tiif.",
        reason: "Yeroo moodiin gadi bu'u tooftaalee qindeessaa.",
        tags: ["wellbeing"],
      },
      {
        title: "Untamed",
        author: "Glennon Doyle",
        description: "Ofii kee amanuu jijjiirama keessatti.",
        reason: "Amantaa emootiivaa yeroo hin beekamne.",
        tags: ["hope"],
      },
      {
        title: "Mindfulness in Plain English",
        author: "Bhante Henepola Gunaratana",
        description: "Qajeelfama salphaa sammuu tasgabbeessuuf.",
        reason: "Shaakala guyyaa guyyaa tasgabbaa'aa.",
        tags: ["mindfulness"],
      },
    ],
    red: [
      {
        title: "Reasons to Stay Alive",
        author: "Matt Haig",
        description: "Yaada abdii yeroo ulfaataa keessatti.",
        reason: "Abdii ho'aa yeroo baay'ee ulfaataa.",
        tags: ["hope"],
      },
      {
        title: "The Midnight Library",
        author: "Matt Haig",
        description: "Seenaa filannoo fi carraa lammaffaa.",
        reason: "Seenaa dhukkubbii waliin wal qunnamsiisu.",
        tags: ["hope"],
      },
      {
        title: "It's OK That You're Not OK",
        author: "Megan Devine",
        description: "Dhukkubbii saffisaan hin furu.",
        reason: "Dhukkubbii gadi fagoo mirkaneessa.",
        tags: ["wellbeing"],
      },
      {
        title: "Lost Connections",
        author: "Johann Hari",
        description: "Waa'ee cophaa, hiika fi walitti deebi'uu.",
        reason: "Yeroo cophaan moodii gadi buusu.",
        tags: ["connection"],
      },
      {
        title: "Man's Search for Meaning",
        author: "Viktor E. Frankl",
        description: "Kaayyoo argachuu haala ulfaataa keessatti.",
        reason: "Sagalee cimaa yeroo dukkana guddaa.",
        tags: ["purpose"],
      },
      {
        title: "The Boy, the Mole, the Fox and the Horse",
        author: "Charlie Mackesy",
        description: "Ogummaa gabaabaa jaalalaafi gargaarsa.",
        reason: "Fuulli gabaabaa yeroo xiyyeeffannoon ulfaatu.",
        tags: ["hope"],
      },
      {
        title: "When Things Fall Apart",
        author: "Pema Chödrön",
        description: "Tasgabbaa'aa yeroo balaa fi hin tasgabboofne.",
        reason: "Yeroo hundi kun cee'u tasgabbaa'i.",
        tags: ["mindfulness"],
      },
      {
        title: "You Are Here",
        author: "Thich Nhat Hanh",
        description: "Gara ammaatti deebi'uuf tarkaanfii salphaa.",
        reason: "Yeroo ulfaatu tarkaanfii salphaa.",
        tags: ["mindfulness"],
      },
    ],
  },
};

const TAG_BY_DIMENSION: Record<string, string> = {
  stress: "stress",
  anxiety: "anxiety",
  wellbeing: "wellbeing",
};

function dominantTag(scores: AssessmentScores): string {
  const dims = [
    { tag: "stress", value: scores.stress_score },
    { tag: "anxiety", value: scores.anxiety_score },
    { tag: "wellbeing", value: scores.depression_score },
  ];
  dims.sort((a, b) => b.value - a.value);
  return TAG_BY_DIMENSION[dims[0].tag] || dims[0].tag;
}

function pickDiverseBooks(pool: BookPick[], scores: AssessmentScores | null, count: number): BookPick[] {
  if (pool.length <= count) return [...pool];

  const primaryTag = scores ? dominantTag(scores) : null;
  const picked: BookPick[] = [];
  const used = new Set<string>();

  if (primaryTag) {
    const match = pool.find((b) => b.tags?.includes(primaryTag) && !used.has(b.title));
    if (match) {
      picked.push(match);
      used.add(match.title);
    }
  }

  const offset = scores
    ? (scores.stress_score + scores.anxiety_score + scores.depression_score) % pool.length
    : 0;

  for (let i = 0; picked.length < count && i < pool.length * 2; i++) {
    const book = pool[(offset + i) % pool.length];
    if (!used.has(book.title)) {
      picked.push(book);
      used.add(book.title);
    }
  }

  return picked.slice(0, count);
}

export function getBooksForAssessment(
  riskLevel: string,
  language: Language,
  scores?: AssessmentScores | null,
  count = 3
): BookPick[] {
  const key = riskLevel as RiskKey;
  if (!["green", "yellow", "red"].includes(key)) return [];
  const pool = BOOK_POOLS[language]?.[key] || BOOK_POOLS.en[key];
  return pickDiverseBooks(pool, scores ?? null, count);
}

/** @deprecated Use getBooksForAssessment for multiple picks */
export function getBookForAssessment(riskLevel: string, language: Language): BookPick | null {
  const books = getBooksForAssessment(riskLevel, language, null, 1);
  return books[0] ?? null;
}

const MOOD_TO_RISK: Record<string, RiskKey> = {
  great: "green",
  fine: "green",
  stressed: "yellow",
  overwhelmed: "red",
};

export function getBooksForMood(mood: string, language: Language, count = 2): BookPick[] {
  const risk = MOOD_TO_RISK[mood];
  if (!risk) return [];
  return getBooksForAssessment(risk, language, null, count);
}
