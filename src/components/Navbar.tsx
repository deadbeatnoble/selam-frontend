"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, MessageCircle, Heart, ClipboardList, Users, LogIn, LogOut } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";

const navItems = [
  { href: "/dashboard", icon: Home, labelKey: "dashboard" as const },
  { href: "/mood", icon: Heart, labelKey: "moodCheck" as const },
  { href: "/chat", icon: MessageCircle, labelKey: "aiCompanion" as const },
  { href: "/assessment", icon: ClipboardList, labelKey: "assessment" as const },
  { href: "/professionals", icon: Users, labelKey: "professionalHelp" as const },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { language, logout, isGuest } = useApp();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface/95 backdrop-blur-md border-t border-soft z-50">
      <div className="max-w-lg mx-auto flex justify-around items-center py-2.5 px-2">
        {navItems.map(({ href, icon: Icon, labelKey }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl transition-colors ${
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
            className="flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl text-muted hover:text-accent transition-colors"
          >
            <LogIn className="w-6 h-6" />
            <span className="text-[11px] font-medium">{t(language, "login")}</span>
          </button>
        ) : (
          <button
            onClick={logout}
            className="flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl text-muted hover:text-red-400 transition-colors"
          >
            <LogOut className="w-6 h-6" />
            <span className="text-[11px] font-medium">{t(language, "logout")}</span>
          </button>
        )}
      </div>
    </nav>
  );
}
