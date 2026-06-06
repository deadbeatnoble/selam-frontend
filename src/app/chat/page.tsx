"use client";

import { useEffect, useState, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Send, Wind, BookOpen, MessageCircle, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { api } from "@/lib/api";
import { fetchChatResponse } from "@/lib/chatResponses";
import AppShell from "@/components/AppShell";
import BreathingTimer from "@/components/BreathingTimer";
import StudyPlan from "@/components/StudyPlan";
import BookRecommendations from "@/components/BookRecommendations";

interface Message {
  role: "user" | "ai";
  content: string;
  structured_data?: Record<string, unknown> | null;
}

const chatModes = [
  { type: "breathing", icon: Wind, labelKey: "breathingExercise" as const },
  { type: "study_plan", icon: BookOpen, labelKey: "studyPlanner" as const },
  { type: "books", icon: BookOpen, labelKey: "bookRecommendations" as const },
  { type: "support", icon: MessageCircle, labelKey: "talkAboutIt" as const },
];

function ChatContent() {
  const { language, token, isGuest, isLoading } = useApp();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [chatType, setChatType] = useState("support");
  const [sending, setSending] = useState(false);
  const [showHighRisk, setShowHighRisk] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoading && localStorage.getItem("onboardingComplete") !== "true") router.push("/");
  }, [isLoading, router]);

  useEffect(() => {
    const type = searchParams.get("type");
    if (type && ["breathing", "study_plan", "books", "support"].includes(type)) {
      setChatType(type);
    }
  }, [searchParams]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const appendAiMessage = (res: {
    reply: string;
    structured_data?: Record<string, unknown> | null;
  }) => {
    setMessages((prev) => [
      ...prev,
      { role: "ai", content: res.reply, structured_data: res.structured_data },
    ]);
    const sd = res.structured_data as { high_risk?: boolean; show_professional?: boolean } | null;
    if (sd?.high_risk || sd?.show_professional) setShowHighRisk(true);
  };

  const sendMessage = async (text?: string) => {
    const userMsg = (text || input).trim();
    if (!userMsg || sending) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setSending(true);
    const res = await fetchChatResponse(userMsg, chatType, language, isGuest, api);
    appendAiMessage(res);
    setSending(false);
  };

  const handleModeSelect = async (type: string) => {
    setChatType(type);
    setShowHighRisk(false);
    if (type === "breathing" || type === "books" || type === "study_plan") {
      setSending(true);
      const prompts: Record<string, string> = {
        breathing: "I'd like a breathing exercise",
        books: "Recommend some wellness books",
        study_plan: "Help me plan my study time gently",
      };
      const res = await fetchChatResponse(prompts[type], type, language, isGuest, api);
      setMessages([{ role: "ai", content: res.reply, structured_data: res.structured_data }]);
      setSending(false);
    } else {
      setMessages([]);
    }
  };

  if (isLoading) return null;

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto w-full flex flex-col flex-1 p-5 lg:p-8 min-h-[calc(100vh-2rem)]">
        <h1 className="text-heading font-bold text-primary mb-1">{t(language, "aiCompanion")}</h1>
        <p className="text-sm text-muted mb-4">{t(language, "privacyNote")}</p>

        <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
          {chatModes.map(({ type, icon: Icon, labelKey }) => (
            <button
              key={type}
              onClick={() => handleModeSelect(type)}
              className={`calm-focus flex items-center gap-1.5 px-4 py-3 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-300 min-h-[2.75rem] ${
                chatType === type
                  ? "bg-accent text-[var(--text-on-accent)]"
                  : "bg-card text-muted border border-soft hover:bg-elevated"
              }`}
            >
              <Icon className="w-4 h-4" />
              {t(language, labelKey)}
            </button>
          ))}
        </div>

        {showHighRisk && (
          <div
            className="rounded-2xl p-4 mb-4 flex items-start gap-3 border"
            style={{
              backgroundColor: "var(--danger-bg)",
              borderColor: "var(--danger-border)",
            }}
          >
            <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "var(--danger-text)" }} />
            <div>
              <p className="text-body-lg" style={{ color: "var(--danger-text)" }}>
                {t(language, "highRiskAlert")}
              </p>
              <Link href="/professionals" className="text-sm font-medium hover:underline mt-2 inline-block text-accent">
                {t(language, "viewProfessionals")} →
              </Link>
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto space-y-4 mb-4 min-h-[280px]">
          {messages.length === 0 && (
            <div className="text-center text-muted mt-12 px-4">
              <MessageCircle className="w-14 h-14 mx-auto mb-4 opacity-20" />
              <p className="text-body-lg">{t(language, "shortReplies")}</p>
              <p className="text-sm text-muted mt-2">{t(language, "calmChatHint")}</p>
            </div>
          )}

          {messages.map((msg, i) => (
            <div key={i}>
              <div className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] px-5 py-4 rounded-2xl text-body-lg ${
                    msg.role === "user"
                      ? "bg-accent-muted text-primary rounded-br-md border border-soft"
                      : "bg-card border border-soft text-primary rounded-bl-md"
                  }`}
                >
                  {msg.content}
                </div>
              </div>

              {msg.structured_data && (msg.structured_data as { type?: string }).type === "breathing" && (
                <div className="mt-3">
                  <BreathingTimer
                    data={
                      msg.structured_data as {
                        title: string;
                        description: string;
                        steps: Array<{ phase: string; duration_seconds: number; instruction: string }>;
                        cycles: number;
                      }
                    }
                    language={language}
                  />
                </div>
              )}

              {msg.structured_data && (msg.structured_data as { type?: string }).type === "study_plan" && (
                <div className="mt-3">
                  <StudyPlan
                    data={
                      msg.structured_data as {
                        title: string;
                        todos: Array<{ id: number; task: string; deadline: string; priority: string; completed: boolean }>;
                        tips: string[];
                      }
                    }
                    language={language}
                  />
                </div>
              )}

              {msg.structured_data && (msg.structured_data as { type?: string }).type === "books" && (
                <div className="mt-3">
                  <BookRecommendations
                    data={
                      msg.structured_data as {
                        title: string;
                        books: Array<{ title: string; author: string; description: string }>;
                      }
                    }
                    language={language}
                  />
                </div>
              )}
            </div>
          ))}

          {sending && (
            <div className="flex justify-start">
              <div className="bg-card border border-soft px-5 py-4 rounded-2xl rounded-bl-md">
                <p className="text-muted text-sm">{t(language, "thinking")}</p>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="flex gap-2 sticky bottom-28 lg:bottom-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder={t(language, "typeMessage")}
            className="input-field flex-1"
            aria-label={t(language, "typeMessage")}
          />
          <button
            onClick={() => sendMessage()}
            disabled={sending || !input.trim()}
            className="btn-primary px-5 calm-focus"
            aria-label={t(language, "send")}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </AppShell>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-app text-muted">...</div>}>
      <ChatContent />
    </Suspense>
  );
}
