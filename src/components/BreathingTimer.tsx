"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { t, Language } from "@/lib/i18n";
import { playBreathTone, playChime } from "@/lib/sound";

interface BreathingStep {
  phase: string;
  duration_seconds: number;
  instruction: string;
}

interface BreathingData {
  title: string;
  description: string;
  steps: BreathingStep[];
  cycles: number;
}

interface Props {
  data: BreathingData;
  language: Language;
  fullscreen?: boolean;
  onActiveChange?: (active: boolean) => void;
}

export default function BreathingTimer({ data, language, fullscreen = false, onActiveChange }: Props) {
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [currentCycle, setCurrentCycle] = useState(1);
  const [phase, setPhase] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [completed, setCompleted] = useState(false);
  const prevPhaseRef = useRef("");

  const setActive = (active: boolean) => {
    setIsActive(active);
    onActiveChange?.(active);
  };

  const start = () => {
    setCompleted(false);
    setActive(true);
    setCurrentStep(0);
    setCurrentCycle(1);
    setTimeLeft(data.steps[0].duration_seconds);
    setPhase(data.steps[0].phase);
    if (soundEnabled) playBreathTone(data.steps[0].phase);
  };

  const reset = () => {
    setActive(false);
    setCurrentStep(0);
    setCurrentCycle(1);
    setTimeLeft(0);
    setPhase("");
    setCompleted(false);
    prevPhaseRef.current = "";
  };

  const tick = useCallback(() => {
    setTimeLeft((prev) => {
      if (prev <= 1) {
        const nextStep = currentStep + 1;
        if (nextStep >= data.steps.length) {
          if (currentCycle >= data.cycles) {
            setActive(false);
            setCompleted(true);
            if (soundEnabled) playChime();
            return 0;
          }
          setCurrentCycle((c) => c + 1);
          setCurrentStep(0);
          setPhase(data.steps[0].phase);
          return data.steps[0].duration_seconds;
        }
        setCurrentStep(nextStep);
        setPhase(data.steps[nextStep].phase);
        return data.steps[nextStep].duration_seconds;
      }
      return prev - 1;
    });
  }, [currentStep, currentCycle, data, soundEnabled, onActiveChange]);

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [isActive, tick]);

  useEffect(() => {
    if (phase && phase !== prevPhaseRef.current && isActive && soundEnabled) {
      playBreathTone(phase);
      prevPhaseRef.current = phase;
    }
  }, [phase, isActive, soundEnabled]);

  const phaseLabel = (p: string) => {
    if (p === "inhale") return t(language, "inhale");
    if (p === "hold") return t(language, "hold");
    if (p === "exhale") return t(language, "exhale");
    return p;
  };

  const currentInstruction = isActive ? data.steps[currentStep]?.instruction : data.description;

  const wrapperClass = fullscreen
    ? "relative z-10 flex flex-col items-center justify-center min-h-[70vh] px-4"
    : "card text-center";

  return (
    <div className={wrapperClass}>
      {!fullscreen && (
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-primary">{data.title}</h3>
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-2 rounded-xl bg-surface text-muted hover:text-accent transition-colors"
            title={soundEnabled ? t(language, "soundOn") : t(language, "soundOff")}
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
        </div>
      )}

      {fullscreen && (
        <p className="text-muted text-body-lg mb-8 text-center max-w-md italic">
          &ldquo;{t(language, "breathingQuote")}&rdquo;
        </p>
      )}

      <p className={`text-body-lg text-secondary mb-8 text-center ${fullscreen ? "max-w-sm" : ""}`}>
        {currentInstruction}
      </p>

      <div className="flex justify-center mb-8">
        <div className="relative">
          {isActive && (
            <div className="absolute inset-0 rounded-full breathing-ripple" />
          )}
          <div
            className={`breathing-circle w-48 h-48 sm:w-56 sm:h-56 rounded-full flex flex-col items-center justify-center font-bold ${
              phase || "idle"
            } ${fullscreen ? "breathing-circle-lg" : ""}`}
          >
            {isActive ? (
              <>
                <span className="text-5xl sm:text-6xl font-display text-[var(--text-on-accent)]">{timeLeft}</span>
                <span className="text-sm font-medium text-[var(--text-on-accent)] opacity-80 mt-1">
                  {phaseLabel(phase)}
                </span>
              </>
            ) : completed ? (
              <span className="text-5xl">✨</span>
            ) : (
              <span className="text-5xl opacity-70">🌬️</span>
            )}
          </div>
        </div>
      </div>

      {isActive && (
        <p className="text-muted mb-6">
          {t(language, "cycles")}: {currentCycle}/{data.cycles}
        </p>
      )}

      {completed && (
        <p className="text-accent font-semibold mb-6 text-body-lg font-display">{t(language, "complete")}</p>
      )}

      <div className="flex gap-3 justify-center flex-wrap">
        {!isActive ? (
          <button onClick={start} className="btn-primary min-w-[10rem]">
            {completed ? t(language, "start") : t(language, "start")}
          </button>
        ) : (
          <button onClick={() => setActive(false)} className="btn-secondary min-w-[10rem]">
            {t(language, "pause")}
          </button>
        )}
        <button onClick={reset} className="btn-secondary min-w-[10rem]">
          {t(language, "reset")}
        </button>
        {fullscreen && (
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="btn-secondary !min-h-[3.25rem] !py-4 !px-6"
          >
            {soundEnabled ? "🔊" : "🔇"}
          </button>
        )}
      </div>
    </div>
  );
}
