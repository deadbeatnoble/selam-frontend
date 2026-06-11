"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { fetchChatResponse, type ChatHistoryMessage } from "@/lib/chatResponses";
import { api } from "@/lib/api";
import CompanionIcon from "@/components/CompanionIcon";

interface Message {
  role: "user" | "ai";
  content: string;
}

export default function AICompanionFAB() {
  const { language, isGuest } = useApp();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [showHighRisk, setShowHighRisk] = useState(false);
  const [aiOnline, setAiOnline] = useState<boolean | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
      if (messages.length === 0) {
        setMessages([{ role: "ai", content: t(language, "catGreeting") }]);
      }
    }
  }, [open, language, messages.length]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || sending) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setSending(true);
    const history: ChatHistoryMessage[] = messages
      .filter((m, i) => !(i === 0 && m.role === "ai"))
      .map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: m.content,
      }));
    const res = await fetchChatResponse(text, "support", language, isGuest, api, history);
    setAiOnline(res.ai_available);
    setMessages((prev) => [...prev, { role: "ai", content: res.reply }]);
    const sd = res.structured_data as { high_risk?: boolean; show_professional?: boolean } | null;
    if (sd?.high_risk || sd?.show_professional) setShowHighRisk(true);
    setSending(false);
  };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[60] lg:bg-black/20"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        className={`companion-panel fixed z-[70] flex flex-col bg-card border border-soft shadow-2xl transition-all duration-300 ease-out
          inset-x-0 bottom-0 rounded-t-3xl h-[min(92vh,720px)]
          lg:inset-x-auto lg:right-6 lg:bottom-24 lg:w-[440px] lg:h-[min(85vh,680px)] lg:rounded-3xl
          ${open ? "translate-y-0 opacity-100" : "translate-y-full lg:translate-y-8 lg:opacity-0 lg:pointer-events-none"}`}
        role="dialog"
        aria-label={t(language, "aiCompanion")}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-soft flex-shrink-0">
          <div className="w-12 h-12 rounded-2xl bg-accent-muted flex items-center justify-center">
            <CompanionIcon size={36} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-display font-semibold text-primary text-lg">{t(language, "catName")}</p>
            <p className="text-sm text-muted">
              {aiOnline === false ? t(language, "sampleModeHint") : t(language, "aiOnlineHint")}
            </p>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="calm-focus w-10 h-10 rounded-full hover:bg-elevated flex items-center justify-center text-muted text-lg"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {showHighRisk && (
          <div className="mx-5 mt-3 p-3 rounded-xl bg-accent-muted/30 border border-soft flex items-start gap-2">
            <span className="text-lg">🤝</span>
            <div>
              <p className="text-sm text-secondary">{t(language, "highRiskAlert")}</p>
              <Link href="/professionals" className="text-xs font-medium text-accent hover:underline mt-1 inline-block">
                {t(language, "viewProfessionals")} →
              </Link>
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 min-h-0">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              {msg.role === "ai" && (
                <div className="w-8 h-8 rounded-lg bg-accent-muted flex items-center justify-center mr-2 flex-shrink-0 self-end mb-1">
                  <CompanionIcon size={22} />
                </div>
              )}
              <div
                className={`max-w-[82%] px-4 py-3 rounded-2xl text-[0.95rem] leading-relaxed ${
                  msg.role === "user"
                    ? "bg-accent text-[var(--text-on-accent)] rounded-br-md"
                    : "bg-surface text-primary rounded-bl-md"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {sending && (
            <div className="flex justify-start">
              <div className="w-8 h-8 rounded-lg bg-accent-muted flex items-center justify-center mr-2">
                <CompanionIcon size={22} />
              </div>
              <div className="bg-surface px-4 py-3 rounded-2xl rounded-bl-md flex gap-1 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" style={{ animationDelay: "0.15s" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" style={{ animationDelay: "0.3s" }} />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="flex gap-2 px-5 py-4 border-t border-soft flex-shrink-0 safe-bottom">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder={t(language, "typeMessage")}
            className="input-field flex-1 !min-h-[3rem] !py-3"
            aria-label={t(language, "typeMessage")}
          />
          <button
            onClick={sendMessage}
            disabled={sending || !input.trim()}
            className="btn-primary !min-h-[3rem] !py-3 !px-5"
            aria-label={t(language, "send")}
          >
            ➤
          </button>
        </div>
      </div>

      <button
        onClick={() => setOpen((v) => !v)}
        className={`companion-fab calm-focus fixed z-[65] flex flex-col items-center justify-center gap-1 transition-all duration-300
          bottom-[5.5rem] right-4 px-3 py-2.5 rounded-2xl min-w-[4.25rem]
          lg:bottom-8 lg:right-8 lg:min-w-[4.75rem] lg:py-3
          bg-card border-2 border-accent shadow-lg
          ${open ? "scale-95 border-soft" : "hover:scale-105 hover:shadow-xl companion-fab-pulse"}`}
        aria-label={t(language, "tapToChat")}
        aria-expanded={open}
      >
        {open ? (
          <span className="text-xl text-muted">✕</span>
        ) : (
          <>
            <CompanionIcon size={30} />
            <span className="text-[10px] lg:text-xs font-bold text-accent tracking-wide uppercase">
              {t(language, "chatLabel")}
            </span>
          </>
        )}
      </button>
    </>
  );
}
