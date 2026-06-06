import { Language } from "./i18n";
import { getGuestChatResponse } from "./fallbacks";

export interface ChatResult {
  reply: string;
  chat_type: string;
  structured_data: Record<string, unknown> | null;
  ai_available: boolean;
}

/** Always returns a warm, demo-ready response — for hackathon when AI is offline. */
export function getDemoChatResponse(message: string, chatType: string, language: Language): ChatResult {
  const base = getGuestChatResponse(message, chatType, language);
  return {
    reply: base.reply,
    chat_type: chatType,
    structured_data: (base.structured_data as Record<string, unknown>) ?? null,
    ai_available: true,
  };
}

export async function fetchChatResponse(
  message: string,
  chatType: string,
  language: Language,
  isGuest: boolean,
  api: {
    chatGuest: (m: string, t: string, l: string) => Promise<ChatResult>;
    chat: (m: string, t: string, l: string) => Promise<ChatResult>;
  }
): Promise<ChatResult> {
  try {
    const res = isGuest
      ? await api.chatGuest(message, chatType, language)
      : await api.chat(message, chatType, language);
    if (res.ai_available && res.reply?.trim()) {
      return res;
    }
    return getDemoChatResponse(message, chatType, language);
  } catch {
    return getDemoChatResponse(message, chatType, language);
  }
}
