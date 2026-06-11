"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { api } from "@/lib/api";
import AppShell from "@/components/AppShell";
import MoodHistoryViz from "@/components/MoodHistoryViz";
import WellnessPicks from "@/components/WellnessPicks";
import { getBooksForMood } from "@/lib/bookRecommendations";
import { getExperiencesForMood } from "@/lib/experienceRecommendations";
import type { BookPick } from "@/lib/bookRecommendations";
import type { ExperiencePick } from "@/lib/experienceRecommendations";

const moods = [
  { key: "great", emoji: "😊" },
  { key: "fine", emoji: "🙂" },
  { key: "stressed", emoji: "😔" },
  { key: "overwhelmed", emoji: "😞" },
] as const;

const moodLabels: Record<string, "great" | "fine" | "stressed" | "overwhelmed"> = {
  great: "great",
  fine: "fine",
  stressed: "stressed",
  overwhelmed: "overwhelmed",
};

export default function MoodPage() {
  const { language, token, isGuest, isLoading, logMoodEntry } = useApp();
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);
  const [showAssessmentPrompt, setShowAssessmentPrompt] = useState(false);
  const [moodBookPicks, setMoodBookPicks] = useState<BookPick[]>([]);
  const [moodExperiencePicks, setMoodExperiencePicks] = useState<ExperiencePick[]>([]);
  const [history, setHistory] = useState<Array<{ mood: string; notes?: string | null; created_at: string }>>([]);

  useEffect(() => {
    if (!isLoading && localStorage.getItem("onboardingComplete") !== "true") router.push("/");
  }, [isLoading, router]);

  useEffect(() => {
    if (token) {
      api.getMoodHistory().then(setHistory).catch(() => {});
    } else {
      const local = localStorage.getItem("moodHistory");
      if (local) setHistory(JSON.parse(local));
    }
  }, [token, saved]);

  const handleSave = async () => {
    if (!selected) return;
    const moodToSave = selected;
    await logMoodEntry(moodToSave, notes || undefined);
    setSaved(true);
    setSelected(null);
    setNotes("");
    setHistory((prev) => [{ mood: moodToSave, notes, created_at: new Date().toISOString() }, ...prev].slice(0, 30));

    setMoodBookPicks(getBooksForMood(moodToSave, language, moodToSave === "great" || moodToSave === "fine" ? 1 : 2));
    setMoodExperiencePicks(getExperiencesForMood(moodToSave, language));

    if (moodToSave === "stressed" || moodToSave === "overwhelmed") {
      setShowAssessmentPrompt(true);
    }
  };

  if (isLoading) return null;

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-10">
        <p className="text-muted italic mb-4">&ldquo;{t(language, "moodQuote")}&rdquo;</p>
        <h1 className="font-display text-heading sm:text-3xl lg:text-4xl font-bold text-primary mb-2">
          {t(language, "moodCheck")}
        </h1>
        {isGuest && <p className="text-sm text-muted mb-4">{t(language, "guestMode")}</p>}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 my-6 sm:my-8">
          {moods.map(({ key, emoji }) => (
            <button
              key={key}
              onClick={() => setSelected(key)}
              className={`card clickable-card flex flex-col items-center gap-2 sm:gap-3 py-6 sm:py-8 ${
                selected === key ? "ring-2 ring-accent-muted/50 border-accent-muted/30" : ""
              }`}
            >
              <span className="text-4xl sm:text-5xl">{emoji}</span>
              <span className="font-semibold text-sm sm:text-body-lg text-primary">
                {t(language, moodLabels[key])}
              </span>
            </button>
          ))}
        </div>

        {selected && (
          <div className="card mb-6">
            <textarea
              placeholder={t(language, "moodNotesPlaceholder")}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="input-field resize-none h-20 sm:h-24 mb-3"
            />
            <button onClick={handleSave} className="btn-primary w-full">
              {saved ? "✓ " + t(language, "saved") : t(language, "send")}
            </button>
          </div>
        )}

        {saved && (moodBookPicks.length > 0 || moodExperiencePicks.length > 0) && (
          <WellnessPicks books={moodBookPicks} experiences={moodExperiencePicks} language={language} />
        )}

        {showAssessmentPrompt && (
          <div className="card mb-6 border-accent-muted/30 text-center">
            <span className="text-4xl block mb-3">🌱</span>
            <h3 className="font-display font-semibold text-primary mb-2">{t(language, "assessmentPromptTitle")}</h3>
            <p className="text-muted mb-4">{t(language, "assessmentPromptMessage")}</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <Link href="/assessment" className="btn-primary flex-1 text-center">
                {t(language, "yesTakeAssessment")}
              </Link>
              <button onClick={() => setShowAssessmentPrompt(false)} className="btn-secondary flex-1">
                {t(language, "maybeLater")}
              </button>
            </div>
          </div>
        )}

        <h2 className="font-display font-semibold text-secondary mb-4 text-body-lg">{t(language, "moodHistory")}</h2>
        {history.length === 0 ? (
          <p className="text-muted mb-6">{t(language, "noMoodLogs")}</p>
        ) : (
          <>
            <MoodHistoryViz history={history} language={language} />
            <div className="space-y-2 mt-6">
              <h3 className="text-sm font-medium text-muted">{t(language, "recentEntries")}</h3>
              {history.slice(0, 5).map((log, i) => {
                const moodEmoji = moods.find((m) => m.key === log.mood)?.emoji || "😐";
                return (
                  <div key={i} className="flex items-center gap-3 p-4 bg-card rounded-xl border border-soft">
                    <span className="text-2xl">{moodEmoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-primary">
                        {t(language, moodLabels[log.mood] || "fine")}
                      </p>
                      {log.notes && <p className="text-sm text-muted truncate">{log.notes}</p>}
                      <p className="text-sm text-muted">{new Date(log.created_at).toLocaleDateString()}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}
