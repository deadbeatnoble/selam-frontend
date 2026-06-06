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
          { title: "Reasons to Stay Alive", author: "Matt Haig", description: "Hopeful reflections for hard days." },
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

  const studyPlan = {
    en: {
      reply: "Here is a gentle study plan — one step at a time.",
      structured_data: {
        type: "study_plan",
        title: "Your Study Plan",
        todos: [
          { id: 1, task: "Pick one small task to start with", deadline: "Today", priority: "high", completed: false },
          { id: 2, task: "Take a 10-minute break after 45 minutes", deadline: "Today", priority: "medium", completed: false },
          { id: 3, task: "Review what you completed — be kind to yourself", deadline: "Tonight", priority: "low", completed: false },
        ],
        tips: ["Start small. Progress counts.", "Rest is part of learning."],
      },
    },
    am: {
      reply: "ለስላሳ የጥናት ዕቅድ — አንድ እርምጃ በአንድ ጊዜ።",
      structured_data: {
        type: "study_plan",
        title: "የእርስዎ የጥናት ዕቅድ",
        todos: [
          { id: 1, task: "ለመጀመር አንድ ት nhỏ ተግባር ይምረጡ", deadline: "ዛሬ", priority: "high", completed: false },
          { id: 2, task: "በ45 ደቂቃ后 10 ደቂቃ ዕረፍት", deadline: "ዛሬ", priority: "medium", completed: false },
          { id: 3, task: "የተሳካላችሁን ይገምግሙ — ለራስዎ ይደግፉ", deadline: "ዛሬ ማታ", priority: "low", completed: false },
        ],
        tips: ["ከ nhỏ ጀምር። እ every step counts.", "ዕረፍት መማር አካል ነው።"],
      },
    },
    om: {
      reply: "Karoora barumsaa tasgabbaa'aa — tarkaanfii tokko yeroo tokkotti.",
      structured_data: {
        type: "study_plan",
        title: "Karoora barumsaa kee",
        todos: [
          { id: 1, task: "Hojii xiqqaa jalqabuuf filadhu", deadline: "Har'a", priority: "high", completed: false },
          { id: 2, task: "Daqiiqaa 45 booda boqonnaa daqiiqaa 10", deadline: "Har'a", priority: "medium", completed: false },
          { id: 3, task: "Waan xumurte ilaali — of jalabbii", deadline: "Halkan", priority: "low", completed: false },
        ],
        tips: ["Xiqqaan jalqabi.", "Boqonnaan barumsaati."],
      },
    },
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
  if (chatType === "study_plan") return { ...studyPlan[lang], ai_available: true };

  const samples = supportSamples[lang];
  const idx = message.length % samples.length;
  return {
    reply: samples[idx],
    chat_type: "support",
    structured_data: null,
    ai_available: true,
  };
}
