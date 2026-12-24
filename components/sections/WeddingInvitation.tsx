"use client";

import React from "react";
import { motion } from "framer-motion";
import { MughalArchFrame } from "@/components/ornaments/MughalArchFrame";
import { MonogramSeal } from "@/components/ornaments/MonogramSeal";
import { WEDDING_COUPLE } from "@/lib/wedding-data";

export function WeddingInvitation() {
  return (
    <section
      id="invitation"
      className="relative px-4 py-16 sm:py-24"
      aria-label="Wedding Invitation"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <MughalArchFrame>
          <div className="flex flex-col items-center">
            <MonogramSeal size={100} className="mb-8" />

            <p className="max-w-[260px] font-serif text-base sm:text-lg leading-relaxed text-ivory/90 mb-8">
              Together with our families,
              <br />
              we invite you to our wedding
            </p>

            <h2 className="font-script text-5xl sm:text-[56px] leading-[1.08] text-gold-gradient">
              {WEDDING_COUPLE.bride}
            </h2>

            <span className="my-2 font-serif italic text-base sm:text-lg text-stone">
              with
            </span>

            <h2 className="font-script text-5xl sm:text-[56px] leading-[1.08] text-gold-gradient mb-9">
              {WEDDING_COUPLE.groom}
            </h2>

            <div className="space-y-1">
              <p className="font-serif text-base sm:text-lg tracking-wide text-ivory/90">
                {WEDDING_COUPLE.mainDateLabel}
              </p>
              <p className="font-serif text-sm tracking-widest uppercase text-gold-light/80">
                {WEDDING_COUPLE.mainTimeLabel}
              </p>
            </div>
          </div>
        </MughalArchFrame>
      </motion.div>
    </section>
  );
}
