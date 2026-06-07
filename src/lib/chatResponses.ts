import { Language } from "./i18n";
import { getGuestChatResponse } from "./fallbacks";

export interface ChatResult {
  reply: string;
  chat_type: string;
  structured_data: Record<string, unknown> | null;
  ai_available: boolean;
}

const SAMPLE_DELAY_MS = 350;

/** Instant sample responses while AI is disabled. */
export function getDemoChatResponse(message: string, chatType: string, language: Language): ChatResult {
  const base = getGuestChatResponse(message, chatType, language);
  return {
    reply: base.reply,
    chat_type: chatType,
    structured_data: (base.structured_data as Record<string, unknown>) ?? null,
    ai_available: false,
  };
}

export async function fetchChatResponse(
  message: string,
  chatType: string,
  language: Language,
  _isGuest: boolean,
  _api?: {
    chatGuest: (m: string, t: string, l: string) => Promise<ChatResult>;
    chat: (m: string, t: string, l: string) => Promise<ChatResult>;
  }
): Promise<ChatResult> {
  await new Promise((r) => setTimeout(r, SAMPLE_DELAY_MS));
  return getDemoChatResponse(message, chatType, language);
}
