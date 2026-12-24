"use client";

import React from "react";
import { motion } from "framer-motion";
import { FloralDivider } from "@/components/ornaments/FloralDivider";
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
            <MonogramSeal size={108} className="mb-6" />

            <p className="max-w-[270px] font-serif text-base sm:text-lg leading-relaxed text-ink mb-7">
              Together with our families,
              <br />
              we invite you to celebrate our wedding.
            </p>

            <h2 className="font-script text-5xl sm:text-[56px] leading-[1.08] text-gold-gradient">
              {WEDDING_COUPLE.groom}
            </h2>

            <span className="my-2 font-serif italic text-xl text-bronze">
              &amp;
            </span>

            <h2 className="font-script text-5xl sm:text-[56px] leading-[1.08] text-gold-gradient mb-6">
              {WEDDING_COUPLE.bride}
            </h2>

            <FloralDivider className="mb-6 max-w-[200px]" />

            <div className="space-y-1.5">
              <p className="font-serif text-base sm:text-lg tracking-wide text-ink font-medium">
                {WEDDING_COUPLE.mainDateLabel}
              </p>
              <p className="font-sans text-xs sm:text-sm tracking-[0.22em] uppercase text-bronze font-medium">
                7:00 PM
              </p>
            </div>
          </div>
        </MughalArchFrame>
      </motion.div>
    </section>
  );
}
