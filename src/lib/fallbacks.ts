import { Language } from "./i18n";

type ChatPayload = {
  reply: string;
  structured_data?: Record<string, unknown> | null;
  chat_type?: string;
  ai_available?: boolean;
};

export function getGuestChatResponse(message: string, chatType: string, language: Language): ChatPayload {
  const breathing = {
    en: {
      reply: "Let's breathe together, slowly. Follow the gentle timer below — no rush.",
      structured_data: {
        type: "breathing",
        title: "4-7-8 Breathing Exercise",
        description: "A calm technique. Go at your own pace.",
        steps: [
          { phase: "inhale", duration_seconds: 4, instruction: "Breathe in slowly through your nose" },
          { phase: "hold", duration_seconds: 7, instruction: "Hold your breath gently" },
          { phase: "exhale", duration_seconds: 8, instruction: "Exhale slowly through your mouth" },
        ],
        cycles: 4,
      },
    },
    am: {
      reply: "በዝግታ አብረን እንተንፋፍ። ከታች ያለውን ሰዓት በእርስዎ ፍጥነት ይከተሉ።",
      structured_data: {
        type: "breathing",
        title: "4-7-8 የመተንፈስ ልምምድ",
        description: "ለስላሳ ቴክኒክ። በእርስዎ ፍጥነት ይሂዱ።",
        steps: [
          { phase: "inhale", duration_seconds: 4, instruction: "በአፍንጫዎ በዝግታ ይተንፉ" },
          { phase: "hold", duration_seconds: 7, instruction: "መተንፈስዎን በቀስታ ይያዙ" },
          { phase: "exhale", duration_seconds: 8, instruction: "በአፍዎ በዝግታ ይተንፉ" },
        ],
        cycles: 4,
      },
    },
    om: {
      reply: "Suutaan waliin hafuura baafnu. Sa'aatii gadii akeeka keetiin hordofi.",
      structured_data: {
        type: "breathing",
        title: "Shaakala hafuura baafachuu 4-7-8",
        description: "Mala tasgabbaa'aa. Akeeka keetiin deemi.",
        steps: [
          { phase: "inhale", duration_seconds: 4, instruction: "Sanka keetiin suutaan hafuura fudhadhu" },
          { phase: "hold", duration_seconds: 7, instruction: "Hafuura suutaan qabi" },
          { phase: "exhale", duration_seconds: 8, instruction: "Afaan keetiin suutaan hafuura baasi" },
        ],
        cycles: 4,
      },
    },
  };

  const books = {
    en: {
      reply: "Here are a few gentle reads — take what feels right for you.",
      structured_data: {
        type: "books",
        title: "Recommended Reads",
        books: [
          { title: "The Gifts of Imperfection", author: "Brené Brown", description: "A warm guide to self-compassion." },
          { title: "Atomic Habits", author: "James Clear", description: "Small habits that build steady wellbeing." },
          { title: "The Anxiety Toolkit", author: "Alice Boyes", description: "Practical exercises for worry and stress." },
          { title: "Reasons to Stay Alive", author: "Matt Haig", description: "Hopeful reflections for hard days." },
          { title: "Ikigai", author: "Héctor García & Francesc Miralles", description: "Purpose and balance for everyday life." },
          { title: "Mindfulness in Plain English", author: "Bhante Henepola Gunaratana", description: "Simple steps to calm your mind." },
        ],
      },
    },
    am: {
      reply: "ሊረዱ የሚችሉ ለስላሳ መጽሐፍት — ምን እንደሚሰማዎት ይምረጡ።",
      structured_data: {
        type: "books",
        title: "የሚመከሩ መጽሐፍት",
        books: [
          { title: "The Gifts of Imperfection", author: "Brené Brown", description: "የራስ ላይ compassion አጭር መመሪያ።" },
          { title: "Reasons to Stay Alive", author: "Matt Haig", description: "በከባድ ቀናት ተስፋ የሚሰጡ ሐሳቦች።" },
          { title: "Mindfulness in Plain English", author: "Bhante Henepola Gunaratana", description: "አእምሮን ለማረጋገጥ ቀላል እርምጃዎች።" },
        ],
      },
    },
    om: {
      reply: "Kitaabota tasgabbaa'aa — waan siif mijatu filadhu.",
      structured_data: {
        type: "books",
        title: "Kitaabota gorfaman",
        books: [
          { title: "The Gifts of Imperfection", author: "Brené Brown", description: "Qajeelfama of-jalabbii ho'aa." },
          { title: "Reasons to Stay Alive", author: "Matt Haig", description: "Yaada abdii guyyaa rakkisaa keessatti." },
          { title: "Mindfulness in Plain English", author: "Bhante Henepola Gunaratana", description: "Tarkaanfiiwwan salphaa sammuu kee tasgabbeessuuf." },
        ],
      },
    },
  };

  const buildStudyPlan = (message: string, lang: Language) => {
    const items = message
      .split(/[\n,;]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 1);

    const deadlines = lang === "am"
      ? ["ዛሬ", "ነገ", "በሳምንቱ", "በሳምንቱ", "በወሩ"]
      : lang === "om"
        ? ["Har'a", "Boru", "Torban kana", "Torban kana", "Ji'a kana"]
        : ["Today", "Tomorrow", "This week", "This week", "This month"];

    const priorities = ["high", "medium", "medium", "low", "low"];

    const todos =
      items.length > 0
        ? items.slice(0, 6).map((task, i) => ({
            id: i + 1,
            task,
            deadline: deadlines[Math.min(i, deadlines.length - 1)],
            priority: priorities[Math.min(i, priorities.length - 1)],
            completed: false,
          }))
        : [
            { id: 1, task: lang === "am" ? "አንድ ትንሽ ተግባር ይምረጡ" : lang === "om" ? "Hojii xiqqaa filadhu" : "Pick one small task to start", deadline: deadlines[0], priority: "high", completed: false },
            { id: 2, task: lang === "am" ? "45 ደቂቃ በኋላ 10 ደቂቃ ዕረፍት" : lang === "om" ? "Daqiiqaa 45 booda boqonnaa 10" : "Take a 10-minute break after 45 minutes", deadline: deadlines[0], priority: "medium", completed: false },
            { id: 3, task: lang === "am" ? "የተሳካውን ይገምግሙ" : lang === "om" ? "Waan xumurte ilaali" : "Review what you completed", deadline: deadlines[1], priority: "low", completed: false },
          ];

    const titles = { en: "Your Study Plan", am: "የእርስዎ የጥናት ዕቅድ", om: "Karoora barumsaa kee" };
    const replies = {
      en: items.length > 0
        ? `Here's a gentle plan based on what you shared — ${items.length} item${items.length > 1 ? "s" : ""}, one step at a time.`
        : "Here is a gentle study plan — one step at a time.",
      am: items.length > 0
        ? `ከሰጡን ዝርዝር መሠረት የተሰራ ለስላሳ ዕቅድ — አንድ እርምጃ በአንድ ጊዜ።`
        : "ለስላሳ የጥናት ዕቅድ — አንድ እርምጃ በአንድ ጊዜ።",
      om: items.length > 0
        ? `Karoora tasgabbaa'aa waan qoodde irraa — tarkaanfii tokko yeroo tokkotti.`
        : "Karoora barumsaa tasgabbaa'aa — tarkaanfii tokko yeroo tokkotti.",
    };
    const tipsMap = {
      en: ["Start with the highest priority item.", "Rest is part of learning.", "Celebrate small wins."],
      am: ["ከከፍተኛ ቅድሚያ ጀምር።", "ዕረፍት መማር አካል ነው።", "አነስተኛ ድሎችን ያክብሩ።"],
      om: ["Wantoota dursa ol aanaa irraa jalqabi.", "Boqonnaan barumsaati.", "Mo'annoo xiqqaa kabaji."],
    };

    return {
      reply: replies[lang],
      structured_data: {
        type: "study_plan",
        title: titles[lang],
        todos,
        tips: tipsMap[lang],
      },
    };
  };

  const supportSamples = {
    en: [
      "Thank you for sharing that. You're not alone — I'm here with you.",
      "That sounds really hard. Take your time; there's no rush here.",
      "I hear you. Would a breathing exercise or a quiet moment help right now?",
    ],
    am: [
      "ለመጋራትዎ እናመሰግናለን። ብቻዎ አይደሉም — እዚህ ነኝ።",
      "እውነትም ከባድ ሊሰማ ይችላል። ጊዜዎን ይውሰዱ።",
      "እንደምትሰማህ አስተውያለሁ። የመተንፈስ ልምምድ ይረዳዎታል?",
    ],
    om: [
      "Qooduuf galatoomaa. Duuba qofa miti — as jira.",
      "Sun ulfaataa ta'uu danda'a. Yeroo kee fudhadhu.",
      "Sagalee kee dhaga'eera. Hafuura baafachuun si gargaara?",
    ],
  };

  const lang = language in breathing ? language : "en";

  if (chatType === "breathing") return { ...breathing[lang], ai_available: true };
  if (chatType === "books") return { ...books[lang], ai_available: true };
  if (chatType === "study_plan") return { ...buildStudyPlan(message, lang), ai_available: true };

  const samples = supportSamples[lang];
  const idx = message.length % samples.length;
  return {
    reply: samples[idx],
    chat_type: "support",
    structured_data: null,
    ai_available: true,
  };
}
