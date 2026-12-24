"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import { FloralDivider } from "@/components/ornaments/FloralDivider";
import { WEDDING_FUNCTIONS } from "@/lib/wedding-data";

export function VenuesSection() {
  const venueFunctions = WEDDING_FUNCTIONS.filter((fn) => Boolean(fn.venue));

  return (
    <section
      id="venues"
      className="relative px-4 py-16 sm:py-24"
      aria-label="Wedding & Reception Venues"
    >
      <div className="mx-auto max-w-[460px]">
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
          <p className="mt-3 font-serif italic text-sm sm:text-base text-stone">
            Where our families gather to celebrate
          </p>
        </motion.div>

        <div className="space-y-8">
          {venueFunctions.map((fn, idx) => {
            if (!fn.venue) return null;

            return (
              <motion.article
                key={fn.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.75, delay: idx * 0.08 }}
                className="relative overflow-hidden rounded-2xl border border-gold/30 bg-obsidian/95 p-6 sm:p-7 shadow-[0_14px_40px_rgba(0,0,0,0.55)]"
              >
                {/* Corner diamond ornaments */}
                <span
                  className="pointer-events-none absolute top-3 left-3 h-1.5 w-1.5 rotate-45 bg-gold/60"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute top-3 right-3 h-1.5 w-1.5 rotate-45 bg-gold/60"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute bottom-3 left-3 h-1.5 w-1.5 rotate-45 bg-gold/60"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute bottom-3 right-3 h-1.5 w-1.5 rotate-45 bg-gold/60"
                  aria-hidden="true"
                />

                {/* Card content in clear visual hierarchy */}
                <div className="flex flex-col items-center text-center">
                  {/* 1. Prominent Function Heading */}
                  <h3 className="font-serif text-3xl sm:text-4xl font-semibold uppercase tracking-[0.2em] text-gold-gradient leading-none">
                    {fn.name}
                  </h3>
                  <p className="mt-1.5 font-sans text-sm tracking-[0.16em] text-gold-light/85">
                    {fn.hindiName}
                  </p>
                  <div
                    className="my-4 h-px w-24 bg-gradient-to-r from-transparent via-gold/60 to-transparent"
                    aria-hidden="true"
                  />

                  {/* 2. Location Icon */}
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-obsidian-elevated shadow-[0_0_18px_rgba(201,164,92,0.18)]">
                    <MapPin className="h-5 w-5 text-gold-light" aria-hidden="true" />
                  </div>

                  {/* 3. Date and Time */}
                  <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-stone">
                    {fn.fullDate} &bull; {fn.time}
                  </p>

                  {/* 4. Venue Name */}
                  <h4 className="mt-3.5 font-serif text-2xl sm:text-[26px] font-medium text-ivory leading-snug">
                    {fn.venue.name}
                  </h4>

                  {/* 5. Complete Venue Address */}
                  <p className="mt-1.5 max-w-[340px] font-serif text-sm sm:text-base text-stone/90 leading-relaxed">
                    {fn.venue.address}
                  </p>
                </div>

                {/* Embedded interactive Google Map */}
                <div className="mt-5 overflow-hidden rounded-xl border border-gold/25 bg-midnight">
                  <iframe
                    title={`${fn.name} Venue Map — ${fn.venue.name}`}
                    src={fn.venue.embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-48 w-full border-0 opacity-90 contrast-105 saturate-75"
                  />
                </div>

                {/* Gold-styled Get Directions button */}
                <div className="mt-5 flex justify-center">
                  <a
                    href={fn.venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full max-w-[260px] items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#E5C67A] via-[#C9A45C] to-[#9E7E3E] px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-midnight shadow-[0_6px_22px_rgba(0,0,0,0.45)] hover:brightness-110 active:scale-[0.99] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    Get Directions
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
