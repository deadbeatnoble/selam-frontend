"use client";

import { useEffect } from "react";
import { t, Language } from "@/lib/i18n";

interface Props {
  language: Language;
  onComplete: () => void;
}

export default function GreetingSplash({ language, onComplete }: Props) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 5000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-app relative overflow-hidden">
      <div className="greeting-glow absolute inset-0 pointer-events-none" />
      <div className="relative z-10 text-center max-w-md animate-fade-in-up">
        <div className="text-5xl mb-8 animate-breathe inline-block">🌿</div>
        <h1 className="text-display font-bold text-primary mb-6 leading-tight">
          {t(language, "greetingTitle")}
        </h1>
        <p className="text-body-lg text-accent leading-relaxed animate-fade-in" style={{ animationDelay: "0.5s" }}>
          {t(language, "greetingMessage")}
        </p>
        <div className="mt-10 flex justify-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-accent-muted/60 animate-pulse-soft"
              style={{ animationDelay: `${i * 0.4}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
