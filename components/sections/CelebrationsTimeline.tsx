"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CalendarPlus, MapPin } from "lucide-react";
import { FloralDivider } from "@/components/ornaments/FloralDivider";
import { IslamicStarPattern } from "@/components/ornaments/IslamicStarPattern";
import { downloadTimelineCalendarEvent } from "@/lib/calendar";
import { TIMELINE_EVENTS } from "@/lib/wedding-data";

export function CelebrationsTimeline() {
  return (
    <section
      id="celebrations"
      className="relative bg-soft-ivory/65 px-4 py-16 sm:py-24 border-y border-[rgba(140,115,83,0.18)]"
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

        <div className="relative">
          <div
            className="pointer-events-none absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-gold/65 to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-12 sm:space-y-14">
            {TIMELINE_EVENTS.map((ev, index) => {
              const imageOnLeft = index % 2 === 0;
              const showDayBanner =
                index === 0 || TIMELINE_EVENTS[index - 1].dayGroup !== ev.dayGroup;

              return (
                <React.Fragment key={ev.id}>
                  {showDayBanner && (
                    <div className="relative z-10 flex justify-center">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(140,115,83,0.38)] bg-cream px-4 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-ink shadow-sm">
                        <IslamicStarPattern size={12} />
                        {ev.dayGroup}
                      </span>
                    </div>
                  )}

                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.75, delay: 0.05, ease: "easeOut" }}
                    className="relative grid grid-cols-2 items-center gap-6 sm:gap-8"
                  >
                    <div
                      className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-bronze bg-soft-ivory"
                      aria-hidden="true"
                    />

                    <div
                      className={`flex justify-center ${
                        imageOnLeft ? "order-1 pr-2" : "order-2 pl-2"
                      }`}
                    >
                      <div className="relative aspect-[3/4] w-32 sm:w-40 overflow-hidden rounded-t-[44%] rounded-b-lg border border-[rgba(140,115,83,0.45)] bg-champagne p-1 shadow-[0_10px_28px_rgba(73,59,46,0.14)]">
                        <div className="relative h-full w-full overflow-hidden rounded-t-[43%] rounded-b-md">
                          <Image
                            src={ev.image}
                            alt={`${ev.title} celebration illustration`}
                            fill
                            loading="lazy"
                            sizes="(max-width: 640px) 128px, 160px"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>

                    <div
                      className={`flex flex-col ${
                        imageOnLeft
                          ? "order-2 items-start text-left pl-2"
                          : "order-1 items-end text-right pr-2"
                      }`}
                    >
                      <span className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-ink-muted font-medium">
                        {ev.shortDate}
                      </span>
                      <span className="mt-1 font-serif text-sm sm:text-base font-medium text-bronze">
                        {ev.timeLabel}
                      </span>
                      <h3 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-ink leading-snug">
                        {ev.title}
                      </h3>
                      {ev.venueLabel && (
                        <span className="mt-1 inline-flex items-center gap-1 font-sans text-xs text-ink-muted">
                          <MapPin className="h-3 w-3 text-bronze shrink-0" aria-hidden="true" />
                          {ev.venueLabel}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => downloadTimelineCalendarEvent(ev)}
                        className="mt-2.5 inline-flex items-center gap-1 font-serif text-xs sm:text-sm text-bronze underline decoration-gold/65 underline-offset-4 hover:text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded py-0.5"
                      >
                        <CalendarPlus className="h-3 w-3" aria-hidden="true" />
                        Add to calendar
                      </button>
                    </div>
                  </motion.div>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
