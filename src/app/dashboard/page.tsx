"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { api } from "@/lib/api";
import AppShell from "@/components/AppShell";
import RiskBadge from "@/components/RiskBadge";
import { getBookForAssessment, BookPick } from "@/lib/bookRecommendations";

export default function DashboardPage() {
  const { language, user, token, isGuest, isLoading } = useApp();
  const router = useRouter();
  const [assessment, setAssessment] = useState<{
    total_score?: number;
    stress_score: number;
    anxiety_score: number;
    depression_score: number;
    risk_level: string;
    recommendation: string;
  } | null>(null);
  const [bookPick, setBookPick] = useState<BookPick | null>(null);
  const [dismissedBook, setDismissedBook] = useState(false);

  useEffect(() => {
    if (!isLoading && localStorage.getItem("onboardingComplete") !== "true") {
      router.push("/");
    }
  }, [isLoading, router]);

  useEffect(() => {
    if (token) {
      api.getAssessmentResult().then((res) => {
        if (res) {
          setAssessment(res);
          setBookPick(getBookForAssessment(res.risk_level, language));
        }
      }).catch(() => {});
    } else {
      const guest = localStorage.getItem("guestAssessment");
      if (guest) {
        const parsed = JSON.parse(guest);
        setAssessment(parsed);
        setBookPick(getBookForAssessment(parsed.risk_level, language));
      }
    }
  }, [token, language]);

  if (isLoading) return null;

  const quickActions = [
    { href: "/mood", emoji: "💚", label: t(language, "moodCheck"), color: "bg-accent-muted/15" },
    { href: "/assessment", emoji: "📋", label: t(language, "assessment"), color: "bg-teal-dark/20" },
    { href: "/professionals", emoji: "🩺", label: t(language, "professionalHelp"), color: "bg-slate-700/30" },
    { href: "/wellness", emoji: "🧘", label: t(language, "wellnessHub"), color: "bg-mint/10" },
  ];

  const wellnessItems = [
    { emoji: "🌬️", label: t(language, "breathingExercise"), href: "/breathing" },
    { emoji: "📚", label: t(language, "studyPlanner"), href: "/chat?type=study_plan" },
  ];

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-10 relative z-10">
        <div className="mb-6 sm:mb-8 lg:mb-10">
          <h1 className="font-display text-heading sm:text-3xl lg:text-4xl font-bold text-primary">
            {user ? `${t(language, "welcomeBack")}, ${user.name.split(" ")[0]}` : t(language, "greetingTitle")} 🌿
          </h1>
          <p className="text-body-lg text-muted mt-2 italic">
            &ldquo;{t(language, "dashboardQuote")}&rdquo;
          </p>
          {isGuest && (
            <Link href="/auth" className="inline-block mt-3 text-accent hover:text-accent text-body-lg font-medium hover-underline">
              {t(language, "loginToSave")} →
            </Link>
          )}
        </div>

        {!assessment && (
          <Link href="/assessment" className="card clickable-card mb-6 lg:mb-8 block border-dashed">
            <div className="flex items-center gap-4 py-2">
              <span className="text-4xl">📋</span>
              <div>
                <p className="font-semibold text-primary text-body-lg">{t(language, "takeAssessment")}</p>
                <p className="text-sm text-muted">{t(language, "assessmentIntro")}</p>
              </div>
            </div>
          </Link>
        )}

        {assessment && (
          <div className="card mb-6 lg:mb-8">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <h2 className="font-semibold text-primary text-body-lg">{t(language, "riskScore")}</h2>
              <RiskBadge level={assessment.risk_level} language={language} />
            </div>
            {assessment.total_score !== undefined && (
              <p className="text-center text-3xl font-bold text-accent mb-4">
                {assessment.total_score}<span className="text-base text-muted font-normal"> / 30</span>
              </p>
            )}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:gap-6">
              {[
                { label: t(language, "moodSection"), score: assessment.stress_score, emoji: "🌸" },
                { label: t(language, "anxiety"), score: assessment.anxiety_score, emoji: "💭" },
                { label: t(language, "wellbeingSection"), score: assessment.depression_score, emoji: "🌿" },
              ].map((item) => (
                <div key={item.label} className="text-center p-3 sm:p-4 lg:p-6 bg-surface rounded-xl">
                  <span className="text-xl sm:text-2xl block mb-1">{item.emoji}</span>
                  <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-accent">{item.score}%</p>
                  <p className="text-xs sm:text-sm text-muted mt-1">{item.label}</p>
                </div>
              ))}
            </div>
            {assessment.risk_level === "red" && (
              <Link href="/professionals" className="btn-primary w-full mt-4 block text-center">
                {t(language, "viewProfessionals")}
              </Link>
            )}
          </div>
        )}

        {bookPick && !dismissedBook && assessment && (
          <div className="card mb-6 lg:mb-8 border-accent-muted/30 relative overflow-hidden">
            <div className="flex items-start gap-3 sm:gap-4">
              <span className="text-3xl sm:text-4xl flex-shrink-0">📚</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-1">
                  {t(language, "assessmentBookPick")}
                </p>
                <h3 className="font-bold text-primary text-body-lg">{bookPick.title}</h3>
                <p className="text-sm text-accent">{bookPick.author}</p>
                <p className="text-sm text-muted mt-2">{bookPick.reason}</p>
                <p className="text-sm text-muted mt-1">{bookPick.description}</p>
              </div>
              <button
                onClick={() => setDismissedBook(true)}
                className="text-muted hover:text-secondary text-sm flex-shrink-0 calm-focus"
                aria-label="Dismiss"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        <p className="text-sm text-muted mb-4">{t(language, "professionalOnlyWhenNeeded")}</p>

        <h2 className="font-semibold text-secondary mb-3 text-body-lg">{t(language, "dashboard")}</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-6 sm:mb-8 lg:mb-10">
          {quickActions.map(({ href, emoji, label, color }) => (
            <Link
              key={href}
              href={href}
              className="card clickable-card flex flex-col items-center gap-2 sm:gap-3 py-5 sm:py-6 lg:py-8"
            >
              <div className={`p-3 sm:p-3.5 rounded-xl transition-transform duration-300 group-hover:scale-110 ${color}`}>
                <span className="text-2xl sm:text-3xl">{emoji}</span>
              </div>
              <span className="text-sm sm:text-body-lg font-medium text-secondary text-center">{label}</span>
            </Link>
          ))}
        </div>

        <h2 className="font-semibold text-secondary mb-3 text-body-lg">{t(language, "wellnessHub")}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
          {wellnessItems.map(({ emoji, label, href }) => (
            <Link
              key={label}
              href={href}
              className="card clickable-card flex items-center gap-3 sm:gap-4 py-4 lg:py-5"
            >
              <span className="text-2xl sm:text-3xl">{emoji}</span>
              <span className="text-body-lg font-medium text-primary">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
