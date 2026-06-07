"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { t, Language } from "@/lib/i18n";
import ThemeToggle from "@/components/ThemeToggle";

type Step = "welcome" | "language" | "mood" | "assessmentPrompt";

const languages: { code: Language; flag: string; label: string }[] = [
  { code: "am", flag: "🇪🇹", label: "አማርኛ" },
  { code: "om", flag: "🇪🇹", label: "Afaan Oromoo" },
  { code: "en", flag: "🇬🇧", label: "English" },
];

const moods = [
  { key: "great", emoji: "😊" },
  { key: "fine", emoji: "🙂" },
  { key: "stressed", emoji: "😔" },
  { key: "overwhelmed", emoji: "😞" },
] as const;

export default function WelcomePage() {
  const { language, setLanguage, isLoading, logMoodEntry } = useApp();
  const router = useRouter();
  const [step, setStep] = useState<Step>("welcome");
  const [langSelected, setLangSelected] = useState(false);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [moodNotes, setMoodNotes] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isLoading && localStorage.getItem("onboardingComplete") === "true") {
      router.replace("/dashboard");
    }
    if (localStorage.getItem("language")) setLangSelected(true);
  }, [isLoading, router]);

  const finishOnboarding = (goToAssessment = false) => {
    localStorage.setItem("onboardingComplete", "true");
    localStorage.setItem("greetingSeen", "true");
    router.push(goToAssessment ? "/assessment" : "/dashboard");
  };

  const handleMoodContinue = async () => {
    if (!selectedMood || saving) return;
    setSaving(true);
    await logMoodEntry(selectedMood, moodNotes || undefined);
    setSaving(false);

    if (selectedMood === "overwhelmed" || selectedMood === "stressed") {
      setStep("assessmentPrompt");
    } else {
      finishOnboarding();
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-app">
        <div className="text-center animate-fade-in">
          <span className="text-5xl mb-4 block">🌿</span>
          <p className="font-display text-heading text-accent">SelamMind</p>
        </div>
      </div>
    );
  }

  if (step === "assessmentPrompt") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 bg-app relative">
        <div className="absolute top-4 right-4 z-20">
          <ThemeToggle compact />
        </div>
        <div className="greeting-glow absolute inset-0 pointer-events-none" />
        <div className="card max-w-lg w-full relative z-10 text-center">
          <span className="text-5xl mb-4 block">🌱</span>
          <h1 className="font-display text-heading font-bold text-primary mb-3">
            {t(language, "assessmentPromptTitle")}
          </h1>
          <p className="text-body-lg text-muted mb-8">{t(language, "assessmentPromptMessage")}</p>
          <button onClick={() => finishOnboarding(true)} className="btn-primary w-full mb-3">
            {t(language, "yesTakeAssessment")}
          </button>
          <button onClick={() => finishOnboarding(false)} className="btn-secondary w-full">
            {t(language, "maybeLater")}
          </button>
        </div>
      </div>
    );
  }

  if (step === "mood") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 bg-app relative">
        <div className="absolute top-4 right-4 z-20">
          <ThemeToggle compact />
        </div>
        <div className="greeting-glow absolute inset-0 pointer-events-none" />
        <div className="card max-w-3xl w-full relative z-10">
          <p className="text-center text-muted italic mb-6 text-body-lg">
            &ldquo;{t(language, "moodQuote")}&rdquo;
          </p>

          <h1 className="font-display text-heading font-bold text-primary mb-2 text-center">
            {t(language, "moodCheck")}
          </h1>
          <p className="text-body-lg text-muted mb-6 text-center">{t(language, "moodCheckHint")}</p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
            {moods.map(({ key, emoji }) => (
              <button
                key={key}
                onClick={() => setSelectedMood(key)}
                className={`card flex flex-col items-center gap-2 sm:gap-3 py-6 sm:py-8 transition-all ${
                  selectedMood === key ? "ring-2 ring-accent-muted/50 border-accent-muted/30" : "hover:border-soft"
                }`}
              >
                <span className="text-4xl sm:text-5xl">{emoji}</span>
                <span className="font-semibold text-sm sm:text-body-lg text-primary">
                  {t(language, key as "great" | "fine" | "stressed" | "overwhelmed")}
                </span>
              </button>
            ))}
          </div>

          {selectedMood && (
            <>
              <textarea
                placeholder={t(language, "moodNotesPlaceholder")}
                value={moodNotes}
                onChange={(e) => setMoodNotes(e.target.value)}
                className="input-field resize-none h-20 sm:h-24 mb-4"
              />
              <button
                onClick={handleMoodContinue}
                disabled={saving}
                className="btn-primary w-full disabled:opacity-50"
              >
                {saving ? t(language, "saving") : t(language, "continue")}
              </button>
            </>
          )}

          <div className="mt-6 pt-4 border-t border-soft text-center">
            <Link
              href="/professionals"
              className="inline-flex items-center gap-2 text-muted hover:text-accent text-sm transition-colors"
            >
              <span>🤝</span>
              {t(language, "urgentHelp")}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (step === "language") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 bg-app relative">
        <div className="absolute top-4 right-4 z-20">
          <ThemeToggle compact />
        </div>
        <div className="greeting-glow absolute inset-0 pointer-events-none" />
        <div className="relative z-10 text-center mb-8 max-w-2xl px-2">
          <span className="text-5xl sm:text-6xl mb-4 block">🌿</span>
          <h1 className="font-display text-display font-bold text-primary mb-2">SelamMind</h1>
          <p className="text-body-lg text-muted italic">&ldquo;{t(language, "welcomeQuote")}&rdquo;</p>
        </div>

        <div className="card w-full max-w-2xl relative z-10">
          <h2 className="font-display text-heading font-semibold text-primary mb-6 text-center">
            {t(language, "chooseLanguage")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {languages.map(({ code, flag, label }) => (
              <button
                key={code}
                onClick={() => {
                  setLanguage(code);
                  setLangSelected(true);
                }}
                className={`py-5 sm:py-6 px-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 sm:gap-3 ${
                  language === code
                    ? "border-accent bg-accent-muted text-primary"
                    : "border-soft hover:border-accent-muted/40 text-secondary"
                }`}
              >
                <span className="text-3xl sm:text-4xl">{flag}</span>
                <span className="font-semibold text-body-lg">{label}</span>
              </button>
            ))}
          </div>
          <button
            onClick={() => setStep("mood")}
            disabled={!langSelected}
            className="btn-primary w-full mt-6 sm:mt-8 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {t(language, "continue")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 bg-app relative">
      <div className="absolute top-4 right-4 z-20">
        <ThemeToggle compact />
      </div>
      <div className="greeting-glow absolute inset-0 pointer-events-none" />
      <div className="relative z-10 text-center max-w-2xl px-4 animate-fade-in-up">
        <span className="text-6xl sm:text-7xl mb-6 block">🌿</span>
        <h1 className="font-display text-display font-bold text-primary mb-4">
          {t(language, "greetingTitle")}
        </h1>
        <p className="text-body-lg text-muted mb-3">{t(language, "greetingMessage")}</p>
        <p className="text-body-lg text-muted italic mb-10">&ldquo;{t(language, "welcomeQuote")}&rdquo;</p>
        <button onClick={() => setStep("language")} className="btn-primary px-10">
          {t(language, "beginJourney")}
        </button>
      </div>
    </div>
  );
}
