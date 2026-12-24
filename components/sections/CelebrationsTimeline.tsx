"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CalendarPlus } from "lucide-react";
import { FloralDivider } from "@/components/ornaments/FloralDivider";
import { downloadCalendarEvent } from "@/lib/calendar";
import { WEDDING_FUNCTIONS } from "@/lib/wedding-data";

export function CelebrationsTimeline() {
  return (
    <section
      id="celebrations"
      className="relative px-4 py-16 sm:py-24"
      aria-label="The Celebrations"
    >
      <div className="mx-auto max-w-[460px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-script text-4xl sm:text-5xl text-gold-gradient">
            The celebrations
          </h2>
          <FloralDivider />
        </motion.div>

        {/* Alternating vertical timeline */}
        <div className="relative">
          {/* Center vertical gold line */}
          <div
            className="pointer-events-none absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-gold/45 to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-12 sm:space-y-14">
            {WEDDING_FUNCTIONS.map((fn, index) => {
              const imageOnLeft = index % 2 === 0;

              return (
                <motion.div
                  key={fn.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, delay: 0.05, ease: "easeOut" }}
                  className="relative grid grid-cols-2 items-center gap-6 sm:gap-8"
                >
                  {/* Center diamond node */}
                  <div
                    className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-gold-light bg-midnight"
                    aria-hidden="true"
                  />

                  {/* Illustration */}
                  <div
                    className={`flex justify-center ${
                      imageOnLeft ? "order-1 pr-2" : "order-2 pl-2"
                    }`}
                  >
                    <div className="relative aspect-[3/4] w-32 sm:w-40 overflow-hidden rounded-t-[44%] rounded-b-lg border border-gold/25 bg-obsidian shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
                      <Image
                        src={fn.image}
                        alt={`${fn.name} ceremony illustration`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 128px, 160px"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Event details */}
                  <div
                    className={`flex flex-col ${
                      imageOnLeft
                        ? "order-2 items-start text-left pl-2"
                        : "order-1 items-end text-right pr-2"
                    }`}
                  >
                    <span className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-stone">
                      {fn.shortDate}
                    </span>
                    <span className="mt-1 font-script text-2xl sm:text-3xl text-gold-gradient leading-tight">
                      {fn.time}
                    </span>
                    <h3 className="mt-1 font-serif text-xl sm:text-2xl font-medium text-ivory">
                      {fn.name}
                    </h3>
                    <span className="font-sans text-xs text-stone/90">
                      {fn.hindiName}
                    </span>
                    <button
                      type="button"
                      onClick={() => downloadCalendarEvent(fn)}
                      className="mt-2.5 inline-flex items-center gap-1 font-serif text-xs sm:text-sm text-gold-light/90 underline decoration-gold/45 underline-offset-4 hover:text-ivory transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded py-0.5"
                    >
                      <CalendarPlus className="h-3 w-3" aria-hidden="true" />
                      Add to calendar
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

