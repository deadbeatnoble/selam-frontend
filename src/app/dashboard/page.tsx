"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Heart, MessageCircle, ClipboardList, Users, Wind, Moon, Music, PenLine, BookOpen, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { api } from "@/lib/api";
import AppShell from "@/components/AppShell";
import RiskBadge from "@/components/RiskBadge";
import { getBookForMood, getTodayMoodFromLocal, isToday, BookPick } from "@/lib/bookRecommendations";

export default function DashboardPage() {
  const { language, user, token, isGuest, isLoading } = useApp();
  const router = useRouter();
  const [assessment, setAssessment] = useState<{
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
      api.getAssessmentResult().then(setAssessment).catch(() => {});
    } else {
      const guest = localStorage.getItem("guestAssessment");
      if (guest) setAssessment(JSON.parse(guest));
    }
  }, [token]);

  useEffect(() => {
    const loadBookPick = async () => {
      if (token) {
        try {
          const history = await api.getMoodHistory();
          const todayLog = history.find((log) => isToday(log.created_at));
          if (todayLog) {
            setBookPick(getBookForMood(todayLog.mood, language));
            setDismissedBook(false);
            return;
          }
        } catch {
          /* fall through to local */
        }
      }
      const local = getTodayMoodFromLocal();
      if (local) {
        setBookPick(getBookForMood(local.mood, language));
        setDismissedBook(false);
      } else {
        setBookPick(null);
      }
    };
    loadBookPick();
    window.addEventListener("moodUpdated", loadBookPick);
    return () => window.removeEventListener("moodUpdated", loadBookPick);
  }, [token, language]);

  if (isLoading) return null;

  const quickActions = [
    { href: "/mood", icon: Heart, label: t(language, "moodCheck"), color: "bg-accent-muted/15 text-accent" },
    { href: "/chat", icon: MessageCircle, label: t(language, "aiCompanion"), color: "bg-mint/10 text-mint" },
    { href: "/assessment", icon: ClipboardList, label: t(language, "assessment"), color: "bg-teal-dark/20 text-accent" },
    { href: "/professionals", icon: Users, label: t(language, "professionalHelp"), color: "bg-slate-700/30 text-secondary" },
  ];

  const wellnessItems = [
    { icon: Wind, label: t(language, "stressRelief"), href: "/chat?type=breathing" },
    { icon: Moon, label: t(language, "sleepSupport"), href: "/wellness" },
    { icon: Music, label: t(language, "focusMusic"), href: "/wellness" },
    { icon: PenLine, label: t(language, "journal"), href: "/mood" },
  ];

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto p-6 lg:p-10">
        <div className="mb-8 lg:mb-10">
          <h1 className="text-heading lg:text-4xl font-bold text-primary">
            {user ? `${t(language, "welcomeBack")}, ${user.name.split(" ")[0]}` : t(language, "greetingTitle")} 🌿
          </h1>
          <p className="text-body-lg text-muted mt-2">
            {isGuest ? t(language, "guestMode") : t(language, "dailyCheckIn")}
          </p>
          {isGuest && (
            <Link href="/auth" className="inline-block mt-3 text-accent hover:text-accent text-body-lg font-medium">
              {t(language, "loginToSave")} →
            </Link>
          )}
        </div>

        {bookPick && !dismissedBook && (
          <div className="card mb-6 lg:mb-8 border-accent-muted/30 bg-gradient-to-br from-[var(--accent-muted)]/10 to-[var(--bg-card)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-muted/5 rounded-full blur-2xl -mr-10 -mt-10" />
            <div className="relative flex items-start gap-4">
              <div className="p-3 bg-accent-muted/20 rounded-xl flex-shrink-0">
                <Sparkles className="w-6 h-6 text-accent" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-1">{t(language, "todaysBookPick")}</p>
                <h3 className="font-bold text-primary text-body-lg">{bookPick.title}</h3>
                <p className="text-sm text-accent">{bookPick.author}</p>
                <p className="text-sm text-muted mt-2">{bookPick.reason}</p>
                <p className="text-sm text-muted mt-1">{bookPick.description}</p>
              </div>
              <button
                onClick={() => setDismissedBook(true)}
                className="text-muted hover:text-secondary text-sm flex-shrink-0"
                aria-label="Dismiss"
              >
                ✕
              </button>
            </div>
            <Link
              href="/chat?type=books"
              className="inline-flex items-center gap-2 mt-4 text-accent font-medium text-sm hover:underline"
            >
              <BookOpen className="w-4 h-4" />
              {t(language, "moreBookPicks")}
            </Link>
          </div>
        )}

        {!bookPick && (
          <Link href="/mood" className="card mb-6 lg:mb-8 block hover:border-accent-muted/30 transition-colors border-dashed">
            <div className="flex items-center gap-3 text-muted">
              <BookOpen className="w-5 h-5 text-accent" />
              <p className="text-body-lg">{t(language, "logMoodForBook")}</p>
            </div>
          </Link>
        )}

        {assessment && (
          <div className="card mb-6 lg:mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-primary text-body-lg">{t(language, "riskScore")}</h2>
              <RiskBadge level={assessment.risk_level} language={language} />
            </div>
            <div className="grid grid-cols-3 gap-3 lg:gap-6">
              {[
                { label: t(language, "stress"), score: assessment.stress_score, color: "text-orange-400" },
                { label: t(language, "anxiety"), score: assessment.anxiety_score, color: "text-yellow-400" },
                { label: t(language, "depression"), score: assessment.depression_score, color: "text-red-400" },
              ].map((item) => (
                <div key={item.label} className="text-center p-4 lg:p-6 bg-surface rounded-xl">
                  <p className={`text-3xl lg:text-4xl font-bold ${item.color}`}>{item.score}</p>
                  <p className="text-sm text-muted mt-1">{item.label}</p>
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

        {!assessment && (
          <Link href="/assessment" className="card mb-6 lg:mb-8 block hover:border-accent-muted/30 transition-colors">
            <p className="text-center text-accent font-medium text-body-lg">{t(language, "takeAssessment")} →</p>
          </Link>
        )}

        <p className="text-sm text-muted mb-4">{t(language, "professionalOnlyWhenNeeded")}</p>

        <h2 className="font-semibold text-secondary mb-3 text-body-lg">{t(language, "dashboard")}</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-8 lg:mb-10">
          {quickActions.map(({ href, icon: Icon, label, color }) => (
            <Link key={href} href={href} className="card flex flex-col items-center gap-3 hover:border-accent-muted/20 transition-colors py-6 lg:py-8">
              <div className={`p-3.5 lg:p-4 rounded-xl ${color}`}>
                <Icon className="w-7 h-7 lg:w-8 lg:h-8" />
              </div>
              <span className="text-body-lg font-medium text-secondary text-center">{label}</span>
            </Link>
          ))}
        </div>

        <h2 className="font-semibold text-secondary mb-3 text-body-lg">{t(language, "wellnessHub")}</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-4">
          {wellnessItems.map(({ icon: Icon, label, href }) => (
            <Link key={label} href={href} className="card flex items-center gap-4 hover:border-accent-muted/20 transition-colors py-4 lg:py-5">
              <Icon className="w-6 h-6 lg:w-7 lg:h-7 text-accent" />
              <span className="text-body-lg font-medium text-secondary">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
