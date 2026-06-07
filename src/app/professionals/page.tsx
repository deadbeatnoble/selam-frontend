"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Phone, MapPin, Calendar, CheckCircle, Video, Building2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { api } from "@/lib/api";
import AppShell from "@/components/AppShell";
import BookingCalendar, { combineDateAndTime } from "@/components/BookingCalendar";
import { getProfessionalMeta, SessionType } from "@/lib/professionals";

interface Professional {
  id: string;
  name: string;
  profession: string;
  city: string;
  phone: string;
  available: boolean;
}

type FilterSession = "all" | SessionType;
type FilterLocation = "all" | string;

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
  const [sessionFilter, setSessionFilter] = useState<FilterSession>("all");
  const [locationFilter, setLocationFilter] = useState<FilterLocation>("all");

  useEffect(() => {
    if (!isLoading && localStorage.getItem("onboardingComplete") !== "true") router.push("/");
  }, [isLoading, router]);

  useEffect(() => {
    api.getProfessionals().then(setProfessionals).catch(() => {});
    if (token) {
      api.getAppointments().then(setAppointments).catch(() => {});
    }
  }, [token, bookingSuccess]);

  const cities = useMemo(
    () => ["all", ...Array.from(new Set(professionals.map((p) => p.city)))],
    [professionals]
  );

  const filtered = useMemo(() => {
    return professionals.filter((prof) => {
      const meta = getProfessionalMeta(prof.name);
      if (locationFilter !== "all" && prof.city !== locationFilter) return false;
      if (sessionFilter !== "all" && !meta.sessionTypes.includes(sessionFilter)) return false;
      return true;
    });
  }, [professionals, locationFilter, sessionFilter]);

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
      <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-10">
        <h1 className="font-display text-heading sm:text-3xl lg:text-4xl font-bold text-primary mb-2">
          {t(language, "professionalHelp")}
        </h1>
        <p className="text-muted text-body-lg mb-6">{t(language, "availableProfessionals")}</p>

        {!token && (
          <div className="card mb-6 text-center clickable-card">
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
            <p className="text-sm text-muted">
              {emailSent ? t(language, "emailSentNotice") : t(language, "emailPendingNotice")}
            </p>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-6">
          <div className="flex flex-wrap gap-2">
            {(["all", "online", "in-person"] as FilterSession[]).map((f) => (
              <button
                key={f}
                onClick={() => setSessionFilter(f)}
                className={`filter-chip ${sessionFilter === f ? "filter-chip-active" : ""}`}
              >
                {f === "all" ? t(language, "allSessions") : f === "online" ? t(language, "online") : t(language, "inPerson")}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setLocationFilter(city)}
              className={`filter-chip ${locationFilter === city ? "filter-chip-active" : ""}`}
            >
              {city === "all" ? t(language, "allLocations") : city}
            </button>
          ))}
        </div>

        <div className="space-y-5 mb-8">
          {filtered.map((prof) => {
            const meta = getProfessionalMeta(prof.name);
            return (
              <div key={prof.id} className="card overflow-hidden">
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
                  <div className="relative w-full sm:w-28 h-28 flex-shrink-0 rounded-2xl overflow-hidden bg-surface mx-auto sm:mx-0">
                    <Image
                      src={meta.avatar}
                      alt={prof.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div className="flex-1 min-w-0 text-center sm:text-left">
                    <h3 className="font-display font-semibold text-primary text-body-lg">{prof.name}</h3>
                    <p className="text-sm text-accent font-medium">{professionLabel(prof.profession)}</p>
                    <p className="text-sm text-muted mt-2">{meta.bio}</p>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-3 text-sm text-muted">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {prof.city}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5" /> {prof.phone}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
                      {meta.sessionTypes.includes("online") && (
                        <span className="session-badge">
                          <Video className="w-3 h-3" /> {t(language, "online")}
                        </span>
                      )}
                      {meta.sessionTypes.includes("in-person") && (
                        <span className="session-badge">
                          <Building2 className="w-3 h-3" /> {t(language, "inPerson")}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {booking === prof.id ? (
                  <div className="mt-5 pt-5 border-t border-soft">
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
                      <button onClick={() => setBooking(null)} className="btn-secondary">
                        ✕
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => (token ? openBooking(prof.id) : router.push("/auth"))}
                    className="btn-primary w-full mt-5 clickable-card-hover"
                  >
                    <Calendar className="w-4 h-4 inline mr-2" />
                    {t(language, "bookAppointment")}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-muted py-8">{t(language, "noProfessionalsFound")}</p>
        )}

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
