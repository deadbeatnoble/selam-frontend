import { Language } from "./i18n";

export interface BookPick {
  title: string;
  author: string;
  description: string;
  reason: string;
}

type MoodKey = "great" | "fine" | "stressed" | "overwhelmed";

const BOOKS: Record<Language, Record<MoodKey, BookPick>> = {
  en: {
    great: {
      title: "Atomic Habits",
      author: "James Clear",
      description: "Small daily habits to keep your positive momentum going.",
      reason: "You're feeling great — build on that energy with small wins.",
    },
    fine: {
      title: "The Happiness Trap",
      author: "Russ Harris",
      description: "Acceptance and mindfulness for everyday balance.",
      reason: "A gentle read for a steady, balanced day.",
    },
    stressed: {
      title: "Why Has Nobody Told Me This Before?",
      author: "Dr. Julie Smith",
      description: "Practical tools for stress, anxiety, and low mood.",
      reason: "Because you mentioned feeling stressed today.",
    },
    overwhelmed: {
      title: "Reasons to Stay Alive",
      author: "Matt Haig",
      description: "Honest, hopeful reflections on getting through hard times.",
      reason: "When things feel heavy, this book meets you with warmth.",
    },
  },
  am: {
    great: {
      title: "Atomic Habits",
      author: "James Clear",
      description: "አዎንታዊ ጉልበትዎን ለመጠበቅ ለአነስተኛ ዕለታዊ ልምዶች።",
      reason: "ዛሬ በጣም ጥሩ ስሜት ስላለዎት።",
    },
    fine: {
      title: "The Happiness Trap",
      author: "Russ Harris",
      description: "ለዕለታዊ ሚዛን ተቀባይነት እና mindfulness።",
      reason: "ለተረጋጋ ቀን ለስላሳ ንባብ።",
    },
    stressed: {
      title: "Why Has Nobody Told Me This Before?",
      author: "Dr. Julie Smith",
      description: "ለጭንቀት እና ድብርት ተግባራዊ መሳሪያዎች።",
      reason: "ዛሬ ተጭነት ስላሰማዎት።",
    },
    overwhelmed: {
      title: "Reasons to Stay Alive",
      author: "Matt Haig",
      description: "በከባድ ጊዜ ተስፋ የሚሰጥ ሐሳቦች።",
      reason: "ነገሮች ከባድ ሲሰማዎት ይህ መጽሐፍ ይረዳዎታል።",
    },
  },
  om: {
    great: {
      title: "Atomic Habits",
      author: "James Clear",
      description: "Gammachuu kee eeguuf amala guyyaa guyyaa xiqqaa.",
      reason: "Har'a baay'ee gaarii jirta — gammachuu kanaan itti fufi.",
    },
    fine: {
      title: "The Happiness Trap",
      author: "Russ Harris",
      description: "Meeqannaa guyyaa guyyaaaf fudhatama fi mindfulness.",
      reason: "Guyyaa tasgabbaa'aaaf dubbisuu salphaa.",
    },
    stressed: {
      title: "Why Has Nobody Told Me This Before?",
      author: "Dr. Julie Smith",
      description: "Meeshaalee dhiphinaaf fi yaaddoo tiif.",
      reason: "Har'a dhiphina qabduu jirtu.",
    },
    overwhelmed: {
      title: "Reasons to Stay Alive",
      author: "Matt Haig",
      description: "Yaada abdii yeroo ulfaataa keessatti.",
      reason: "Yeroo ulfaatuu ta'u — kitaabni kun si deeggara.",
    },
  },
};

export function getBookForMood(mood: string, language: Language): BookPick | null {
  const key = mood as MoodKey;
  if (!["great", "fine", "stressed", "overwhelmed"].includes(key)) return null;
  return BOOKS[language]?.[key] || BOOKS.en[key];
}

export function getTodayMoodFromLocal(): { mood: string; notes?: string } | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("moodHistory");
  if (!raw) return null;
  const entries: Array<{ mood: string; notes?: string; created_at: string }> = JSON.parse(raw);
  const today = new Date().toDateString();
  const todayEntry = entries.find((e) => new Date(e.created_at).toDateString() === today);
  return todayEntry ? { mood: todayEntry.mood, notes: todayEntry.notes } : null;
}

export function isToday(dateStr: string): boolean {
  return new Date(dateStr).toDateString() === new Date().toDateString();
}
