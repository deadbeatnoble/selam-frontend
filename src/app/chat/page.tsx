"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { api } from "@/lib/api";
import { fetchChatResponse } from "@/lib/chatResponses";
import AppShell from "@/components/AppShell";
import StudyPlan from "@/components/StudyPlan";

function StudyPlannerContent() {
  const { language, isGuest, isLoading } = useApp();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [tasksInput, setTasksInput] = useState("");
  const [plan, setPlan] = useState<{
    title: string;
    todos: Array<{ id: number; task: string; deadline: string; priority: string; completed: boolean }>;
    tips: string[];
  } | null>(null);
  const [reply, setReply] = useState("");
  const [generating, setGenerating] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  useEffect(() => {
    if (!isLoading && localStorage.getItem("onboardingComplete") !== "true") router.push("/");
  }, [isLoading, router]);

  useEffect(() => {
    if (searchParams.get("type") === "study_plan") return;
    router.replace("/chat?type=study_plan");
  }, [searchParams, router]);

  const generatePlan = async () => {
    const text = tasksInput.trim();
    if (!text || generating) return;
    setGenerating(true);
    setHasGenerated(true);
    const res = await fetchChatResponse(text, "study_plan", language, isGuest, api);
    setReply(res.reply);
    const sd = res.structured_data as {
      type?: string;
      title: string;
      todos: Array<{ id: number; task: string; deadline: string; priority: string; completed: boolean }>;
      tips: string[];
    } | null;
    if (sd?.type === "study_plan") setPlan(sd);
    setGenerating(false);
  };

  if (isLoading) return null;

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-10">
        <span className="text-4xl block mb-3">📚</span>
        <h1 className="font-display text-heading sm:text-3xl font-bold text-primary mb-2">
          {t(language, "studyPlanner")}
        </h1>
        <p className="text-muted italic mb-6">&ldquo;{t(language, "studyPlannerQuote")}&rdquo;</p>

        <div className="card mb-6">
          <label className="block font-medium text-primary mb-2">{t(language, "studyPlannerPrompt")}</label>
          <textarea
            value={tasksInput}
            onChange={(e) => setTasksInput(e.target.value)}
            placeholder={t(language, "studyPlannerPlaceholder")}
            className="input-field resize-none h-32 mb-4"
          />
          <button
            onClick={generatePlan}
            disabled={!tasksInput.trim() || generating}
            className="btn-primary w-full"
          >
            {generating ? t(language, "thinking") : t(language, "createStudyPlan")}
          </button>
        </div>

        {generating && (
          <div className="card text-center py-10">
            <span className="text-4xl block mb-4 animate-pulse-soft">📋</span>
            <p className="text-muted">{t(language, "buildingPlan")}</p>
          </div>
        )}

        {!generating && hasGenerated && plan && (
          <div className="space-y-4 animate-fade-in">
            {reply && (
              <p className="text-secondary text-body-lg px-1">{reply}</p>
            )}
            <StudyPlan data={plan} language={language} />
            <button
              onClick={() => {
                setPlan(null);
                setReply("");
                setHasGenerated(false);
                setTasksInput("");
              }}
              className="btn-secondary w-full"
            >
              {t(language, "createNewPlan")}
            </button>
          </div>
        )}
      </div>
    </AppShell>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-app text-muted">...</div>}>
      <StudyPlannerContent />
    </Suspense>
  );
}
