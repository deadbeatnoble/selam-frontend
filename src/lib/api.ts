const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: "Request failed" }));
    const detail = err.detail;
    throw new Error(typeof detail === "string" ? detail : "Request failed");
  }
  return res.json();
}

export const api = {
  register: (data: { name: string; email: string; password: string; language: string }) =>
    request<{ access_token: string }>("/auth/register", { method: "POST", body: JSON.stringify(data) }),

  login: (email: string, password: string) =>
    request<{ access_token: string }>("/auth/login/json", { method: "POST", body: JSON.stringify({ email, password }) }),

  getProfile: () => request<{ id: string; name: string; email: string; language: string }>("/auth/profile"),

  updateProfile: (data: { name?: string; language?: string }) =>
    request<{ id: string; name: string; email: string; language: string }>("/auth/profile", {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  logMood: (mood: string, notes?: string) =>
    request("/mood", { method: "POST", body: JSON.stringify({ mood, notes }) }),

  getMoodHistory: () => request<Array<{ id: string; mood: string; notes: string | null; created_at: string }>>("/mood/history"),

  getAssessmentQuestions: (language: string) =>
    request<{ questions: Array<{ id: number; category: string; text: string }>; options: string[] }>(
      `/assessment/questions?language=${language}`
    ),

  startAssessment: () =>
    request<{ questions: Array<{ id: number; category: string; text: string }>; options: string[] }>("/assessment/start"),

  submitAssessment: (answers: Array<{ question_id: number; score: number }>) =>
    request<{
      stress_score: number;
      anxiety_score: number;
      depression_score: number;
      risk_level: string;
      recommendation: string;
    }>("/assessment/submit", { method: "POST", body: JSON.stringify({ answers }) }),

  submitAssessmentGuest: (answers: Array<{ question_id: number; score: number }>, language: string) =>
    request<{
      stress_score: number;
      anxiety_score: number;
      depression_score: number;
      risk_level: string;
      recommendation: string;
    }>(`/assessment/submit-guest?language=${language}`, { method: "POST", body: JSON.stringify({ answers }) }),

  getAssessmentResult: () =>
    request<{
      stress_score: number;
      anxiety_score: number;
      depression_score: number;
      risk_level: string;
      recommendation: string;
    } | null>("/assessment/result"),

  chat: (
    message: string,
    chat_type: string,
    language: string,
    history: Array<{ role: "user" | "assistant"; content: string }> = []
  ) =>
    request<{
      reply: string;
      chat_type: string;
      structured_data: Record<string, unknown> | null;
      ai_available: boolean;
    }>("/chat", { method: "POST", body: JSON.stringify({ message, chat_type, language, history }) }),

  chatGuest: (
    message: string,
    chat_type: string,
    language: string,
    history: Array<{ role: "user" | "assistant"; content: string }> = []
  ) =>
    request<{
      reply: string;
      chat_type: string;
      structured_data: Record<string, unknown> | null;
      ai_available: boolean;
    }>("/chat/guest", { method: "POST", body: JSON.stringify({ message, chat_type, language, history }) }),

  getAiStatus: () =>
    request<{
      ollama_url: string;
      configured_model: string;
      active_model: string;
      available: boolean;
      ollama_running: boolean;
      models: string[];
      error: string | null;
    }>("/chat/status"),

  getProfessionals: () =>
    request<Array<{ id: string; name: string; profession: string; city: string; phone: string; available: boolean }>>("/professionals"),

  bookAppointment: (professional_id: string, appointment_date: string) =>
    request<{ email_sent: boolean }>("/appointments", {
      method: "POST",
      body: JSON.stringify({ professional_id, appointment_date }),
    }),

  getAppointments: () =>
    request<Array<{ id: string; professional_name: string; profession: string; appointment_date: string; status: string }>>("/appointments"),
};

export async function syncGuestMoodToServer() {
  const raw = localStorage.getItem("moodHistory");
  if (!raw || !getToken()) return;
  const entries: Array<{ mood: string; notes?: string; created_at: string }> = JSON.parse(raw);
  for (const entry of entries.slice(0, 10).reverse()) {
    try {
      await api.logMood(entry.mood, entry.notes);
    } catch {
      break;
    }
  }
}
