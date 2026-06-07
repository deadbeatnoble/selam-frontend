import { Language } from "./i18n";

export interface BreathingStep {
  phase: string;
  duration_seconds: number;
  instruction: string;
}

export interface BreathingData {
  title: string;
  description: string;
  steps: BreathingStep[];
  cycles: number;
}

const DATA: Record<Language, BreathingData> = {
  en: {
    title: "Calm Breathing",
    description: "Find a comfortable position. Follow the circle — breathe in, hold, breathe out.",
    steps: [
      { phase: "inhale", duration_seconds: 4, instruction: "Breathe in slowly through your nose" },
      { phase: "hold", duration_seconds: 4, instruction: "Hold gently — you are safe here" },
      { phase: "exhale", duration_seconds: 6, instruction: "Release slowly through your mouth" },
    ],
    cycles: 4,
  },
  am: {
    title: "የሰላም መተንፈስ",
    description: "ምቹ ቦታ ይፈልጉ። ክብ ይከተሉ — ይተንፉ፣ ይያዙ፣ ይተንፉ።",
    steps: [
      { phase: "inhale", duration_seconds: 4, instruction: "በአፍንጫዎ በዝግታ ይተንፉ" },
      { phase: "hold", duration_seconds: 4, instruction: "በቀስታ ይያዙ — እዚህ ደህንነት አለ" },
      { phase: "exhale", duration_seconds: 6, instruction: "በአፍዎ በዝግታ ይተንፉ" },
    ],
    cycles: 4,
  },
  om: {
    title: "Hafuura tasgabbaa'aa",
    description: "Bakka tasgabbaa'aa argadhu. Geengoo hordofi — hafuura fudhadhu, qabi, baasi.",
    steps: [
      { phase: "inhale", duration_seconds: 4, instruction: "Sanka keetiin suutaan hafuura fudhadhu" },
      { phase: "hold", duration_seconds: 4, instruction: "Suutaan qabi — as nageenya qabda" },
      { phase: "exhale", duration_seconds: 6, instruction: "Afaan keetiin suutaan hafuura baasi" },
    ],
    cycles: 4,
  },
};

export function getBreathingData(language: Language): BreathingData {
  return DATA[language] ?? DATA.en;
}
