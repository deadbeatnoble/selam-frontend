"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { api } from "@/lib/api";
import AppShell from "@/components/AppShell";
import RiskBadge from "@/components/RiskBadge";

interface Question {
  id: number;
  category: string;
  text: string;
}

export default function AssessmentPage() {
  const { language, token, isLoading } = useApp();
  const router = useRouter();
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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
        setOptions(start.options);
        if (existing) setResult(existing);
        else if (!token) {
          const guest = localStorage.getItem("guestAssessment");
          if (guest) setResult(JSON.parse(guest));
        }
      })
      .catch(() => setError("Could not load assessment"))
      .finally(() => setLoading(false));
  }, [token, language]);

  const handleAnswer = (score: number) => {
    const newAnswers = { ...answers, [questions[currentQ].id]: score };
    setAnswers(newAnswers);

    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      submitAssessment(newAnswers);
    }
  };

  const submitAssessment = async (finalAnswers: Record<number, number>) => {
    const answerList = Object.entries(finalAnswers).map(([id, score]) => ({
      question_id: Number(id),
      score,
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
      setError("Could not save assessment");
    }
  };

  const retake = () => {
    setResult(null);
    setCurrentQ(0);
    setAnswers({});
    setError("");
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

  if (questions.length === 0) {
    return (
      <AppShell>
        <div className="max-w-lg mx-auto p-6 text-center">
          <p className="text-red-400 mb-4">{error || "Assessment unavailable"}</p>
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
        <div className="max-w-3xl mx-auto p-6 lg:p-10">
          <h1 className="text-heading font-bold text-primary mb-6">{t(language, "assessment")}</h1>

          <div className="card text-center mb-6">
            <RiskBadge level={result.risk_level} language={language} />
            <div className="grid grid-cols-3 gap-4 mt-6">
              {[
                { label: t(language, "stress"), score: result.stress_score, color: "text-orange-500" },
                { label: t(language, "anxiety"), score: result.anxiety_score, color: "text-yellow-500" },
                { label: t(language, "depression"), score: result.depression_score, color: "text-red-500" },
              ].map((item) => (
                <div key={item.label}>
                  <p className={`text-3xl font-bold ${item.color}`}>{item.score}</p>
                  <p className="text-sm text-muted">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card mb-6">
            <h3 className="font-semibold text-primary mb-2">{t(language, "recommendation")}</h3>
            <p className="text-muted text-body-lg">{result.recommendation}</p>
          </div>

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
      <div className="max-w-3xl mx-auto p-6 lg:p-10">
        <h1 className="text-heading font-bold text-primary mb-2">{t(language, "assessment")}</h1>

        <div className="w-full bg-surface rounded-full h-3 mb-6">
          <div className="bg-teal h-3 rounded-full transition-all" style={{ width: `${progress}%` }} />
        </div>

        <p className="text-sm text-muted mb-2">
          {currentQ + 1} / {questions.length}
        </p>

        <div className="card mb-6">
          <p className="text-body-lg font-medium text-primary mb-6">{question.text}</p>
          <div className="space-y-2">
            {options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                className="w-full text-left px-5 py-4 lg:py-5 rounded-xl border border-soft hover:border-accent-muted/40 hover:bg-accent-muted/10 transition-all text-primary text-body-lg"
              >
                {opt}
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
