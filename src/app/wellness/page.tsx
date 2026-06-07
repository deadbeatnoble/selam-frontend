"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import AppShell from "@/components/AppShell";

const items = [
  { emoji: "🌬️", labelKey: "breathingExercise" as const, href: "/breathing" },
  { emoji: "📚", labelKey: "studyPlanner" as const, href: "/chat?type=study_plan" },
];

export default function WellnessPage() {
  const { language, isLoading } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && localStorage.getItem("onboardingComplete") !== "true") router.push("/");
  }, [isLoading, router]);

  if (isLoading) return null;

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-10">
        <h1 className="font-display text-heading sm:text-3xl lg:text-4xl font-bold text-primary mb-2">
          {t(language, "wellnessHub")}
        </h1>
        <p className="text-muted italic mb-6 sm:mb-8">&ldquo;{t(language, "wellnessQuote")}&rdquo;</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {items.map(({ emoji, labelKey, href }) => (
            <Link
              key={labelKey}
              href={href}
              className="card clickable-card flex items-center gap-4 py-6"
            >
              <span className="text-4xl">{emoji}</span>
              <span className="text-body-lg font-medium text-primary">{t(language, labelKey)}</span>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
