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

export default function BreathingTimer({ data, language }: { data: BreathingData; language: Language }) {
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [currentCycle, setCurrentCycle] = useState(1);
  const [phase, setPhase] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const prevPhaseRef = useRef("");

  const start = () => {
    setIsActive(true);
    setCurrentStep(0);
    setCurrentCycle(1);
    setTimeLeft(data.steps[0].duration_seconds);
    setPhase(data.steps[0].phase);
    if (soundEnabled) playBreathTone(data.steps[0].phase);
  };

  const reset = () => {
    setIsActive(false);
    setCurrentStep(0);
    setCurrentCycle(1);
    setTimeLeft(0);
    setPhase("");
    prevPhaseRef.current = "";
  };

  const tick = useCallback(() => {
    setTimeLeft((prev) => {
      if (prev <= 1) {
        const nextStep = currentStep + 1;
        if (nextStep >= data.steps.length) {
          if (currentCycle >= data.cycles) {
            setIsActive(false);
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
  }, [currentStep, currentCycle, data, soundEnabled]);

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

  return (
    <div className="card text-center">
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
      <p className="text-body-lg text-muted mb-6">{currentInstruction}</p>

      <div className="flex justify-center mb-6">
        <div
          className={`breathing-circle w-44 h-44 rounded-full flex items-center justify-center text-navy font-bold text-3xl ${phase}`}
        >
          {isActive ? timeLeft : "🌬️"}
        </div>
      </div>

      {isActive && (
        <div className="mb-4">
          <p className="text-2xl font-semibold text-accent">{phaseLabel(phase)}</p>
          <p className="text-body-lg text-muted mt-1">
            {t(language, "cycles")}: {currentCycle}/{data.cycles}
          </p>
        </div>
      )}

      {!isActive && timeLeft === 0 && currentCycle > 1 && (
        <p className="text-accent font-semibold mb-4 text-body-lg">{t(language, "complete")}</p>
      )}

      <div className="flex gap-3 justify-center">
        {!isActive ? (
          <button onClick={start} className="btn-primary">
            {t(language, "start")}
          </button>
        ) : (
          <button onClick={() => setIsActive(false)} className="btn-secondary">
            {t(language, "pause")}
          </button>
        )}
        <button onClick={reset} className="btn-secondary">
          {t(language, "reset")}
        </button>
      </div>
    </div>
  );
}
