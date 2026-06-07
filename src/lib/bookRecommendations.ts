import { Language } from "./i18n";

export interface BookPick {
  title: string;
  author: string;
  description: string;
  reason: string;
}

type RiskKey = "green" | "yellow" | "red";

const ASSESSMENT_BOOKS: Record<Language, Record<RiskKey, BookPick>> = {
  en: {
    green: {
      title: "Atomic Habits",
      author: "James Clear",
      description: "Small daily habits to keep your positive momentum going.",
      reason: "Your assessment shows you're doing well — build on that energy.",
    },
    yellow: {
      title: "Why Has Nobody Told Me This Before?",
      author: "Dr. Julie Smith",
      description: "Practical tools for stress, anxiety, and low mood.",
      reason: "Based on your assessment, these gentle strategies may help.",
    },
    red: {
      title: "Reasons to Stay Alive",
      author: "Matt Haig",
      description: "Honest, hopeful reflections on getting through hard times.",
      reason: "Your assessment suggests extra care — this book meets you with warmth.",
    },
  },
  am: {
    green: {
      title: "Atomic Habits",
      author: "James Clear",
      description: "አዎንታዊ ጉልበትዎን ለመጠበቅ ለአነስተኛ ዕለታዊ ልምዶች።",
      reason: "ግምገማዎ ጥሩ እንደሆነ ያሳያል — በዚህ ላይ ይገንቡ።",
    },
    yellow: {
      title: "Why Has Nobody Told Me This Before?",
      author: "Dr. Julie Smith",
      description: "ለጭንቀት እና ድብርት ተግባራዊ መሳሪያዎች።",
      reason: "ከግምገማዎ መሠረት የሆኑ ለስላሳ ስትራቴጂዎች ሊረዱዎ ይችላሉ።",
    },
    red: {
      title: "Reasons to Stay Alive",
      author: "Matt Haig",
      description: "በከባድ ጊዜ ተስፋ የሚሰጥ ሐሳቦች።",
      reason: "ግምገማዎ ተጨማሪ እንክብካቤ እንደሚያስፈልግ ያመለክታል።",
    },
  },
  om: {
    green: {
      title: "Atomic Habits",
      author: "James Clear",
      description: "Gammachuu kee eeguuf amala guyyaa guyyaa xiqqaa.",
      reason: "Madaalliin kee gaarii akka jiru agarsiisa — irratti ijaari.",
    },
    yellow: {
      title: "Why Has Nobody Told Me This Before?",
      author: "Dr. Julie Smith",
      description: "Meeshaalee dhiphinaaf fi yaaddoo tiif.",
      reason: "Madaalliin kee irratti hundaa'uun tooftaalee kana si gargaaruu danda'u.",
    },
    red: {
      title: "Reasons to Stay Alive",
      author: "Matt Haig",
      description: "Yaada abdii yeroo ulfaataa keessatti.",
      reason: "Madaalliin kee eegumsa dabalataa akka barbaachisu agarsiisa.",
    },
  },
};

export function getBookForAssessment(riskLevel: string, language: Language): BookPick | null {
  const key = riskLevel as RiskKey;
  if (!["green", "yellow", "red"].includes(key)) return null;
  return ASSESSMENT_BOOKS[language]?.[key] || ASSESSMENT_BOOKS.en[key];
}
