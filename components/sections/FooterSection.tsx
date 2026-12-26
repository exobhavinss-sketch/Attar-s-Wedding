"use client";

import React from "react";
import { motion } from "framer-motion";
import { FloralDivider } from "@/components/ornaments/FloralDivider";
import { MonogramSeal } from "@/components/ornaments/MonogramSeal";
import { WEDDING_COUPLE } from "@/lib/wedding-data";

export function FooterSection() {
  return (
    <footer
      className="relative px-4 pt-14 pb-20 text-center"
      aria-label="Wedding Footer"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="mx-auto flex max-w-[440px] flex-col items-center"
      >
        <FloralDivider className="mb-8" />
        <MonogramSeal size={108} className="mb-6" />
        <p className="font-script text-4xl sm:text-5xl text-gold-gradient">
          {WEDDING_COUPLE.groom} &amp; {WEDDING_COUPLE.bride}
        </p>
        <p className="mt-3 font-sans text-[11px] uppercase tracking-[0.24em] text-ink-muted font-medium">
          24 – 26 December 2026
        </p>
        <p className="mt-3 font-serif italic text-sm text-ink-muted">
          We look forward to celebrating with your presence and prayers.
        </p>
      </motion.div>
    </footer>
  );
}
