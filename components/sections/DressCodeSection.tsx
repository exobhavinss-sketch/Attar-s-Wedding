"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FloralDivider } from "@/components/ornaments/FloralDivider";
import { WEDDING_FUNCTIONS } from "@/lib/wedding-data";

export function DressCodeSection() {
  return (
    <section
      id="dress-code"
      className="relative px-4 py-16 sm:py-24"
      aria-label="Dress Code"
    >
      <div className="mx-auto max-w-[460px]">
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
          className="relative mx-auto mt-6 mb-6 aspect-[16/9] w-full overflow-hidden rounded-xl border border-[rgba(140,115,83,0.3)] bg-beige shadow-[0_8px_24px_rgba(73,59,46,0.1)]"
        >
          <Image
            src="/images/dress-code-guests-beige.jpg"
            alt="Wedding guests in traditional South Asian wedding attire"
            fill
            loading="lazy"
            sizes="(max-width: 460px) 100vw, 460px"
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

        <div className="divide-y divide-[rgba(140,115,83,0.25)] border-t border-b border-[rgba(140,115,83,0.25)]">
          {WEDDING_FUNCTIONS.map((fn, index) => (
            <motion.div
              key={fn.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="flex items-center justify-between gap-4 py-4"
            >
              <div className="min-w-0">
                <div className="flex items-baseline gap-2">
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-ink">
                    {fn.name}
                  </h3>
                  <span className="font-sans text-xs text-ink-muted">
                    {fn.hindiName}
                  </span>
                </div>
                <p className="mt-0.5 font-serif text-xs sm:text-sm text-ink-muted leading-snug">
                  {fn.dressCode}
                </p>
              </div>

              <div
                className="flex shrink-0 items-center gap-2"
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
