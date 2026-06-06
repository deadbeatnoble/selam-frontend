import { Language } from "./i18n";

const LANG_MAP: Record<Language, string> = {
  en: "en-US",
  am: "am-ET",
  om: "om-ET",
};

export function speak(text: string, language: Language) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = LANG_MAP[language] || "en-US";
  utterance.rate = 0.9;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

export function isSpeechRecognitionSupported(): boolean {
  return typeof window !== "undefined" && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);
}

export function createRecognition(language: Language): SpeechRecognition | null {
  if (!isSpeechRecognitionSupported()) return null;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SR();
  recognition.lang = LANG_MAP[language] || "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  return recognition;
}
