"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import ThemeToggle from "@/components/ThemeToggle";

export default function AuthPage() {
  const { language, login, register } = useApp();
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isLogin) {
        await login(form.email, form.password);
      } else {
        await register({ name: form.name, email: form.email, password: form.password });
      }
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-app relative">
      <div className="absolute top-4 right-4">
        <ThemeToggle compact />
      </div>
      <div className="w-full max-w-md lg:max-w-lg">
        <div className="text-center mb-8">
          <div className="text-5xl lg:text-6xl mb-3">🌿</div>
          <h1 className="text-heading font-bold text-primary">SelamMind</h1>
          <p className="text-muted mt-2">{t(language, "authSubtitle")}</p>
        </div>

        <div className="card">
          <h2 className="text-heading font-semibold text-primary mb-6 text-center">
            {isLogin ? t(language, "login") : t(language, "register")}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <input
                type="text"
                placeholder={t(language, "name")}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-field"
                required
              />
            )}
            <input
              type="email"
              placeholder={t(language, "email")}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input-field"
              required
            />
            <input
              type="password"
              placeholder={t(language, "password")}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="input-field"
              required
              minLength={6}
            />

            {error && <p className="text-red-400 text-body-lg text-center">{error}</p>}

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? "..." : isLogin ? t(language, "login") : t(language, "register")}
            </button>
          </form>

          <p className="text-center text-body-lg text-muted mt-4">
            {isLogin ? t(language, "noAccount") : t(language, "hasAccount")}{" "}
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
              }}
              className="text-accent font-medium hover:underline"
            >
              {isLogin ? t(language, "register") : t(language, "login")}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
