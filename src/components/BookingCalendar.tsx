"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { t, Language } from "@/lib/i18n";

const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00",
];

interface Props {
  language: Language;
  selectedDate: Date | null;
  selectedTime: string | null;
  onDateChange: (date: Date | null) => void;
  onTimeChange: (time: string | null) => void;
}

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export default function BookingCalendar({
  language,
  selectedDate,
  selectedTime,
  onDateChange,
  onTimeChange,
}: Props) {
  const today = startOfDay(new Date());
  const [viewMonth, setViewMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  const calendarDays = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
    return cells;
  }, [viewMonth]);

  const monthLabel = viewMonth.toLocaleDateString(
    language === "am" ? "am-ET" : language === "om" ? "om-ET" : "en-US",
    { month: "long", year: "numeric" }
  );

  const weekdayLabels = useMemo(() => {
    const base = new Date(2024, 0, 7);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      return d.toLocaleDateString(language === "en" ? "en-US" : "en-US", { weekday: "short" });
    });
  }, [language]);

  const formatTimeLabel = (slot: string) => {
    const [h, m] = slot.split(":").map(Number);
    const d = new Date();
    d.setHours(h, m, 0, 0);
    return d.toLocaleTimeString(language === "en" ? "en-US" : "en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm text-muted mb-3">{t(language, "pickDate")}</p>
        <div className="bg-surface rounded-2xl border border-soft p-4">
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={() => setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1))}
              className="p-2 rounded-xl hover:bg-card text-muted hover:text-accent"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="font-semibold text-primary capitalize">{monthLabel}</span>
            <button
              type="button"
              onClick={() => setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1))}
              className="p-2 rounded-xl hover:bg-card text-muted hover:text-accent"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2">
            {weekdayLabels.map((wd) => (
              <div key={wd} className="text-center text-xs font-medium text-muted py-1">
                {wd}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day, i) => {
              if (!day) return <div key={`empty-${i}`} />;
              const isPast = day < today;
              const isSelected = selectedDate && sameDay(day, selectedDate);
              const isToday = sameDay(day, today);
              return (
                <button
                  key={day.toISOString()}
                  type="button"
                  disabled={isPast}
                  onClick={() => {
                    onDateChange(day);
                    onTimeChange(null);
                  }}
                  className={`aspect-square rounded-xl text-sm font-medium transition-all ${
                    isPast
                      ? "text-slate-600 cursor-not-allowed"
                      : isSelected
                        ? "bg-accent text-[var(--text-on-accent)] shadow-lg scale-105"
                        : isToday
                          ? "border-2 border-accent-muted/50 text-accent hover:bg-accent-muted/10"
                          : "text-secondary hover:bg-card hover:text-accent"
                  }`}
                >
                  {day.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {selectedDate && (
        <div>
          <p className="text-sm text-muted mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4" />
            {t(language, "pickTime")}
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-2">
            {TIME_SLOTS.map((slot) => {
              const slotDate = new Date(selectedDate);
              const [h, m] = slot.split(":").map(Number);
              slotDate.setHours(h, m, 0, 0);
              const isPastSlot = slotDate <= new Date();
              const active = selectedTime === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  disabled={isPastSlot}
                  onClick={() => onTimeChange(slot)}
                  className={`py-3 px-2 rounded-xl text-sm font-medium border-2 transition-all ${
                    isPastSlot
                      ? "border-soft text-slate-600 cursor-not-allowed"
                      : active
                        ? "border-teal bg-accent-muted/15 text-accent"
                        : "border-soft text-secondary hover:border-accent-muted/40 hover:bg-accent-muted/5"
                  }`}
                >
                  {formatTimeLabel(slot)}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function combineDateAndTime(date: Date, time: string): Date {
  const [h, m] = time.split(":").map(Number);
  const combined = new Date(date);
  combined.setHours(h, m, 0, 0);
  return combined;
}
