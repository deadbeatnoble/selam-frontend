"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Phone, MapPin, Calendar, CheckCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { api } from "@/lib/api";
import AppShell from "@/components/AppShell";
import BookingCalendar, { combineDateAndTime } from "@/components/BookingCalendar";

interface Professional {
  id: string;
  name: string;
  profession: string;
  city: string;
  phone: string;
  available: boolean;
}

const professionEmoji: Record<string, string> = {
  Psychologist: "🧠",
  Psychiatrist: "👨‍⚕️",
  Counselor: "💬",
};

export default function ProfessionalsPage() {
  const { language, token, isLoading } = useApp();
  const router = useRouter();
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [appointments, setAppointments] = useState<Array<{ professional_name: string; appointment_date: string; status: string }>>([]);
  const [booking, setBooking] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isLoading && localStorage.getItem("onboardingComplete") !== "true") router.push("/");
  }, [isLoading, router]);

  useEffect(() => {
    api.getProfessionals().then(setProfessionals).catch(() => {});
    if (token) {
      api.getAppointments().then(setAppointments).catch(() => {});
    }
  }, [token, bookingSuccess]);

  const openBooking = (profId: string) => {
    setBooking(profId);
    setSelectedDate(null);
    setSelectedTime(null);
    setBookingError("");
  };

  const handleBook = async (profId: string) => {
    if (!token) {
      router.push("/auth");
      return;
    }
    if (!selectedDate || !selectedTime) return;
    setSubmitting(true);
    setBookingError("");
    try {
      const datetime = combineDateAndTime(selectedDate, selectedTime);
      const res = await api.bookAppointment(profId, datetime.toISOString());
      setBookingSuccess(true);
      setEmailSent(res.email_sent);
      setBooking(null);
      setSelectedDate(null);
      setSelectedTime(null);
      setTimeout(() => {
        setBookingSuccess(false);
        setEmailSent(false);
      }, 5000);
    } catch (err) {
      setBookingError(err instanceof Error ? err.message : "Booking failed");
    } finally {
      setSubmitting(false);
    }
  };

  const professionLabel = (p: string) => {
    const map: Record<string, "psychologist" | "psychiatrist" | "counselor"> = {
      Psychologist: "psychologist",
      Psychiatrist: "psychiatrist",
      Counselor: "counselor",
    };
    return t(language, map[p] || "psychologist");
  };

  if (isLoading) return null;

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto p-6 lg:p-10">
        <h1 className="text-heading lg:text-4xl font-bold text-primary mb-2">{t(language, "professionalHelp")}</h1>
        <p className="text-muted text-body-lg mb-6">{t(language, "availableProfessionals")}</p>

        {!token && (
          <div className="card mb-6 text-center">
            <p className="text-muted mb-3">{t(language, "loginToSave")}</p>
            <button onClick={() => router.push("/auth")} className="btn-primary">
              {t(language, "login")}
            </button>
          </div>
        )}

        {bookingSuccess && (
          <div className="bg-mint/10 border border-mint/30 rounded-xl p-4 mb-4">
            <div className="flex items-center gap-2 text-mint mb-1">
              <CheckCircle className="w-5 h-5" />
              {t(language, "bookingSuccess")}
            </div>
            <p className="text-sm text-muted">{emailSent ? t(language, "emailSentNotice") : t(language, "emailPendingNotice")}</p>
          </div>
        )}

        <div className="space-y-4 mb-8">
          {professionals.map((prof) => (
            <div key={prof.id} className="card">
              <div className="flex items-start gap-3">
                <span className="text-3xl">{professionEmoji[prof.profession] || "👤"}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-primary text-body-lg">{prof.name}</h3>
                  <p className="text-sm text-accent">{professionLabel(prof.profession)}</p>
                  <div className="flex items-center gap-1 text-sm text-muted mt-1">
                    <MapPin className="w-3 h-3" /> {prof.city}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted">
                    <Phone className="w-3 h-3" /> {prof.phone}
                  </div>
                </div>
              </div>

              {booking === prof.id ? (
                <div className="mt-4 pt-4 border-t border-soft">
                  <BookingCalendar
                    language={language}
                    selectedDate={selectedDate}
                    selectedTime={selectedTime}
                    onDateChange={setSelectedDate}
                    onTimeChange={setSelectedTime}
                  />
                  {bookingError && <p className="text-red-400 text-sm mb-3">{bookingError}</p>}
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => handleBook(prof.id)}
                      disabled={!selectedDate || !selectedTime || submitting}
                      className="btn-primary flex-1"
                    >
                      {submitting ? "..." : t(language, "confirmBooking")}
                    </button>
                    <button
                      onClick={() => setBooking(null)}
                      className="btn-secondary"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => (token ? openBooking(prof.id) : router.push("/auth"))}
                  className="btn-primary w-full mt-4"
                >
                  <Calendar className="w-4 h-4 inline mr-2" />
                  {t(language, "bookAppointment")}
                </button>
              )}
            </div>
          ))}
        </div>

        {appointments.length > 0 && (
          <>
            <h2 className="font-semibold text-secondary mb-3 text-body-lg">{t(language, "myAppointments")}</h2>
            <div className="space-y-2">
              {appointments.map((appt, i) => (
                <div key={i} className="card py-4">
                  <p className="font-medium text-primary">{appt.professional_name}</p>
                  <p className="text-sm text-muted">{new Date(appt.appointment_date).toLocaleString()}</p>
                  <span className="text-xs bg-yellow-500/15 text-yellow-400 px-2 py-0.5 rounded-full mt-1 inline-block">
                    {t(language, "pending")}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}
