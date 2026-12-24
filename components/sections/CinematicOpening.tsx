"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FloralDivider } from "@/components/ornaments/FloralDivider";
import { WEDDING_COUPLE } from "@/lib/wedding-data";

interface CinematicOpeningProps {
  onLampLit?: () => void;
}

export function CinematicOpening({ onLampLit }: CinematicOpeningProps) {
  const [isLit, setIsLit] = useState(false);

  const handleLightLamp = () => {
    if (!isLit) {
      setIsLit(true);
      onLampLit?.();
    }
  };

  const handleScrollDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    const target = document.getElementById("the-date") ?? document.getElementById("invitation");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-midnight"
      aria-label="Wedding Invitation Opening"
    >
      {/* Centered mobile-first cinematic arch stage */}
      <div
        role="button"
        tabIndex={isLit ? -1 : 0}
        onClick={handleLightLamp}
        onKeyDown={(e) => {
          if (!isLit && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            handleLightLamp();
          }
        }}
        aria-label={isLit ? "Wedding lamp lit" : "Tap to light the lamp"}
        className={`relative h-[100dvh] w-full max-w-[480px] overflow-hidden select-none ${
          isLit ? "cursor-default" : "cursor-pointer"
        }`}
      >
        {/* Base carved Mughal arch alcove + marble ledge + brass diya */}
        <Image
          src="/images/mughal-arch-alcove.jpg"
          alt="Carved dark Mughal arch with brass diya on a marble ledge"
          fill
          priority
          sizes="(max-width: 480px) 100vw, 480px"
          className={`object-cover object-center transition-all duration-[1600ms] ease-out ${
            isLit ? "brightness-110 contrast-105" : "brightness-75 contrast-105"
          }`}
        />

        {/* Warm candlelight illumination overlay on the carved arch when lit */}
        <motion.div
          initial={false}
          animate={{ opacity: isLit ? 1 : 0 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          {/* Soft warm illumination on the carved arch */}
          <div
            className="absolute inset-0 mix-blend-color-dodge"
            style={{
              background:
                "radial-gradient(ellipse 90% 62% at 44% 48%, rgba(255, 168, 65, 0.28) 0%, rgba(212, 136, 40, 0.14) 45%, transparent 76%)",
            }}
          />
          {/* Subtle localized glow directly behind the flame */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle 130px at 37.5% 74%, rgba(255, 165, 60, 0.26) 0%, rgba(255, 120, 30, 0.09) 48%, transparent 78%)",
            }}
          />
          {/* Subtle warm amber reflection on the brass diya body */}
          <div
            className="absolute inset-0 mix-blend-soft-light"
            style={{
              background:
                "radial-gradient(ellipse 75px 38px at 49% 79%, rgba(255, 195, 95, 0.55) 0%, transparent 75%)",
            }}
          />
          {/* Deep arch interior vignette so gold typography stays crisp */}
          <div
            className="absolute inset-x-[18%] top-[24%] bottom-[28%] rounded-t-full"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(13, 12, 15, 0.72) 0%, rgba(13, 12, 15, 0.35) 75%, transparent 100%)",
            }}
          />
          {/* Realistic warm light spreading onto the nearby marble surface */}
          <div
            className="absolute inset-x-[14%] bottom-[11%] h-[13%]"
            style={{
              background:
                "radial-gradient(ellipse 46% 52% at 36% 42%, rgba(255, 172, 68, 0.34) 0%, rgba(212, 130, 35, 0.12) 55%, transparent 85%)",
            }}
          />
        </motion.div>

        {/* Top Header: "You're invited" before lighting */}
        <AnimatePresence>
          {!isLit && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="pointer-events-none absolute inset-x-0 top-[7%] z-20 text-center px-6"
            >
              <p className="font-script text-4xl sm:text-5xl text-gold-gradient">
                You&apos;re invited
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Center Arch Reveal: Couple names after lighting */}
        <AnimatePresence>
          {isLit && (
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.3, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-x-0 top-[31%] z-20 flex flex-col items-center px-10 text-center"
            >
              <p className="font-serif text-sm sm:text-base tracking-wide text-ivory/90 mb-2">
                Welcome to the wedding of
              </p>
              <h1 className="font-script text-5xl sm:text-[54px] leading-[1.08] text-gold-gradient">
                {WEDDING_COUPLE.groom}
                <span className="block text-3xl sm:text-4xl my-0.5">&amp;</span>
                {WEDDING_COUPLE.bride}
              </h1>
              <FloralDivider className="mt-4 max-w-[200px]" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Realistic Traditional Indian Oil-Lamp SVG Flame anchored to the diya wick */}
        <AnimatePresence>
          {isLit && (
            <motion.div
              initial={{ opacity: 0, scale: 0.25 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="pointer-events-none absolute left-[36.2%] bottom-[21.4%] z-20 -translate-x-1/2 origin-bottom"
              aria-hidden="true"
            >
              {/* Subtle transparent amber halo */}
              <motion.div
                animate={{
                  scale: [1, 1.07, 0.97, 1.04, 0.99, 1],
                  opacity: [0.68, 0.82, 0.64, 0.78, 0.7, 0.68],
                }}
                transition={{
                  duration: 3.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -inset-x-9 -inset-y-8 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 50% 58%, rgba(255, 178, 72, 0.44) 0%, rgba(255, 122, 24, 0.16) 44%, transparent 72%)",
                }}
              />

              {/* Multi-layered SVG teardrop oil-lamp flame */}
              <motion.svg
                viewBox="0 0 60 100"
                className="relative h-12 w-7 sm:h-14 sm:w-8 origin-bottom overflow-visible"
                animate={{
                  scaleY: [1, 1.05, 0.96, 1.03, 0.98, 1.02, 1],
                  scaleX: [1, 0.97, 1.03, 0.98, 1.01, 0.99, 1],
                  rotate: [-0.8, 1.4, -0.4, 0.9, -1.1, 0.5, -0.8],
                  skewX: [0, 1.2, -0.8, 0.6, -1.0, 0],
                }}
                transition={{
                  duration: 2.9,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <defs>
                  <filter id="flameSoftGlow" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="3.5" />
                  </filter>
                  <linearGradient id="flameOuterGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#FFB74D" stopOpacity="0.95" />
                    <stop offset="55%" stopColor="#FF7A18" stopOpacity="0.92" />
                    <stop offset="88%" stopColor="#C94A0C" stopOpacity="0.78" />
                    <stop offset="100%" stopColor="#5B3A82" stopOpacity="0.25" />
                  </linearGradient>
                  <linearGradient id="flameMidGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#FFE57F" />
                    <stop offset="50%" stopColor="#FFC107" />
                    <stop offset="100%" stopColor="#E65100" stopOpacity="0.85" />
                  </linearGradient>
                  <linearGradient id="flameCoreGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="60%" stopColor="#FFF8D6" />
                    <stop offset="100%" stopColor="#FFD54F" stopOpacity="0.9" />
                  </linearGradient>
                </defs>

                {/* Soft orange outer glow */}
                <path
                  d="M30 8 C35 28, 47 47, 45 69 C44 84, 37 94, 30 97 C23 94, 16 84, 15 69 C13 47, 25 28, 30 8 Z"
                  fill="#FF8C24"
                  fillOpacity="0.52"
                  filter="url(#flameSoftGlow)"
                />

                {/* Golden-orange teardrop body (slightly curved, narrow base at wick) */}
                <path
                  d="M30 10 C32.5 28, 43.5 47, 42 68 C40.8 83, 35 93, 30 96.5 C25 93, 19.2 83, 18 68 C16.5 47, 27.5 28, 30 10 Z"
                  fill="url(#flameOuterGrad)"
                />

                {/* Golden yellow middle layer */}
                <path
                  d="M30 22 C32 37, 39.5 52, 38.5 69 C37.6 81, 33.8 90, 30 94 C26.2 90, 22.4 81, 21.5 69 C20.5 52, 28 37, 30 22 Z"
                  fill="url(#flameMidGrad)"
                />

                {/* Bright warm yellow-white core */}
                <path
                  d="M30 36 C31.5 48, 35.5 59, 34.8 72 C34.2 81, 32 88, 30 91 C28 88, 25.8 81, 25.2 72 C24.5 59, 28.5 48, 30 36 Z"
                  fill="url(#flameCoreGrad)"
                />
              </motion.svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Prompt: "Tap to light the lamp" -> "Scroll down" */}
        <div className="absolute inset-x-0 bottom-[6.5%] z-30 flex justify-center px-6">
          <AnimatePresence mode="wait">
            {!isLit ? (
              <motion.p
                key="tap-prompt"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.55, 1, 0.55] }}
                exit={{ opacity: 0, y: 8 }}
                transition={{
                  opacity: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
                }}
                className="font-serif italic text-base sm:text-lg tracking-wide text-gold-light drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]"
              >
                Tap to light the lamp
              </motion.p>
            ) : (
              <motion.button
                key="scroll-prompt"
                type="button"
                onClick={handleScrollDown}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 1.1, ease: "easeOut" }}
                className="group flex flex-col items-center gap-1 text-ivory/85 hover:text-gold-light transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded-full px-4 py-1"
              >
                <span className="font-serif italic text-sm sm:text-base tracking-wide">
                  Scroll down
                </span>
                <motion.span
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ChevronDown className="h-4 w-4 text-gold-light" />
                </motion.span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Subtle side vignette on wider viewports */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            boxShadow: "inset 0 0 60px rgba(13, 12, 15, 0.85)",
          }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}

