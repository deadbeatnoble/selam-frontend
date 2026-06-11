import { Language } from "./i18n";
import { getGuestChatResponse } from "./fallbacks";
import { api } from "./api";

export interface ChatResult {
  reply: string;
  chat_type: string;
  structured_data: Record<string, unknown> | null;
  ai_available: boolean;
}

export type ChatHistoryMessage = {
  role: "user" | "assistant";
  content: string;
};

/** Offline fallback when the backend or AI provider is unreachable. */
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
  isGuest: boolean,
  apiClient: {
    chatGuest: (
      m: string,
      t: string,
      l: string,
      h?: ChatHistoryMessage[]
    ) => Promise<ChatResult>;
    chat: (m: string, t: string, l: string, h?: ChatHistoryMessage[]) => Promise<ChatResult>;
  } = api,
  history: ChatHistoryMessage[] = []
): Promise<ChatResult> {
  try {
    const call = isGuest ? apiClient.chatGuest : apiClient.chat;
    return await call(message, chatType, language, history);
  } catch {
    return getDemoChatResponse(message, chatType, language);
  }
}
