"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Wind, Moon, BookOpen, Music, PenLine } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import AppShell from "@/components/AppShell";

const items = [
  { icon: Wind, labelKey: "stressRelief" as const, href: "/chat?type=breathing" },
  { icon: Moon, labelKey: "sleepSupport" as const, href: "/chat" },
  { icon: BookOpen, labelKey: "bookRecommendations" as const, href: "/chat?type=books" },
  { icon: Music, labelKey: "focusMusic" as const, href: "/chat" },
  { icon: PenLine, labelKey: "journal" as const, href: "/mood" },
];

export default function WellnessPage() {
  const { language, isLoading } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && localStorage.getItem("onboardingComplete") !== "true") router.push("/");
  }, [isLoading, router]);

  if (isLoading) return null;

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto p-6 lg:p-10">
        <h1 className="text-heading lg:text-4xl font-bold text-primary mb-6">{t(language, "wellnessHub")}</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {items.map(({ icon: Icon, labelKey, href }) => (
            <Link key={labelKey} href={href} className="card flex items-center gap-4 hover:border-accent-muted/20 transition-colors py-5">
              <div className="p-3 bg-accent-muted/15 rounded-xl">
                <Icon className="w-7 h-7 text-accent" />
              </div>
              <span className="text-body-lg font-medium text-primary">{t(language, labelKey)}</span>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
