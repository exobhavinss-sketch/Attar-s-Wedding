"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import { FloralDivider } from "@/components/ornaments/FloralDivider";
import { IslamicStarPattern } from "@/components/ornaments/IslamicStarPattern";
import { WEDDING_FUNCTIONS } from "@/lib/wedding-data";

export function VenuesSection() {
  const venueFunctions = WEDDING_FUNCTIONS.filter((fn) => Boolean(fn.venue));

  return (
    <section
      id="venues"
      className="relative px-4 py-16 sm:py-24"
      aria-label="Wedding & Reception Venues"
    >
      <div className="mx-auto max-w-[460px] md:max-w-[920px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <h2 className="font-script text-4xl sm:text-5xl text-gold-gradient">
            The venues
          </h2>
          <FloralDivider />
          <p className="mt-3 font-serif italic text-sm sm:text-base text-ink-muted">
            Where our families gather to celebrate
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {venueFunctions.map((fn, idx) => {
            if (!fn.venue) return null;
            const heading = fn.id === "wedding" ? "Wedding (Nikah)" : fn.name;

            return (
              <motion.article
                key={fn.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.75, delay: idx * 0.08 }}
                className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[rgba(140,115,83,0.32)] bg-cream p-6 sm:p-7 shadow-[0_14px_38px_rgba(73,59,46,0.1)]"
              >
                <span className="pointer-events-none absolute top-3 left-3 h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
                <span className="pointer-events-none absolute top-3 right-3 h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
                <span className="pointer-events-none absolute bottom-3 left-3 h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
                <span className="pointer-events-none absolute bottom-3 right-3 h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />

                <div className="flex flex-col items-center text-center">
                  <div className="mb-2 flex items-center gap-2">
                    <IslamicStarPattern size={16} />
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold uppercase tracking-[0.16em] text-gold-gradient leading-tight">
                    {heading}
                  </h3>
                  <p className="mt-1 font-sans text-sm tracking-[0.16em] text-bronze">
                    {fn.hindiName}
                  </p>
                  <div
                    className="my-4 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent"
                    aria-hidden="true"
                  />

                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(140,115,83,0.4)] bg-champagne shadow-[0_4px_14px_rgba(140,115,83,0.18)]">
                    <MapPin className="h-5 w-5 text-ink" aria-hidden="true" />
                  </div>

                  <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-ink-muted font-medium">
                    {fn.fullDate} &bull; {fn.time.toUpperCase()}
                  </p>

                  <h4 className="mt-3.5 font-serif text-2xl sm:text-[25px] font-semibold text-ink leading-snug">
                    {fn.venue.name}
                  </h4>

                  <p className="mt-1.5 max-w-[340px] font-serif text-sm sm:text-base text-ink-muted leading-relaxed">
                    {fn.venue.address}
                  </p>
                </div>

                <div>
                  <div className="mt-5 overflow-hidden rounded-xl border border-[rgba(140,115,83,0.3)] bg-soft-ivory">
                    <iframe
                      title={`${fn.name} Venue Map — ${fn.venue.name}`}
                      src={fn.venue.embedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-48 w-full border-0"
                    />
                  </div>

                  <div className="mt-5 flex justify-center">
                    <a
                      href={fn.venue.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full max-w-[260px] items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#D6B66E] via-[#C4A35D] to-[#B99A68] px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-ink border border-[rgba(140,115,83,0.45)] shadow-[0_6px_20px_rgba(73,59,46,0.16)] hover:brightness-105 active:scale-[0.99] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
                    >
                      <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                      Get Directions
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
