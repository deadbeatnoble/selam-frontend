"use client";

import { t, Language } from "@/lib/i18n";

export default function RiskBadge({ level, language }: { level: string; language: Language }) {
  const colors: Record<string, string> = {
    green: "bg-mint/15 text-mint border-mint/30",
    yellow: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    red: "bg-red-500/15 text-red-400 border-red-500/30",
  };

  const labelKey = level as "green" | "yellow" | "red";

  return (
    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border ${colors[level] || colors.green}`}>
      <span className={`w-2 h-2 rounded-full mr-2 ${level === "green" ? "bg-mint" : level === "yellow" ? "bg-yellow-400" : "bg-red-400"}`} />
      {t(language, labelKey)}
    </span>
  );
}
