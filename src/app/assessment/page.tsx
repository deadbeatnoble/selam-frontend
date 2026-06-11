"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { api } from "@/lib/api";
import AppShell from "@/components/AppShell";
import RiskBadge from "@/components/RiskBadge";
import { getBooksForAssessment, type BookPick } from "@/lib/bookRecommendations";
import { getExperiencesForAssessment, type ExperiencePick } from "@/lib/experienceRecommendations";
import WellnessPicks from "@/components/WellnessPicks";

interface QuestionOption {
  label: string;
  score: number;
}

interface Question {
  id: number;
  section?: string;
  category: string;
  text: string;
  options?: QuestionOption[];
}

export default function AssessmentPage() {
  const { language, token, isLoading } = useApp();
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<{
    total_score?: number;
    stress_score: number;
    anxiety_score: number;
    depression_score: number;
    risk_level: string;
    risk_tier?: string;
    recommendation: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [evaluating, setEvaluating] = useState(false);
  const [error, setError] = useState("");
  const [bookPicks, setBookPicks] = useState<BookPick[]>([]);
  const [experiencePicks, setExperiencePicks] = useState<ExperiencePick[]>([]);

  const loadWellnessPicks = (data: {
    risk_level: string;
    stress_score: number;
    anxiety_score: number;
    depression_score: number;
  }) => {
    const scores = {
      risk_level: data.risk_level,
      stress_score: data.stress_score,
      anxiety_score: data.anxiety_score,
      depression_score: data.depression_score,
    };
    setBookPicks(getBooksForAssessment(data.risk_level, language, scores, 3));
    setExperiencePicks(getExperiencesForAssessment(data.risk_level, language, scores));
  };

  useEffect(() => {
    if (!isLoading && localStorage.getItem("onboardingComplete") !== "true") router.push("/");
  }, [isLoading, router]);

  useEffect(() => {
    const load = token
      ? Promise.all([api.startAssessment(), api.getAssessmentResult()])
      : Promise.all([api.getAssessmentQuestions(language), Promise.resolve(null)]);

    load
      .then(([start, existing]) => {
        setQuestions(start.questions);
        if (existing) {
          setResult(existing);
          loadWellnessPicks(existing);
        } else if (!token) {
          const guest = localStorage.getItem("guestAssessment");
          if (guest) {
            const parsed = JSON.parse(guest);
            setResult(parsed);
            loadWellnessPicks(parsed);
          }
        }
      })
      .catch(() => setError("Could not load assessment"))
      .finally(() => setLoading(false));
  }, [token, language]);

  const submitAssessment = async (finalAnswers: Record<number, number>) => {
    const answerList = Object.entries(finalAnswers).map(([id, score]) => ({
      question_id: Number(id),
      score,
    }));
    try {
      if (token) {
        const res = await api.submitAssessment(answerList);
        setResult(res);
        loadWellnessPicks(res);
      } else {
        const res = await api.submitAssessmentGuest(answerList, language);
        setResult(res);
        localStorage.setItem("guestAssessment", JSON.stringify(res));
        loadWellnessPicks(res);
      }
    } catch {
      setError("Could not save assessment");
    } finally {
      setEvaluating(false);
    }
  };

  const handleAnswer = (score: number) => {
    const newAnswers = { ...answers, [questions[currentQ].id]: score };
    setAnswers(newAnswers);

    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setEvaluating(true);
      submitAssessment(newAnswers);
    }
  };

  const retake = () => {
    setResult(null);
    setBookPicks([]);
    setExperiencePicks([]);
    setCurrentQ(0);
    setAnswers({});
    setError("");
    setEvaluating(false);
  };

  if (isLoading) return null;

  if (loading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[50vh]">
          <p className="text-accent animate-pulse">{t(language, "loadingAssessment")}</p>
        </div>
      </AppShell>
    );
  }

  if (evaluating) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center">
          <span className="text-5xl mb-6 animate-pulse-soft">🌱</span>
          <h2 className="font-display text-heading font-bold text-primary mb-3">
            {t(language, "evaluatingTitle")}
          </h2>
          <p className="text-body-lg text-muted max-w-md">{t(language, "evaluatingMessage")}</p>
          <div className="flex gap-2 mt-8">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ animationDelay: "0.2s" }} />
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ animationDelay: "0.4s" }} />
          </div>
        </div>
      </AppShell>
    );
  }

  if (questions.length === 0) {
    return (
      <AppShell>
        <div className="max-w-lg mx-auto p-6 text-center">
          <p className="text-muted mb-4">{error || "Assessment unavailable"}</p>
          <button onClick={() => window.location.reload()} className="btn-primary">
            Retry
          </button>
        </div>
      </AppShell>
    );
  }

  if (result) {
    return (
      <AppShell>
        <div className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-10">
          <h1 className="font-display text-heading font-bold text-primary mb-6">{t(language, "assessmentComplete")}</h1>

          <div className="card text-center mb-6">
            <RiskBadge level={result.risk_level} language={language} />
            {result.total_score !== undefined && (
              <p className="text-4xl font-bold text-accent mt-4">
                {result.total_score}<span className="text-lg text-muted font-normal"> / 30</span>
              </p>
            )}
            <p className="text-sm text-muted mt-1">{t(language, "totalScore")}</p>
            <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-6">
              {[
                { label: t(language, "moodSection"), score: result.stress_score, emoji: "🌸" },
                { label: t(language, "anxiety"), score: result.anxiety_score, emoji: "💭" },
                { label: t(language, "wellbeingSection"), score: result.depression_score, emoji: "🌿" },
              ].map((item) => (
                <div key={item.label} className="p-3 sm:p-4 bg-surface rounded-xl">
                  <span className="text-2xl block mb-1">{item.emoji}</span>
                  <p className="text-2xl sm:text-3xl font-bold text-accent">{item.score}%</p>
                  <p className="text-xs sm:text-sm text-muted">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card mb-6">
            <h3 className="font-semibold text-primary mb-2">{t(language, "recommendation")}</h3>
            <p className="text-muted text-body-lg">{result.recommendation}</p>
          </div>

          {(bookPicks.length > 0 || experiencePicks.length > 0) && (
            <WellnessPicks books={bookPicks} experiences={experiencePicks} language={language} />
          )}

          {result.risk_level === "red" && (
            <Link href="/professionals" className="btn-primary w-full block text-center mb-3">
              {t(language, "viewProfessionals")}
            </Link>
          )}

          {!token && (
            <Link href="/auth" className="btn-secondary w-full block text-center mb-3">
              {t(language, "loginToSave")}
            </Link>
          )}

          <button onClick={retake} className="btn-secondary w-full">
            {t(language, "takeAssessment")}
          </button>
        </div>
      </AppShell>
    );
  }

  const question = questions[currentQ];
  const progress = ((currentQ + 1) / questions.length) * 100;

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-10">
        <p className="text-sm text-muted italic mb-4">&ldquo;{t(language, "assessmentQuote")}&rdquo;</p>
        <h1 className="font-display text-heading font-bold text-primary mb-2">{t(language, "assessment")}</h1>
        <p className="text-body-lg text-muted mb-6">{t(language, "assessmentIntro")}</p>

        <div className="w-full bg-surface rounded-full h-2.5 mb-4">
          <div className="bg-accent h-2.5 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <p className="text-sm text-muted mb-4">
          {currentQ + 1} / {questions.length}
        </p>

        <div className="card mb-6">
          {question.section && (
            <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-2">{question.section}</p>
          )}
          <p className="text-body-lg font-medium text-primary mb-6">{question.text}</p>
          <div className="space-y-2">
            {(question.options ?? []).map((opt) => (
              <button
                key={opt.score}
                onClick={() => handleAnswer(opt.score)}
                className="w-full text-left px-4 sm:px-5 py-4 rounded-xl border border-soft hover:border-accent hover:bg-accent-muted/15 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 text-primary text-body-lg cursor-pointer"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {currentQ > 0 && (
          <button onClick={() => setCurrentQ(currentQ - 1)} className="btn-secondary w-full">
            {t(language, "previous")}
          </button>
        )}
      </div>
    </AppShell>
  );
}
