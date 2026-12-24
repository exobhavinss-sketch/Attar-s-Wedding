"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FloralDivider } from "@/components/ornaments/FloralDivider";
import { IslamicStarPattern } from "@/components/ornaments/IslamicStarPattern";
import { WEDDING_FUNCTIONS } from "@/lib/wedding-data";

export function DressCodeSection() {
  return (
    <section
      id="dress-code"
      className="relative px-4 py-16 sm:py-24"
      aria-label="Dress Code"
    >
      <div className="mx-auto max-w-[540px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="font-script text-4xl sm:text-5xl text-gold-gradient">
            Dress code
          </h2>
          <FloralDivider />
          <p className="mt-4 font-serif italic text-sm sm:text-base text-ink-muted">
            A colour for each function,
            <br />
            if you&apos;d like a hint.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="relative mx-auto mt-6 mb-8 aspect-[16/9] w-full overflow-hidden rounded-xl border border-[rgba(140,115,83,0.3)] bg-beige shadow-[0_8px_24px_rgba(73,59,46,0.1)]"
        >
          <Image
            src="/images/dress-code-guests-beige.jpg"
            alt="Wedding guests in traditional South Asian wedding attire"
            fill
            loading="lazy"
            sizes="(max-width: 540px) 100vw, 540px"
            className="object-cover object-center"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(232,220,200,0.45) 0%, transparent 16%, transparent 82%, rgba(232,220,200,0.65) 100%)",
            }}
            aria-hidden="true"
          />
        </motion.div>

        <div className="space-y-4">
          {WEDDING_FUNCTIONS.map((fn, index) => {
            const title = fn.id === "wedding" ? "Wedding (Nikah)" : fn.name;

            return (
              <motion.article
                key={fn.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.05 }}
                className="group relative rounded-2xl rounded-t-[26px] border border-[rgba(140,115,83,0.3)] bg-cream px-5 py-4 sm:px-6 sm:py-5 shadow-[0_4px_16px_rgba(73,59,46,0.06)] transition-transform duration-300 md:hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <IslamicStarPattern size={14} className="shrink-0" />
                      <h3 className="font-serif text-xl sm:text-[22px] font-semibold text-ink">
                        {title}
                      </h3>
                      <span className="font-sans text-xs text-ink-muted">
                        {fn.hindiName}
                      </span>
                    </div>

                    <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.16em] text-bronze font-medium">
                      {fn.fullDate} &bull; {fn.time.toUpperCase()}
                    </p>

                    <p className="mt-2 font-serif text-sm sm:text-base text-ink-muted leading-relaxed">
                      {fn.dressCode}
                    </p>
                  </div>

                  <div
                    className="flex shrink-0 items-center gap-2 pt-1"
                    aria-label={`${fn.name} colour palette`}
                  >
                    {fn.swatches.map((hex) => (
                      <span
                        key={hex}
                        className="h-6 w-6 rounded-full border border-[rgba(140,115,83,0.45)] shadow-sm"
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    ))}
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
