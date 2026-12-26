"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FloralDivider } from "@/components/ornaments/FloralDivider";
import { WEDDING_COUPLE } from "@/lib/wedding-data";

interface TimeRemaining {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

function getTimeRemaining(targetIso: string): TimeRemaining & { isPast: boolean } {
  const rawDiff = new Date(targetIso).getTime() - Date.now();
  const diff = Math.max(0, rawDiff);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
    isPast: rawDiff <= 0,
  };
}

export function CountdownTimer() {
  const [time, setTime] = useState<(TimeRemaining & { isPast: boolean }) | null>(null);

  useEffect(() => {
    const update = () => setTime(getTimeRemaining(WEDDING_COUPLE.mainDateIso));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: time?.days ?? "--" },
    { label: "Hours", value: time?.hours ?? "--" },
    { label: "Minutes", value: time?.minutes ?? "--" },
    { label: "Seconds", value: time?.seconds ?? "--" },
  ];

  return (
    <section
      id="countdown"
      className="relative bg-beige/75 px-4 py-14 sm:py-20 text-center border-y border-[rgba(140,115,83,0.18)]"
      aria-label="Wedding Countdown"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-[440px]"
      >
        <h2 className="font-script text-4xl sm:text-5xl text-gold-gradient">
          The celebration begins
        </h2>
        <FloralDivider />

        <div className="mt-8 flex items-start justify-center gap-2 sm:gap-4">
          {units.map((unit, idx) => (
            <React.Fragment key={unit.label}>
              <div className="flex flex-col items-center min-w-[58px] sm:min-w-[72px]">
                <span className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-ink tabular-nums">
                  {unit.value}
                </span>
                <span className="mt-1.5 font-serif text-xs sm:text-sm text-ink-muted font-medium">
                  {unit.label}
                </span>
              </div>
              {idx < units.length - 1 && (
                <span
                  className="font-serif text-3xl sm:text-4xl text-gold leading-none pt-1"
                  aria-hidden="true"
                >
                  :
                </span>
              )}
            </React.Fragment>
          ))}
        </div>

        <p className="mt-9 sm:mt-10 font-serif italic text-[18px] sm:text-[21px] leading-relaxed text-ink">
          {time?.isPast
            ? "Nikah celebrations — Friday, 25 December 2026 at 5:00 PM IST"
            : "Until the Nikah, on Friday, 25 December 2026 at 5:00 PM"}
        </p>
      </motion.div>
    </section>
  );
}
