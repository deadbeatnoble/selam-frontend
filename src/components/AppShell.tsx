"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogIn, LogOut, Settings } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import ThemeToggle from "@/components/ThemeToggle";
import AICompanionFAB from "@/components/AICompanionFAB";
import DashboardBackground from "@/components/DashboardBackground";

const navItems = [
  { href: "/dashboard", emoji: "🏠", labelKey: "dashboard" as const },
  { href: "/mood", emoji: "💚", labelKey: "moodCheck" as const },
  { href: "/assessment", emoji: "📋", labelKey: "assessment" as const },
  { href: "/professionals", emoji: "🩺", labelKey: "professionalHelp" as const },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { language, logout, isGuest, user } = useApp();

  const NavLink = ({ href, emoji, labelKey }: (typeof navItems)[0]) => {
    const active = pathname === href;
    return (
      <Link
        href={href}
        className={`calm-focus flex items-center gap-3 px-4 py-3.5 rounded-xl transition-colors duration-300 min-h-[3rem] ${
          active
            ? "bg-accent-muted text-accent border border-soft"
            : "text-muted hover:text-secondary hover:bg-elevated"
        }`}
      >
        <span className="text-xl flex-shrink-0" aria-hidden="true">{emoji}</span>
        <span className="font-medium text-body-lg">{t(language, labelKey)}</span>
      </Link>
    );
  };

  return (
    <div className="min-h-screen flex relative">
      <DashboardBackground />
      <aside className="hidden lg:flex flex-col w-72 border-r border-soft bg-surface/55 backdrop-blur-xl p-6 fixed inset-y-0 left-0 z-30">
        <div className="mb-8">
          <Link href="/dashboard" className="calm-focus flex items-center gap-3 rounded-xl">
            <span className="text-3xl" aria-hidden="true">🌿</span>
            <span className="font-display text-xl font-bold text-primary">SelamMind</span>
          </Link>
          {user && <p className="text-sm text-muted mt-2 truncate">{user.name}</p>}
        </div>

        <nav className="flex-1 space-y-1.5" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink key={item.href} {...item} />
          ))}
          {!isGuest && (
            <Link
              href="/settings"
              className={`calm-focus flex items-center gap-3 px-4 py-3.5 rounded-xl transition-colors duration-300 min-h-[3rem] ${
                pathname === "/settings"
                  ? "bg-accent-muted text-accent border border-soft"
                  : "text-muted hover:text-secondary hover:bg-elevated"
              }`}
            >
              <span className="text-xl">⚙️</span>
              <span className="font-medium text-body-lg">{t(language, "settings")}</span>
            </Link>
          )}
        </nav>

        <div className="pt-4 border-t border-soft space-y-2">
          <ThemeToggle />
          {isGuest ? (
            <button
              onClick={() => router.push("/auth")}
              className="calm-focus flex items-center gap-3 px-4 py-3.5 rounded-xl text-muted hover:text-accent w-full min-h-[3rem]"
            >
              <LogIn className="w-5 h-5" />
              <span className="font-medium">{t(language, "login")}</span>
            </button>
          ) : (
            <button
              onClick={logout}
              className="calm-focus flex items-center gap-3 px-4 py-3.5 rounded-xl text-muted hover:text-secondary w-full min-h-[3rem]"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">{t(language, "logout")}</span>
            </button>
          )}
        </div>
      </aside>

      <div className="flex-1 lg:ml-72 min-w-0">
        <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-surface/60 border-b border-soft backdrop-blur-xl">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="text-2xl">🌿</span>
            <span className="font-display font-bold text-primary">SelamMind</span>
          </Link>
          <ThemeToggle compact />
        </header>
        <main className="page-content pb-28 lg:pb-10 relative z-10">{children}</main>
      </div>

      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface/60 backdrop-blur-xl border-t border-soft z-50 safe-bottom"
        aria-label="Mobile navigation"
      >
        <div className="max-w-lg mx-auto flex justify-around items-center py-2 px-1">
          {navItems.map(({ href, emoji, labelKey }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`calm-focus flex flex-col items-center gap-0.5 px-1.5 py-2 rounded-xl min-w-[3.25rem] transition-colors duration-300 ${
                  active ? "text-accent" : "text-muted hover:text-secondary"
                }`}
              >
                <span className="text-xl">{emoji}</span>
                <span className="text-[10px] font-medium leading-tight text-center max-w-[4rem] truncate">
                  {t(language, labelKey)}
                </span>
              </Link>
            );
          })}
          {isGuest ? (
            <button
              onClick={() => router.push("/auth")}
              className="calm-focus flex flex-col items-center gap-0.5 px-1.5 py-2 rounded-xl text-muted hover:text-accent min-w-[3.25rem]"
            >
              <LogIn className="w-5 h-5" />
              <span className="text-[10px] font-medium">{t(language, "login")}</span>
            </button>
          ) : (
            <Link
              href="/settings"
              className={`calm-focus flex flex-col items-center gap-0.5 px-1.5 py-2 rounded-xl min-w-[3.25rem] ${
                pathname === "/settings" ? "text-accent" : "text-muted hover:text-secondary"
              }`}
            >
              <span className="text-xl">⚙️</span>
              <span className="text-[10px] font-medium">{t(language, "settings")}</span>
            </Link>
          )}
        </div>
      </nav>

      <AICompanionFAB />
    </div>
  );
}
