"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, MessageCircle, Minus, Plus } from "lucide-react";
import { FloralDivider } from "@/components/ornaments/FloralDivider";
import { IslamicStarPattern } from "@/components/ornaments/IslamicStarPattern";
import {
  AttendanceStatus,
  buildWhatsAppUrl,
  RsvpWhatsAppDetails,
} from "@/lib/whatsapp";

interface FieldErrors {
  guestName?: string;
  whatsappNumber?: string;
  attendanceStatus?: string;
  guestCount?: string;
  message?: string;
}

export function RsvpForm() {
  const [guestName, setGuestName] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [attendanceStatus, setAttendanceStatus] = useState<AttendanceStatus | null>(null);
  const [guestCount, setGuestCount] = useState<number>(1);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [savedDetails, setSavedDetails] = useState<RsvpWhatsAppDetails | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const validate = (): FieldErrors => {
    const errors: FieldErrors = {};
    const trimmedName = guestName.trim();
    if (trimmedName.length < 2 || trimmedName.length > 100) {
      errors.guestName = "Please enter your full name (2–100 characters).";
    } else if (/https?:\/\/|<[^>]+>/i.test(trimmedName)) {
      errors.guestName = "Name contains invalid characters.";
    }

    const trimmedPhone = whatsappNumber.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, "");
    if (!/^[+\d\s()-]{7,24}$/.test(trimmedPhone) || phoneDigits.length < 10 || phoneDigits.length > 15) {
      errors.whatsappNumber = "Please enter a valid WhatsApp number (10–15 digits).";
    }

    if (!attendanceStatus) {
      errors.attendanceStatus = "Please select your attendance response.";
    }

    if (attendanceStatus === "accept") {
      if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 20) {
        errors.guestCount = "Please enter a valid guest count (1–20).";
      }
    }

    if (message.trim().length > 500) {
      errors.message = "Message must be 500 characters or fewer.";
    }

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setServerError(null);
    setSavedDetails(null);
    setWhatsappUrl(null);

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    const payloadDetails: RsvpWhatsAppDetails = {
      guestName: guestName.trim(),
      whatsappNumber: whatsappNumber.trim(),
      attendanceStatus: attendanceStatus!,
      guestCount: attendanceStatus === "accept" ? guestCount : 0,
      message: message.trim() || undefined,
    };

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payloadDetails,
          website: honeypot,
          startedAt: startedAtRef.current,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        whatsappNumber?: string;
      };

      if (!res.ok || !data.ok) {
        setServerError(data.error ?? "Unable to save RSVP. Please try again.");
        return;
      }

      const recipient = data.whatsappNumber ?? "919XXXXXXXXX";
      const url = buildWhatsAppUrl(recipient, payloadDetails);
      setSavedDetails(payloadDetails);
      setWhatsappUrl(url);
    } catch {
      setServerError("Network error while saving your RSVP. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="relative bg-soft-ivory/65 px-4 py-16 sm:py-24 border-y border-[rgba(140,115,83,0.18)]"
      aria-label="RSVP"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-[480px]"
      >
        <div className="text-center mb-9">
          <h2 className="font-script text-4xl sm:text-5xl text-gold-gradient">
            Kindly Respond
          </h2>
          <FloralDivider />
          <p className="mt-3 font-serif italic text-sm sm:text-base text-ink-muted">
            We would be honoured to know if you can join us in celebrating this blessed union.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="relative space-y-5 rounded-2xl border border-[rgba(140,115,83,0.3)] bg-cream p-6 sm:p-8 shadow-[0_12px_32px_rgba(73,59,46,0.08)]"
        >
          <input
            type="text"
            name="website"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          {/* 1. Full Name */}
          <div>
            <label
              htmlFor="rsvp-full-name"
              className="block font-sans text-[11px] uppercase tracking-[0.2em] text-ink-muted font-semibold mb-2"
            >
              Full Name <span className="text-bronze">*</span>
            </label>
            <input
              id="rsvp-full-name"
              type="text"
              required
              maxLength={100}
              value={guestName}
              onChange={(e) => {
                setGuestName(e.target.value);
                if (fieldErrors.guestName) setFieldErrors((p) => ({ ...p, guestName: undefined }));
              }}
              placeholder="e.g. Ayesha Khan"
              className="w-full rounded-xl border border-[rgba(140,115,83,0.35)] bg-soft-ivory px-4 py-3 font-serif text-base text-ink placeholder:text-ink-muted/60 focus:border-bronze focus:outline-none focus:ring-1 focus:ring-gold/60 transition-colors"
            />
            {fieldErrors.guestName && (
              <p className="mt-1.5 font-sans text-xs text-red-800" role="alert">
                {fieldErrors.guestName}
              </p>
            )}
          </div>

          {/* 2. WhatsApp Number */}
          <div>
            <label
              htmlFor="rsvp-whatsapp"
              className="block font-sans text-[11px] uppercase tracking-[0.2em] text-ink-muted font-semibold mb-2"
            >
              WhatsApp Number <span className="text-bronze">*</span>
            </label>
            <input
              id="rsvp-whatsapp"
              type="tel"
              required
              maxLength={24}
              value={whatsappNumber}
              onChange={(e) => {
                setWhatsappNumber(e.target.value);
                if (fieldErrors.whatsappNumber) {
                  setFieldErrors((p) => ({ ...p, whatsappNumber: undefined }));
                }
              }}
              placeholder="e.g. +91 98765 43210"
              className="w-full rounded-xl border border-[rgba(140,115,83,0.35)] bg-soft-ivory px-4 py-3 font-serif text-base text-ink placeholder:text-ink-muted/60 focus:border-bronze focus:outline-none focus:ring-1 focus:ring-gold/60 transition-colors"
            />
            {fieldErrors.whatsappNumber && (
              <p className="mt-1.5 font-sans text-xs text-red-800" role="alert">
                {fieldErrors.whatsappNumber}
              </p>
            )}
          </div>

          {/* 3. Attendance Status */}
          <div>
            <span className="block font-sans text-[11px] uppercase tracking-[0.2em] text-ink-muted font-semibold mb-2.5">
              Attendance Status <span className="text-bronze">*</span>
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Attendance Status">
              {(
                [
                  { id: "accept", label: "Joyfully Accept" },
                  { id: "decline", label: "Regretfully Decline" },
                ] as const
              ).map((opt) => {
                const selected = attendanceStatus === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => {
                      setAttendanceStatus(opt.id);
                      if (fieldErrors.attendanceStatus || fieldErrors.guestCount) {
                        setFieldErrors((p) => ({
                          ...p,
                          attendanceStatus: undefined,
                          guestCount: undefined,
                        }));
                      }
                    }}
                    className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 font-serif text-base transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze ${
                      selected
                        ? "border-bronze bg-champagne text-ink font-semibold shadow-sm"
                        : "border-[rgba(140,115,83,0.32)] bg-soft-ivory text-ink-muted hover:border-gold"
                    }`}
                  >
                    <IslamicStarPattern size={13} className={selected ? "opacity-100" : "opacity-45"} />
                    {opt.label}
                  </button>
                );
              })}
            </div>
            {fieldErrors.attendanceStatus && (
              <p className="mt-1.5 font-sans text-xs text-red-800" role="alert">
                {fieldErrors.attendanceStatus}
              </p>
            )}
          </div>

          {/* 4. Conditional Number of Guests */}
          <AnimatePresence initial={false}>
            {attendanceStatus === "accept" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="pt-1">
                  <label
                    htmlFor="rsvp-guest-count"
                    className="block font-sans text-[11px] uppercase tracking-[0.2em] text-ink-muted font-semibold mb-2"
                  >
                    Number of Guests <span className="text-bronze">*</span>
                  </label>
                  <div className="flex items-center justify-between rounded-xl border border-[rgba(140,115,83,0.35)] bg-soft-ivory px-4 py-2.5">
                    <button
                      type="button"
                      onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                      disabled={guestCount <= 1 || isSubmitting}
                      aria-label="Decrease number of guests"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(140,115,83,0.4)] bg-champagne text-ink hover:bg-gold/30 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>

                    <input
                      id="rsvp-guest-count"
                      type="number"
                      min={1}
                      max={20}
                      value={guestCount}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10);
                        setGuestCount(Number.isNaN(val) ? 0 : val);
                        if (fieldErrors.guestCount) {
                          setFieldErrors((p) => ({ ...p, guestCount: undefined }));
                        }
                      }}
                      className="w-16 bg-transparent text-center font-serif text-xl font-semibold text-ink focus:outline-none tabular-nums"
                    />

                    <button
                      type="button"
                      onClick={() => setGuestCount((c) => Math.min(20, c + 1))}
                      disabled={guestCount >= 20 || isSubmitting}
                      aria-label="Increase number of guests"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(140,115,83,0.4)] bg-champagne text-ink hover:bg-gold/30 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {fieldErrors.guestCount && (
                    <p className="mt-1.5 font-sans text-xs text-red-800" role="alert">
                      {fieldErrors.guestCount}
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 5. Additional Message (Optional) */}
          <div>
            <label
              htmlFor="rsvp-message"
              className="block font-sans text-[11px] uppercase tracking-[0.2em] text-ink-muted font-semibold mb-2"
            >
              Additional Message <span className="font-normal normal-case">(Optional)</span>
            </label>
            <textarea
              id="rsvp-message"
              rows={3}
              maxLength={500}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (fieldErrors.message) setFieldErrors((p) => ({ ...p, message: undefined }));
              }}
              placeholder="Any blessings, dietary notes, or arrival details..."
              className="w-full rounded-xl border border-[rgba(140,115,83,0.35)] bg-soft-ivory px-4 py-3 font-serif text-base text-ink placeholder:text-ink-muted/60 focus:border-bronze focus:outline-none focus:ring-1 focus:ring-gold/60 transition-colors resize-none"
            />
            {fieldErrors.message && (
              <p className="mt-1.5 font-sans text-xs text-red-800" role="alert">
                {fieldErrors.message}
              </p>
            )}
          </div>

          {serverError && (
            <div
              role="alert"
              className="rounded-xl border border-red-800/30 bg-red-100/85 px-4 py-3 font-serif text-sm text-red-900 text-center"
            >
              {serverError}
            </div>
          )}

          {savedDetails && whatsappUrl && (
            <div
              role="status"
              className="rounded-xl border border-[rgba(140,115,83,0.45)] bg-soft-ivory px-4 py-4 text-center space-y-3 shadow-sm"
            >
              <p className="inline-flex items-center justify-center gap-2 font-serif text-sm sm:text-base font-medium text-ink">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-bronze" />
                Thank you, {savedDetails.guestName}! Your RSVP has been saved.
              </p>
              <div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[rgba(140,115,83,0.45)] bg-champagne px-5 py-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ink hover:bg-gold/30 transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Confirm on WhatsApp
                </a>
              </div>
            </div>
          )}

          <div className="pt-2 flex flex-col items-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full max-w-[280px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-[#D6B66E] via-[#C4A35D] to-[#B99A68] px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-ink border border-[rgba(140,115,83,0.45)] shadow-[0_6px_20px_rgba(73,59,46,0.16)] hover:brightness-105 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving RSVP...
                </>
              ) : (
                "Submit RSVP"
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
