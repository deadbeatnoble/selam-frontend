"use client";

import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";
import { Language } from "@/lib/i18n";
import { api, syncGuestMoodToServer } from "@/lib/api";

interface User {
  id: string;
  name: string;
  email: string;
  language: string;
}

export type Theme = "light" | "dark";

interface AppContextType {
  language: Language;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  setLanguage: (lang: Language) => Promise<void>;
  user: User | null;
  token: string | null;
  isGuest: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: { name: string; email: string; password: string }) => Promise<void>;
  updateProfile: (data: { name?: string; language?: Language }) => Promise<void>;
  logMoodEntry: (mood: string, notes?: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | null>(null);

function saveGuestMood(mood: string, notes?: string) {
  const entry = { mood, notes, created_at: new Date().toISOString() };
  const local = JSON.parse(localStorage.getItem("moodHistory") || "[]");
  local.unshift(entry);
  localStorage.setItem("moodHistory", JSON.stringify(local.slice(0, 30)));
}

function applyTheme(theme: Theme) {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", theme);
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [theme, setThemeState] = useState<Theme>("dark");
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isGuest = !token;

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    localStorage.setItem("theme", next);
    applyTheme(next);
  }, []);

  const setLanguage = useCallback(
    async (lang: Language) => {
      setLanguageState(lang);
      localStorage.setItem("language", lang);
      if (token) {
        try {
          const profile = await api.updateProfile({ language: lang });
          setUser(profile);
        } catch {
          /* keep local preference */
        }
      }
    },
    [token]
  );

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  const logMoodEntry = useCallback(
    async (mood: string, notes?: string) => {
      if (token) {
        await api.logMood(mood, notes);
      } else {
        saveGuestMood(mood, notes);
      }
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("moodUpdated"));
      }
    },
    [token]
  );

  const updateProfile = async (data: { name?: string; language?: Language }) => {
    const profile = await api.updateProfile(data);
    setUser(profile);
    if (profile.language) {
      setLanguageState(profile.language as Language);
      localStorage.setItem("language", profile.language);
    }
  };

  const login = async (email: string, password: string) => {
    const res = await api.login(email, password);
    localStorage.setItem("token", res.access_token);
    setToken(res.access_token);
    const profile = await api.getProfile();
    setUser(profile);
    if (profile.language) {
      setLanguageState(profile.language as Language);
      localStorage.setItem("language", profile.language);
    }
    await syncGuestMoodToServer();
  };

  const register = async (data: { name: string; email: string; password: string }) => {
    const res = await api.register({ ...data, language });
    localStorage.setItem("token", res.access_token);
    setToken(res.access_token);
    const profile = await api.getProfile();
    setUser(profile);
    await syncGuestMoodToServer();
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as Theme;
    const initial: Theme =
      savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark";
    setThemeState(initial);
    applyTheme(initial);

    const savedLang = localStorage.getItem("language") as Language;
    if (savedLang && ["en", "am", "om"].includes(savedLang)) setLanguageState(savedLang);

    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
      api
        .getProfile()
        .then((profile) => {
          setUser(profile);
          if (profile.language) setLanguageState(profile.language as Language);
        })
        .catch(() => {
          localStorage.removeItem("token");
          setToken(null);
        })
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        language,
        theme,
        setTheme,
        setLanguage,
        user,
        token,
        isGuest,
        login,
        register,
        updateProfile,
        logMoodEntry,
        logout,
        isLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
