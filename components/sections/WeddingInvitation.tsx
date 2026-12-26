"use client";

import React from "react";
import { motion } from "framer-motion";
import { FloralDivider } from "@/components/ornaments/FloralDivider";
import { IslamicStarPattern } from "@/components/ornaments/IslamicStarPattern";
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
            <MonogramSeal size={98} className="mb-5" />

            <p className="max-w-[270px] font-serif text-sm sm:text-base leading-relaxed text-ink mb-6">
              With the blessings of the Almighty
              <br />
              and the love of our families
            </p>

            {/* Groom */}
            <h2 className="font-script text-5xl sm:text-[56px] leading-[1.08] text-gold-gradient">
              {WEDDING_COUPLE.groom}
            </h2>
            <p className="mt-1 font-serif text-sm sm:text-[15px] text-ink-muted">
              <span className="italic">Son of</span>{" "}
              <span className="font-medium text-ink">
                {WEDDING_COUPLE.groomFather}
              </span>
            </p>

            {/* Islamic Khatam star separator */}
            <div
              className="my-4 flex items-center justify-center gap-3"
              aria-hidden="true"
            >
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/70" />
              <IslamicStarPattern size={16} />
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/70" />
            </div>

            {/* Bride */}
            <h2 className="font-script text-5xl sm:text-[56px] leading-[1.08] text-gold-gradient">
              {WEDDING_COUPLE.bride}
            </h2>
            <p className="mt-1 font-serif text-sm sm:text-[15px] text-ink-muted mb-5">
              <span className="italic">Daughter of</span>{" "}
              <span className="font-medium text-ink">
                {WEDDING_COUPLE.brideFather}
              </span>
            </p>

            <FloralDivider className="mb-4 max-w-[200px]" />

            <p className="max-w-[265px] font-serif text-sm sm:text-base leading-relaxed text-ink mb-5">
              Together with their families, invite you
              <br />
              to celebrate their wedding.
            </p>

            <div className="space-y-1">
              <p className="font-serif text-base sm:text-lg tracking-wide text-ink font-medium">
                {WEDDING_COUPLE.mainDateLabel}
              </p>
              <p className="font-sans text-xs sm:text-sm tracking-[0.16em] uppercase text-bronze font-medium">
                {WEDDING_COUPLE.mainTimeLabel}
              </p>
            </div>
          </div>
        </MughalArchFrame>
      </motion.div>
    </section>
  );
}
