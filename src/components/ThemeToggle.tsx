"use client";

import { Moon, Sun } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { language, theme, setTheme } = useApp();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`calm-focus flex items-center gap-2 rounded-xl border border-soft transition-colors duration-300 ${
        compact ? "p-2.5 text-muted hover:text-accent" : "px-4 py-3 w-full text-secondary hover:bg-elevated bg-card"
      }`}
      aria-label={isDark ? t(language, "lightMode") : t(language, "darkMode")}
      title={isDark ? t(language, "lightMode") : t(language, "darkMode")}
    >
      {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      {!compact && (
        <span className="font-medium text-body-lg">
          {isDark ? t(language, "lightMode") : t(language, "darkMode")}
        </span>
      )}
    </button>
  );
}
