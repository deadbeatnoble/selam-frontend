"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  MessageCircle,
  Heart,
  ClipboardList,
  Users,
  LogIn,
  LogOut,
  Settings,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import ThemeToggle from "@/components/ThemeToggle";

const navItems = [
  { href: "/dashboard", icon: Home, labelKey: "dashboard" as const },
  { href: "/mood", icon: Heart, labelKey: "moodCheck" as const },
  { href: "/chat", icon: MessageCircle, labelKey: "aiCompanion" as const },
  { href: "/assessment", icon: ClipboardList, labelKey: "assessment" as const },
  { href: "/professionals", icon: Users, labelKey: "professionalHelp" as const },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { language, logout, isGuest, user } = useApp();

  const NavLink = ({ href, icon: Icon, labelKey }: (typeof navItems)[0]) => {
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
        <Icon className="w-5 h-5 flex-shrink-0" />
        <span className="font-medium text-body-lg">{t(language, labelKey)}</span>
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-app flex">
      <aside className="hidden lg:flex flex-col w-72 border-r border-soft bg-surface/80 p-6 fixed inset-y-0 left-0">
        <div className="mb-8">
          <Link href="/dashboard" className="calm-focus flex items-center gap-3 rounded-xl">
            <span className="text-3xl" aria-hidden="true">🌿</span>
            <span className="text-xl font-bold text-primary">SelamMind</span>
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
              <Settings className="w-5 h-5" />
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
              className="calm-focus flex items-center gap-3 px-4 py-3.5 rounded-xl text-muted hover:text-red-400 w-full min-h-[3rem]"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">{t(language, "logout")}</span>
            </button>
          )}
        </div>
      </aside>

      <div className="flex-1 lg:ml-72">
        <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-surface/95 border-b border-soft backdrop-blur-sm">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="text-2xl">🌿</span>
            <span className="font-bold text-primary">SelamMind</span>
          </Link>
          <ThemeToggle compact />
        </header>
        <main className="page-content pb-32 lg:pb-10">{children}</main>
      </div>

      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface/95 backdrop-blur-md border-t border-soft z-50"
        aria-label="Mobile navigation"
      >
        <div className="max-w-lg mx-auto flex justify-around items-center py-3 px-2">
          {navItems.map(({ href, icon: Icon, labelKey }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`calm-focus flex flex-col items-center gap-1 px-2 py-2 rounded-xl min-w-[3.5rem] transition-colors duration-300 ${
                  active ? "text-accent" : "text-muted hover:text-secondary"
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-[11px] font-medium">{t(language, labelKey)}</span>
              </Link>
            );
          })}
          {isGuest ? (
            <button
              onClick={() => router.push("/auth")}
              className="calm-focus flex flex-col items-center gap-1 px-2 py-2 rounded-xl text-muted hover:text-accent min-w-[3.5rem]"
            >
              <LogIn className="w-6 h-6" />
              <span className="text-[11px] font-medium">{t(language, "login")}</span>
            </button>
          ) : (
            <Link
              href="/settings"
              className={`calm-focus flex flex-col items-center gap-1 px-2 py-2 rounded-xl min-w-[3.5rem] ${
                pathname === "/settings" ? "text-accent" : "text-muted hover:text-secondary"
              }`}
            >
              <Settings className="w-6 h-6" />
              <span className="text-[11px] font-medium">{t(language, "settings")}</span>
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
