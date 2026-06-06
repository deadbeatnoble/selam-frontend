"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { api } from "@/lib/api";
import AppShell from "@/components/AppShell";

const moods = [
  { key: "great", emoji: "😀" },
  { key: "fine", emoji: "🙂" },
  { key: "stressed", emoji: "😔" },
  { key: "overwhelmed", emoji: "😭" },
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
    await logMoodEntry(selected, notes || undefined);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    setSelected(null);
    setNotes("");
    setHistory((prev) => [{ mood: selected, notes, created_at: new Date().toISOString() }, ...prev].slice(0, 30));
  };

  if (isLoading) return null;

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto p-6 lg:p-10">
        <h1 className="text-heading lg:text-4xl font-bold text-primary mb-2">{t(language, "moodCheck")}</h1>
        {isGuest && <p className="text-sm text-muted mb-4">{t(language, "guestMode")}</p>}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-8">
          {moods.map(({ key, emoji }) => (
            <button
              key={key}
              onClick={() => setSelected(key)}
              className={`card flex flex-col items-center gap-3 py-8 lg:py-10 transition-all ${
                selected === key ? "ring-2 ring-accent-muted/50 border-accent-muted/30" : "hover:border-soft"
              }`}
            >
              <span className="text-5xl lg:text-6xl">{emoji}</span>
              <span className="font-semibold text-body-lg text-primary">{t(language, moodLabels[key])}</span>
            </button>
          ))}
        </div>

        {selected && (
          <div className="card mb-6">
            <textarea
              placeholder={t(language, "moodNotesPlaceholder")}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="input-field resize-none h-24 mb-3"
            />
            <button onClick={handleSave} className="btn-primary w-full">
              {saved ? "✓" : t(language, "send")}
            </button>
          </div>
        )}

        <h2 className="font-semibold text-secondary mb-3 text-body-lg">{t(language, "moodHistory")}</h2>
        {history.length === 0 ? (
          <p className="text-muted">{t(language, "noMoodLogs")}</p>
        ) : (
          <div className="space-y-2">
            {history.slice(0, 10).map((log, i) => {
              const moodEmoji = moods.find((m) => m.key === log.mood)?.emoji || "😐";
              return (
                <div key={i} className="flex items-center gap-3 p-4 bg-card rounded-xl border border-soft">
                  <span className="text-3xl">{moodEmoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-body-lg text-primary">{t(language, moodLabels[log.mood] || "fine")}</p>
                    {log.notes && <p className="text-sm text-muted truncate">{log.notes}</p>}
                    <p className="text-sm text-muted">{new Date(log.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}
