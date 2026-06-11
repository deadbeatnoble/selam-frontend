"use client";

import { t, Language } from "@/lib/i18n";
import type { BookPick } from "@/lib/bookRecommendations";
import type { ExperiencePick } from "@/lib/experienceRecommendations";
import { getCategoryEmoji } from "@/lib/experienceRecommendations";

interface WellnessPicksProps {
  books: BookPick[];
  experiences: ExperiencePick[];
  language: Language;
  onDismiss?: () => void;
}

export default function WellnessPicks({ books, experiences, language, onDismiss }: WellnessPicksProps) {
  if (books.length === 0 && experiences.length === 0) return null;

  return (
    <div className="space-y-4 mb-6 lg:mb-8">
      {books.length > 0 && (
        <div className="card border-accent-muted/30 relative overflow-hidden">
          {onDismiss && (
            <button
              onClick={onDismiss}
              className="absolute top-4 right-4 text-muted hover:text-secondary text-sm calm-focus z-10"
              aria-label="Dismiss"
            >
              ✕
            </button>
          )}
          <div className="flex items-start gap-3 sm:gap-4 mb-4">
            <span className="text-3xl sm:text-4xl flex-shrink-0">📚</span>
            <div>
              <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-1">
                {t(language, "assessmentBookPicks")}
              </p>
              <p className="text-sm text-muted">{t(language, "bookPicksSubtitle")}</p>
            </div>
          </div>
          <div className="space-y-3">
            {books.map((book) => (
              <div key={book.title} className="p-4 rounded-xl bg-surface border border-soft">
                <h3 className="font-bold text-primary text-body-lg">{book.title}</h3>
                <p className="text-sm text-accent">{book.author}</p>
                <p className="text-sm text-muted mt-2">{book.reason}</p>
                <p className="text-sm text-muted mt-1">{book.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {experiences.length > 0 && (
        <div className="card border-soft">
          <div className="flex items-start gap-3 sm:gap-4 mb-4">
            <span className="text-3xl sm:text-4xl flex-shrink-0">🌿</span>
            <div>
              <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-1">
                {t(language, "experiencePicks")}
              </p>
              <p className="text-sm text-muted">{t(language, "experiencePicksSubtitle")}</p>
            </div>
          </div>
          <div className="space-y-3">
            {experiences.map((exp) => (
              <div key={exp.title} className="p-4 rounded-xl bg-surface border border-soft">
                <div className="flex items-start gap-2 flex-wrap">
                  <span className="text-xl" aria-hidden="true">
                    {getCategoryEmoji(exp.category)}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-primary text-body-lg">{exp.title}</h3>
                    <p className="text-xs text-accent font-medium mt-0.5">
                      {t(language, `expCategory_${exp.category}`)} · {exp.location}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted mt-2">{exp.reason}</p>
                <p className="text-sm text-muted mt-1">{exp.description}</p>
                {exp.link && (
                  <a
                    href={exp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sm font-medium text-accent hover:underline mt-2 calm-focus"
                  >
                    {t(language, "learnMore")} →
                  </a>
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-muted mt-4">{t(language, "experienceDisclaimer")}</p>
        </div>
      )}
    </div>
  );
}
