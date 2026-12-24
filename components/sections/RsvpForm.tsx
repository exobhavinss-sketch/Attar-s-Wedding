"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, MessageCircle, Minus, Plus } from "lucide-react";
import { FloralDivider } from "@/components/ornaments/FloralDivider";
import { WEDDING_FUNCTIONS } from "@/lib/wedding-data";
import { buildWhatsAppUrl, RsvpCounts } from "@/lib/whatsapp";

const INITIAL_COUNTS: RsvpCounts = {
  haldi: 1,
  mehendi: 1,
  sangeet: 1,
  wedding: 1,
  reception: 1,
};

export function RsvpForm() {
  const [guestName, setGuestName] = useState("");
  const [counts, setCounts] = useState<RsvpCounts>(INITIAL_COUNTS);
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [whatsappFallbackUrl, setWhatsappFallbackUrl] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const updateCount = (fnId: keyof RsvpCounts, delta: number) => {
    setCounts((prev) => {
      const next = Math.max(0, Math.min(20, prev[fnId] + delta));
      return { ...prev, [fnId]: next };
    });
    if (errorMessage) setErrorMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setWhatsappFallbackUrl(null);

    const trimmedName = guestName.trim();
    if (trimmedName.length < 2) {
      setErrorMessage("Please enter your name so we know who is joining us.");
      return;
    }

    const totalGuests = Object.values(counts).reduce((sum, n) => sum + n, 0);
    if (totalGuests < 1) {
      setErrorMessage("Please select at least 1 guest for at least one function.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName: trimmedName,
          counts,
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
        setErrorMessage(data.error ?? "Unable to save RSVP. Please try again.");
        return;
      }

      const recipient = data.whatsappNumber ?? "919XXXXXXXXX";
      const waUrl = buildWhatsAppUrl(recipient, trimmedName, counts);
      setSubmittedName(trimmedName);
      setWhatsappFallbackUrl(waUrl);

      window.open(waUrl, "_blank", "noopener,noreferrer");
    } catch {
      setErrorMessage("Network error while saving your RSVP. Please try again.");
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
        className="mx-auto max-w-[440px]"
      >
        <div className="text-center mb-10">
          <h2 className="font-script text-4xl sm:text-5xl text-gold-gradient">
            Will you join us?
          </h2>
          <FloralDivider />
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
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

          <div>
            <label
              htmlFor="guest-name"
              className="block font-sans text-[11px] uppercase tracking-[0.22em] text-ink-muted font-medium mb-2.5"
            >
              Your Name
            </label>
            <input
              id="guest-name"
              type="text"
              required
              maxLength={100}
              value={guestName}
              onChange={(e) => {
                setGuestName(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              placeholder="e.g. Shreya Sharma"
              className="w-full rounded-xl border border-[rgba(140,115,83,0.35)] bg-cream px-4 py-3.5 font-serif text-base text-ink placeholder:text-ink-muted/60 focus:border-bronze focus:outline-none focus:ring-1 focus:ring-gold/60 transition-colors"
            />
          </div>

          <div className="divide-y divide-[rgba(140,115,83,0.22)] border-t border-b border-[rgba(140,115,83,0.22)]">
            {WEDDING_FUNCTIONS.map((fn) => {
              const value = counts[fn.id];
              return (
                <div
                  key={fn.id}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <div>
                    <p className="font-serif text-lg font-medium text-ink">
                      {fn.name}
                    </p>
                    <p className="font-sans text-[11px] text-ink-muted">
                      {fn.shortDate}
                    </p>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => updateCount(fn.id, -1)}
                      disabled={value <= 0 || isSubmitting}
                      aria-label={`Decrease guests for ${fn.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(140,115,83,0.4)] bg-champagne text-ink hover:bg-gold/30 hover:border-bronze disabled:opacity-35 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>

                    <span
                      className="w-5 text-center font-serif text-lg font-semibold tabular-nums text-ink"
                      aria-live="polite"
                    >
                      {value}
                    </span>

                    <button
                      type="button"
                      onClick={() => updateCount(fn.id, 1)}
                      disabled={value >= 20 || isSubmitting}
                      aria-label={`Increase guests for ${fn.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(140,115,83,0.4)] bg-champagne text-ink hover:bg-gold/30 hover:border-bronze disabled:opacity-35 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="rounded-xl border border-red-800/30 bg-red-100/80 px-4 py-3 font-serif text-sm text-red-900 text-center"
            >
              {errorMessage}
            </div>
          )}

          {submittedName && whatsappFallbackUrl && (
            <div
              role="status"
              className="rounded-xl border border-[rgba(140,115,83,0.4)] bg-cream px-4 py-3.5 text-center space-y-2 shadow-sm"
            >
              <p className="inline-flex items-center justify-center gap-2 font-serif text-sm sm:text-base font-medium text-ink">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-bronze" />
                Thank you, {submittedName}! Your RSVP has been recorded.
              </p>
              <div>
                <a
                  href={whatsappFallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-xs sm:text-sm text-bronze underline decoration-gold underline-offset-4 hover:text-ink"
                >
                  Tap here if WhatsApp didn&apos;t open automatically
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
                <>
                  <MessageCircle className="h-4 w-4" />
                  Send on WhatsApp
                </>
              )}
            </button>

            <p className="mt-4 max-w-[280px] text-center font-serif italic text-xs sm:text-sm text-ink-muted leading-relaxed">
              This opens WhatsApp with your reply written out. Nothing is sent
              until you press send.
            </p>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
