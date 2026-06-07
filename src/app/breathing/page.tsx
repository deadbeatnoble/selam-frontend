"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { getBreathingData } from "@/lib/breathingData";
import AppShell from "@/components/AppShell";
import BreathingTimer from "@/components/BreathingTimer";

export default function BreathingPage() {
  const { language, isLoading } = useApp();
  const router = useRouter();
  const [isBreathing, setIsBreathing] = useState(false);
  const data = getBreathingData(language);

  useEffect(() => {
    if (!isLoading && localStorage.getItem("onboardingComplete") !== "true") router.push("/");
  }, [isLoading, router]);

  if (isLoading) return null;

  return (
    <AppShell>
      <div className="relative min-h-[calc(100vh-8rem)]">
        {isBreathing && (
          <div className="breathing-backdrop fixed inset-0 z-[30] backdrop-blur-md bg-black/40 pointer-events-none" />
        )}

        <div className={`max-w-2xl mx-auto p-4 sm:p-6 lg:p-10 transition-all duration-500 ${isBreathing ? "relative z-40" : ""}`}>
          {!isBreathing && (
            <div className="mb-8 text-center">
              <span className="text-4xl block mb-3">🌬️</span>
              <h1 className="font-display text-heading sm:text-3xl font-bold text-primary mb-2">
                {t(language, "breathingExercise")}
              </h1>
              <p className="text-muted italic">&ldquo;{t(language, "breathingQuote")}&rdquo;</p>
            </div>
          )}

          <BreathingTimer
            data={data}
            language={language}
            fullscreen
            onActiveChange={setIsBreathing}
          />
        </div>
      </div>
    </AppShell>
  );
}
