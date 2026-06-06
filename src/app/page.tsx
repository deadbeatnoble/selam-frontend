"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { t, Language } from "@/lib/i18n";
import { api } from "@/lib/api";
import RiskBadge from "@/components/RiskBadge";
import ThemeToggle from "@/components/ThemeToggle";

type Step = "language" | "mood" | "assessment";

const languages: { code: Language; flag: string; label: string }[] = [
  { code: "am", flag: "🇪🇹", label: "አማርኛ" },
  { code: "om", flag: "🇪🇹", label: "Afaan Oromoo" },
  { code: "en", flag: "🇬🇧", label: "English" },
];

const moods = [
  { key: "great", emoji: "😀" },
  { key: "fine", emoji: "🙂" },
  { key: "stressed", emoji: "😔" },
  { key: "overwhelmed", emoji: "😭" },
] as const;

interface Question {
  id: number;
  category: string;
  text: string;
}

export default function WelcomePage() {
  const { language, setLanguage, token, isLoading, logMoodEntry } = useApp();
  const router = useRouter();
  const [step, setStep] = useState<Step>("language");
  const [langSelected, setLangSelected] = useState(false);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [moodNotes, setMoodNotes] = useState("");
  const [showUrgent, setShowUrgent] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [options, setOptions] = useState<string[]>([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<{
    stress_score: number;
    anxiety_score: number;
    depression_score: number;
    risk_level: string;
    recommendation: string;
  } | null>(null);
  const [assessmentLoading, setAssessmentLoading] = useState(false);

  useEffect(() => {
    if (!isLoading && localStorage.getItem("onboardingComplete") === "true") {
      router.replace("/dashboard");
    }
    if (localStorage.getItem("language")) setLangSelected(true);
  }, [isLoading, router]);

  useEffect(() => {
    if (step === "assessment" && questions.length === 0) {
      setAssessmentLoading(true);
      api
        .getAssessmentQuestions(language)
        .then((data) => {
          setQuestions(data.questions);
          setOptions(data.options);
        })
        .catch(() => {})
        .finally(() => setAssessmentLoading(false));
    }
  }, [step, language, questions.length]);

  const finishOnboarding = () => {
    localStorage.setItem("onboardingComplete", "true");
    localStorage.setItem("greetingSeen", "true");
    router.push("/dashboard");
  };

  const handleMoodContinue = async () => {
    if (!selectedMood) return;
    await logMoodEntry(selectedMood, moodNotes || undefined);
    if (selectedMood === "overwhelmed" || selectedMood === "stressed") {
      setShowUrgent(true);
    }
    setStep("assessment");
  };

  const handleAnswer = async (score: number) => {
    const newAnswers = { ...answers, [questions[currentQ].id]: score };
    setAnswers(newAnswers);

    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
      return;
    }

    const answerList = Object.entries(newAnswers).map(([id, s]) => ({
      question_id: Number(id),
      score: s,
    }));

    try {
      if (token) {
        const res = await api.submitAssessment(answerList);
        setResult(res);
      } else {
        const res = await api.submitAssessmentGuest(answerList, language);
        setResult(res);
        localStorage.setItem("guestAssessment", JSON.stringify(res));
      }
    } catch {
      /* keep user moving */
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-app">
        <div className="animate-pulse text-accent text-heading">SelamMind</div>
      </div>
    );
  }

  if (result) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-app relative">
        <div className="absolute top-4 right-4 z-20">
          <ThemeToggle compact />
        </div>
        <div className="greeting-glow absolute inset-0 pointer-events-none" />
        <div className="card max-w-2xl w-full relative z-10">
          <h1 className="text-heading font-bold text-primary mb-4 text-center">
            {t(language, "assessmentComplete")}
          </h1>
          <div className="text-center mb-6">
            <RiskBadge level={result.risk_level} language={language} />
          </div>
          <p className="text-body-lg text-secondary mb-6 text-center">{result.recommendation}</p>
          {result.risk_level === "red" && (
            <Link href="/professionals" className="btn-primary w-full block text-center mb-3">
              {t(language, "viewProfessionals")}
            </Link>
          )}
          <button onClick={finishOnboarding} className="btn-secondary w-full">
            {t(language, "goToDashboard")}
          </button>
        </div>
      </div>
    );
  }

  if (step === "assessment") {
    if (assessmentLoading || questions.length === 0) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-app">
          <div className="animate-pulse text-accent">{t(language, "loadingAssessment")}</div>
        </div>
      );
    }

    const question = questions[currentQ];
    const progress = ((currentQ + 1) / questions.length) * 100;

    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-app relative">
        <div className="absolute top-4 right-4 z-20">
          <ThemeToggle compact />
        </div>
        <div className="greeting-glow absolute inset-0 pointer-events-none" />
        <div className="card max-w-3xl w-full relative z-10">
          {showUrgent && (
            <div className="bg-red-900/30 border border-red-700/40 rounded-2xl p-4 mb-6 flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0" />
              <div>
                <p className="text-body-lg text-red-200">{t(language, "urgentHelpMessage")}</p>
                <Link href="/professionals" className="text-red-400 font-medium hover:underline mt-2 inline-block">
                  {t(language, "viewProfessionals")} →
                </Link>
              </div>
            </div>
          )}

          <p className="text-sm text-accent mb-2">{t(language, "stepAssessment")}</p>
          <h1 className="text-heading font-bold text-primary mb-4">{t(language, "assessmentIntro")}</h1>

          <div className="w-full bg-surface rounded-full h-3 mb-6">
            <div className="bg-accent h-3 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>

          <p className="text-sm text-muted mb-4">
            {currentQ + 1} / {questions.length}
          </p>

          <p className="text-body-lg font-medium text-primary mb-6">{question.text}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                className="w-full text-left px-6 py-5 rounded-2xl border-2 border-soft hover:border-accent-muted/50 hover:bg-accent-muted/10 transition-all text-primary text-body-lg"
              >
                {opt}
              </button>
            ))}
          </div>

          {currentQ > 0 && (
            <button onClick={() => setCurrentQ(currentQ - 1)} className="btn-secondary w-full mt-4">
              {t(language, "previous")}
            </button>
          )}
        </div>
      </div>
    );
  }

  if (step === "mood") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-app relative">
        <div className="absolute top-4 right-4 z-20">
          <ThemeToggle compact />
        </div>
        <div className="greeting-glow absolute inset-0 pointer-events-none" />
        <div className="card max-w-3xl w-full relative z-10">
          <Link
            href="/professionals"
            className="flex items-center justify-center gap-2 w-full mb-6 py-4 rounded-2xl border-2 border-red-700/50 bg-red-900/20 text-red-300 font-semibold hover:bg-red-900/30 transition-colors"
          >
            <AlertTriangle className="w-5 h-5" />
            {t(language, "urgentHelp")}
          </Link>

          <p className="text-sm text-accent mb-2">{t(language, "stepMood")}</p>
          <h1 className="text-heading font-bold text-primary mb-2 text-center">{t(language, "moodCheck")}</h1>
          <p className="text-body-lg text-muted mb-8 text-center">{t(language, "moodCheckHint")}</p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {moods.map(({ key, emoji }) => (
              <button
                key={key}
                onClick={() => setSelectedMood(key)}
                className={`card flex flex-col items-center gap-3 py-8 transition-all ${
                  selectedMood === key ? "ring-2 ring-accent-muted/50 border-accent-muted/30" : "hover:border-soft"
                }`}
              >
                <span className="text-5xl lg:text-6xl">{emoji}</span>
                <span className="font-semibold text-body-lg text-primary">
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
                className="input-field resize-none h-24 mb-4"
              />
              <button onClick={handleMoodContinue} className="btn-primary w-full">
                {t(language, "continueToAssessment")}
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-app relative">
      <div className="absolute top-4 right-4 z-20">
        <ThemeToggle compact />
      </div>
      <div className="greeting-glow absolute inset-0 pointer-events-none" />
      <div className="relative z-10 text-center mb-10 animate-fade-in-up max-w-2xl">
        <div className="text-6xl lg:text-7xl mb-6">🌿</div>
        <h1 className="text-display font-bold text-primary mb-3">SelamMind</h1>
        <p className="text-body-lg text-muted">{t(language, "welcomeSubtitle")}</p>
        <p className="text-sm text-muted mt-2">{t(language, "onboardingHint")}</p>
      </div>

      <div className="card w-full max-w-2xl relative z-10 animate-fade-in">
        <h2 className="text-heading font-semibold text-primary mb-6 text-center">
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
              className={`py-6 px-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${
                language === code
                  ? "border-accent bg-accent-muted text-primary"
                  : "border-soft hover:border-accent-muted/40 text-secondary"
              }`}
            >
              <span className="text-4xl">{flag}</span>
              <span className="font-semibold text-body-lg">{label}</span>
            </button>
          ))}
        </div>
        <button
          onClick={() => setStep("mood")}
          disabled={!langSelected}
          className="btn-primary w-full mt-8 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {t(language, "continue")}
        </button>
      </div>
    </div>
  );
}
