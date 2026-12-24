"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FloralDivider } from "@/components/ornaments/FloralDivider";
import { WEDDING_COUPLE } from "@/lib/wedding-data";

interface CinematicOpeningProps {
  onLanternLit?: () => void;
}

const FLOATING_PARTICLES = [
  { left: "28%", bottom: "26%", delay: 0.1, duration: 4.8, size: 3 },
  { left: "66%", bottom: "24%", delay: 0.8, duration: 5.4, size: 2.5 },
  { left: "42%", bottom: "32%", delay: 1.4, duration: 4.4, size: 3 },
  { left: "58%", bottom: "34%", delay: 0.4, duration: 5.8, size: 2 },
  { left: "34%", bottom: "40%", delay: 1.9, duration: 5.1, size: 2.5 },
  { left: "62%", bottom: "42%", delay: 1.1, duration: 4.6, size: 3 },
  { left: "48%", bottom: "22%", delay: 0.6, duration: 5.2, size: 2 },
  { left: "53%", bottom: "29%", delay: 2.1, duration: 4.9, size: 2.5 },
];

export function CinematicOpening({ onLanternLit }: CinematicOpeningProps) {
  const [isLit, setIsLit] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleIlluminate = () => {
    if (!isLit) {
      setIsLit(true);
      onLanternLit?.();
    }
  };

  const handleScrollDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    const target =
      document.getElementById("the-date") ?? document.getElementById("invitation");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-midnight"
      aria-label="Wedding Invitation Opening"
    >
      <div
        role="button"
        tabIndex={isLit ? -1 : 0}
        onClick={handleIlluminate}
        onKeyDown={(e) => {
          if (!isLit && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            handleIlluminate();
          }
        }}
        aria-label={isLit ? "Lantern illuminated" : "Tap to illuminate"}
        className={`relative h-[100dvh] w-full max-w-[480px] overflow-hidden select-none ${
          isLit ? "cursor-default" : "cursor-pointer"
        }`}
      >
        {/* Base dark-emerald carved Mughal Islamic arch + hanging brass fanous */}
        <Image
          src="/images/mughal-fanous-alcove.jpg"
          alt="Carved dark-emerald Mughal Islamic arch with a hanging brass fanous lantern over a marble platform"
          fill
          priority
          sizes="(max-width: 480px) 100vw, 480px"
          className={`object-cover object-center transition-all duration-[1800ms] ease-out ${
            isLit ? "brightness-110 contrast-105" : "brightness-[0.72] contrast-105"
          }`}
        />

        {/* Gradual warm golden illumination spreading from the fanous across the arch */}
        <motion.div
          initial={false}
          animate={{ opacity: isLit ? 1 : 0 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          {/* Warm golden-amber wash across the carved geometric stone & spandrels */}
          <div
            className="absolute inset-0 mix-blend-color-dodge"
            style={{
              background:
                "radial-gradient(ellipse 92% 72% at 50% 62%, rgba(255, 194, 92, 0.34) 0%, rgba(214, 152, 58, 0.18) 46%, transparent 80%)",
            }}
          />

          {/* Soft golden reflection spreading onto the marble platform */}
          <div
            className="absolute inset-x-[10%] bottom-[4%] h-[18%]"
            style={{
              background:
                "radial-gradient(ellipse 52% 55% at 50% 35%, rgba(255, 188, 86, 0.36) 0%, rgba(214, 152, 58, 0.12) 55%, transparent 85%)",
            }}
          />
        </motion.div>

        {/* Illuminated inner glow inside the hanging brass fanous glass panels */}
        <AnimatePresence>
          {isLit && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="pointer-events-none absolute left-1/2 bottom-[25.5%] z-10 -translate-x-1/2"
              aria-hidden="true"
            >
              {/* Outer warm lantern aura */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scale: [1, 1.07, 0.98, 1.04, 1],
                        opacity: [0.75, 0.92, 0.72, 0.88, 0.75],
                      }
                }
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="h-32 w-32 -translate-y-1/2 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255, 224, 145, 0.72) 0%, rgba(255, 168, 64, 0.34) 38%, rgba(214, 140, 40, 0.1) 62%, transparent 78%)",
                }}
              />

              {/* Bright warm core centered inside the fanous glass */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        opacity: [0.85, 1, 0.82, 0.95, 0.85],
                      }
                }
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1/2 top-0 h-14 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[2px]"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(255, 250, 224, 0.95) 0%, rgba(255, 200, 96, 0.72) 55%, transparent 100%)",
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle floating golden light particles when illuminated */}
        <AnimatePresence>
          {isLit && !prefersReducedMotion && (
            <div
              className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
              aria-hidden="true"
            >
              {FLOATING_PARTICLES.map((p, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 0 }}
                  animate={{
                    opacity: [0, 0.65, 0.35, 0],
                    y: [-6, -54, -108],
                  }}
                  transition={{
                    duration: p.duration,
                    delay: p.delay,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="absolute rounded-full bg-gold-light"
                  style={{
                    left: p.left,
                    bottom: p.bottom,
                    width: p.size,
                    height: p.size,
                    boxShadow: "0 0 8px rgba(229, 204, 142, 0.8)",
                  }}
                />
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Top Header: "You're Invited" before illumination */}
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
                You&apos;re Invited
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Center Arch Reveal: Couple names after illuminating lantern */}
        <AnimatePresence>
          {isLit && (
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.3, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-x-0 top-[27%] z-20 flex flex-col items-center px-10 text-center"
            >
              <div
                className="rounded-3xl px-6 py-4"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(7, 27, 23, 0.86) 0%, rgba(7, 27, 23, 0.52) 65%, transparent 100%)",
                }}
              >
                <p className="font-serif text-sm sm:text-base tracking-wide text-ivory/95 mb-2">
                  Welcome to the wedding of
                </p>
                <h1 className="font-script text-5xl sm:text-[54px] leading-[1.08] text-gold-gradient">
                  {WEDDING_COUPLE.groom}
                  <span className="block text-3xl sm:text-4xl my-0.5">&amp;</span>
                  {WEDDING_COUPLE.bride}
                </h1>
                <FloralDivider className="mt-4 max-w-[200px]" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Prompt: "Tap to illuminate" -> "Scroll down" */}
        <div className="absolute inset-x-0 bottom-[5.5%] z-30 flex justify-center px-6">
          <AnimatePresence mode="wait">
            {!isLit ? (
              <motion.p
                key="tap-prompt"
                initial={{ opacity: 0 }}
                animate={prefersReducedMotion ? { opacity: 0.9 } : { opacity: [0.55, 1, 0.55] }}
                exit={{ opacity: 0, y: 8 }}
                transition={{
                  opacity: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
                }}
                className="font-serif italic text-base sm:text-lg tracking-wide text-gold-light"
              >
                Tap to illuminate
              </motion.p>
            ) : (
              <motion.button
                key="scroll-prompt"
                type="button"
                onClick={handleScrollDown}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 1.1, ease: "easeOut" }}
                className="group flex flex-col items-center gap-1 text-ivory/90 hover:text-gold-light transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded-full px-4 py-1"
              >
                <span className="font-serif italic text-sm sm:text-base tracking-wide">
                  Scroll down
                </span>
                <motion.span
                  animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ChevronDown className="h-4 w-4 text-gold-light" />
                </motion.span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Subtle emerald vignette framing */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            boxShadow: "inset 0 0 64px rgba(7, 27, 23, 0.85)",
          }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}

