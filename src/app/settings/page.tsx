"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { t, Language } from "@/lib/i18n";
import AppShell from "@/components/AppShell";
import ThemeToggle from "@/components/ThemeToggle";

const languages: { code: Language; flag: string; label: string }[] = [
  { code: "am", flag: "🇪🇹", label: "አማርኛ" },
  { code: "om", flag: "🇪🇹", label: "Afaan Oromoo" },
  { code: "en", flag: "🇬🇧", label: "English" },
];

export default function SettingsPage() {
  const { language, setLanguage, user, isGuest, isLoading, updateProfile } = useApp();
  const router = useRouter();
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isLoading && isGuest) router.push("/auth");
  }, [isLoading, isGuest, router]);

  useEffect(() => {
    if (user) setName(user.name);
  }, [user]);

  const handleSave = async () => {
    setError("");
    setSaving(true);
    try {
      await updateProfile({ name: name.trim() });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  if (isLoading || isGuest) return null;

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto p-6 lg:p-10">
        <h1 className="text-heading font-bold text-primary mb-2">{t(language, "settings")}</h1>
        <p className="text-body-lg text-muted mb-8">{t(language, "settingsSubtitle")}</p>

        <div className="card mb-6">
          <h2 className="font-semibold text-primary mb-2 text-body-lg">{t(language, "appearance")}</h2>
          <p className="text-sm text-muted mb-4">{t(language, "calmDesignNote")}</p>
          <ThemeToggle />
        </div>

        <div className="card mb-6">
          <label className="block text-sm text-muted mb-2">{t(language, "name")}</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-field mb-4"
          />
          {error && <p className="text-sm mb-3" style={{ color: "var(--danger-text)" }}>{error}</p>}
          <button onClick={handleSave} disabled={saving || !name.trim()} className="btn-primary">
            {saved ? t(language, "saved") : saving ? "..." : t(language, "saveChanges")}
          </button>
        </div>

        <div className="card">
          <h2 className="font-semibold text-primary mb-4 text-body-lg">{t(language, "chooseLanguage")}</h2>
          <div className="space-y-3">
            {languages.map(({ code, flag, label }) => (
              <button
                key={code}
                onClick={() => setLanguage(code)}
                className={`w-full py-4 px-5 rounded-2xl border-2 transition-all text-left flex items-center gap-4 ${
                  language === code
                    ? "border-accent bg-accent-muted text-primary"
                    : "border-soft hover:border-accent-muted/40 text-secondary"
                }`}
              >
                <span className="text-2xl">{flag}</span>
                <span className="font-semibold">{label}</span>
              </button>
            ))}
          </div>
          <p className="text-sm text-muted mt-4">{t(language, "languageSavedNote")}</p>
        </div>
      </div>
    </AppShell>
  );
}
