"use client";

import { useMemo } from "react";
import Link from "next/link";
import { t, Language } from "@/lib/i18n";

interface MoodLog {
  mood: string;
  notes?: string | null;
  created_at: string;
}

const MOOD_SCORE: Record<string, number> = {
  great: 4,
  fine: 3,
  stressed: 2,
  overwhelmed: 1,
};

const MOOD_COLOR: Record<string, string> = {
  great: "bg-emerald-400",
  fine: "bg-teal-400",
  stressed: "bg-amber-400",
  overwhelmed: "bg-rose-400",
};

const MOOD_EMOJI: Record<string, string> = {
  great: "😊",
  fine: "🙂",
  stressed: "😔",
  overwhelmed: "😞",
};

function dayKey(d: Date) {
  return d.toDateString();
}

export default function MoodHistoryViz({
  history,
  language,
}: {
  history: MoodLog[];
  language: Language;
}) {
  const analysis = useMemo(() => {
    const last14: Array<{ date: Date; mood: string | null; score: number }> = [];
    const today = new Date();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const entry = history.find((h) => dayKey(new Date(h.created_at)) === dayKey(d));
      last14.push({
        date: d,
        mood: entry?.mood ?? null,
        score: entry ? MOOD_SCORE[entry.mood] ?? 2 : 0,
      });
    }

    const logged = last14.filter((d) => d.mood);
    const avg = logged.length
      ? logged.reduce((s, d) => s + d.score, 0) / logged.length
      : 0;

    const best = logged.reduce(
      (b, d) => (d.score > (b?.score ?? 0) ? d : b),
      null as (typeof logged)[0] | null
    );
    const tough = logged.filter((d) => d.score <= 2).length;
    const greatDays = logged.filter((d) => d.score >= 4).length;

    const moodCounts: Record<string, number> = {};
    history.forEach((h) => {
      moodCounts[h.mood] = (moodCounts[h.mood] || 0) + 1;
    });
    const dominant = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0]?.[0];

    let recommendation = t(language, "moodRecDefault");
    if (logged.length === 0) recommendation = t(language, "moodRecStart");
    else if (avg >= 3.5) recommendation = t(language, "moodRecGreat");
    else if (avg >= 2.5) recommendation = t(language, "moodRecBalanced");
    else if (tough >= 3) recommendation = t(language, "moodRecTough");
    else recommendation = t(language, "moodRecGentle");

    return { last14, avg, best, tough, greatDays, dominant, recommendation, loggedCount: logged.length };
  }, [history, language]);

  const maxScore = 4;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: t(language, "moodAvg"), value: analysis.loggedCount ? analysis.avg.toFixed(1) : "—", emoji: "📊" },
          { label: t(language, "moodGreatDays"), value: analysis.greatDays, emoji: "🌟" },
          { label: t(language, "moodToughDays"), value: analysis.tough, emoji: "🌧️" },
          {
            label: t(language, "moodBestDay"),
            value: analysis.best
              ? analysis.best.date.toLocaleDateString(undefined, { weekday: "short" })
              : "—",
            emoji: analysis.best?.mood ? MOOD_EMOJI[analysis.best.mood] : "✨",
          },
        ].map((stat) => (
          <div key={stat.label} className="card py-4 text-center">
            <span className="text-2xl block mb-1">{stat.emoji}</span>
            <p className="text-xl font-bold text-accent">{stat.value}</p>
            <p className="text-xs text-muted mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="font-display font-semibold text-primary mb-1">{t(language, "moodTrend")}</h3>
        <p className="text-sm text-muted mb-5">{t(language, "moodTrendHint")}</p>

        <div className="flex items-end justify-between gap-1.5 sm:gap-2 h-36 px-1">
          {analysis.last14.map((day, i) => {
            const height = day.score ? `${(day.score / maxScore) * 100}%` : "8%";
            const color = day.mood ? MOOD_COLOR[day.mood] : "bg-elevated";
            const isToday = dayKey(day.date) === dayKey(new Date());
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5 min-w-0">
                <div className="w-full flex items-end justify-center h-28">
                  <div
                    className={`w-full max-w-[2rem] rounded-t-lg transition-all duration-500 ${color} ${
                      isToday ? "ring-2 ring-accent ring-offset-1 ring-offset-[var(--bg-card)]" : ""
                    } ${!day.mood ? "opacity-30" : "opacity-90"}`}
                    style={{ height }}
                    title={day.mood ? `${day.date.toLocaleDateString()} — ${day.mood}` : day.date.toLocaleDateString()}
                  />
                </div>
                <span className="text-[9px] sm:text-[10px] text-muted truncate w-full text-center">
                  {day.date.toLocaleDateString(undefined, { weekday: "narrow" })}
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-3 mt-5 pt-4 border-t border-soft">
          {Object.entries(MOOD_COLOR).map(([mood, color]) => (
            <span key={mood} className="flex items-center gap-1.5 text-xs text-muted">
              <span className={`w-3 h-3 rounded-sm ${color}`} />
              {MOOD_EMOJI[mood]} {t(language, mood as "great" | "fine" | "stressed" | "overwhelmed")}
            </span>
          ))}
        </div>
      </div>

      <div className="card border-accent-muted/30 bg-gradient-to-br from-[var(--accent-muted)]/20 to-transparent">
        <div className="flex items-start gap-3">
          <span className="text-3xl">💡</span>
          <div>
            <h3 className="font-display font-semibold text-primary mb-2">{t(language, "moodInsight")}</h3>
            <p className="text-secondary text-body-lg">{analysis.recommendation}</p>
            {(analysis.tough >= 2 || analysis.avg < 2.5) && (
              <Link href="/assessment" className="inline-block mt-3 text-accent font-medium text-sm hover:underline">
                {t(language, "takeAssessment")} →
              </Link>
            )}
            {analysis.avg >= 3 && (
              <Link href="/breathing" className="inline-block mt-3 ml-0 sm:ml-4 text-accent font-medium text-sm hover:underline">
                {t(language, "breathingExercise")} →
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
