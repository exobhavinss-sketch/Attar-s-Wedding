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
  { left: "28%", bottom: "28%", delay: 0.1, duration: 4.8, size: 3.5 },
  { left: "66%", bottom: "26%", delay: 0.8, duration: 5.4, size: 3 },
  { left: "42%", bottom: "34%", delay: 1.4, duration: 4.4, size: 3.5 },
  { left: "58%", bottom: "36%", delay: 0.4, duration: 5.8, size: 2.5 },
  { left: "34%", bottom: "42%", delay: 1.9, duration: 5.1, size: 3 },
  { left: "62%", bottom: "44%", delay: 1.1, duration: 4.6, size: 3.5 },
  { left: "48%", bottom: "24%", delay: 0.6, duration: 5.2, size: 2.5 },
  { left: "53%", bottom: "31%", delay: 2.1, duration: 4.9, size: 3 },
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
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-beige"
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
        className={`relative h-[100dvh] w-full max-w-[480px] overflow-hidden select-none shadow-[0_0_60px_rgba(73,59,46,0.14)] ${
          isLit ? "cursor-default" : "cursor-pointer"
        }`}
      >
        <Image
          src="/images/mughal-fanous-beige.jpg"
          alt="Warm sandstone Mughal Islamic arch with a hanging brass fanous lantern over a cream marble platform"
          fill
          priority
          sizes="(max-width: 480px) 100vw, 480px"
          className={`object-cover object-center transition-all duration-[1800ms] ease-out ${
            isLit ? "brightness-[1.03] saturate-[1.06]" : "brightness-[0.94] saturate-[0.92]"
          }`}
        />

        <motion.div
          initial={false}
          animate={{ opacity: isLit ? 1 : 0 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 92% 72% at 50% 66%, rgba(255, 226, 155, 0.28) 0%, rgba(214, 182, 110, 0.14) 46%, transparent 80%)",
            }}
          />

          <div
            className="absolute inset-x-[10%] bottom-[4%] h-[18%]"
            style={{
              background:
                "radial-gradient(ellipse 52% 55% at 50% 35%, rgba(255, 232, 175, 0.34) 0%, rgba(214, 182, 110, 0.12) 55%, transparent 85%)",
            }}
          />
        </motion.div>

        <AnimatePresence>
          {isLit && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="pointer-events-none absolute left-1/2 bottom-[25.5%] z-10 -translate-x-1/2"
              aria-hidden="true"
            >
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scale: [1, 1.06, 0.98, 1.04, 1],
                        opacity: [0.75, 0.92, 0.72, 0.88, 0.75],
                      }
                }
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="h-36 w-36 -translate-y-1/2 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255, 232, 165, 0.65) 0%, rgba(214, 182, 110, 0.28) 40%, transparent 76%)",
                }}
              />

              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        opacity: [0.85, 1, 0.82, 0.95, 0.85],
                      }
                }
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1/2 top-0 h-11 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[2px]"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(255, 252, 235, 0.95) 0%, rgba(240, 200, 110, 0.72) 55%, transparent 100%)",
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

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
                    opacity: [0, 0.75, 0.4, 0],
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
                    boxShadow: "0 0 8px rgba(214, 182, 110, 0.85)",
                  }}
                />
              ))}
            </div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {!isLit && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="pointer-events-none absolute inset-x-0 top-[6.5%] z-20 flex justify-center px-6"
            >
              <p className="rounded-full bg-soft-ivory/80 px-5 py-1 font-script text-4xl sm:text-5xl text-gold-gradient backdrop-blur-[2px]">
                You&apos;re Invited
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isLit && (
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.3, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-x-0 top-[26%] z-20 flex flex-col items-center px-10 text-center"
            >
              <div
                className="px-7 py-5"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(245, 239, 228, 0.88) 0%, rgba(245, 239, 228, 0.58) 65%, transparent 100%)",
                }}
              >
                <p className="font-serif text-sm sm:text-base tracking-wide text-ink mb-2 font-medium">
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

        <div className="absolute inset-x-0 bottom-[5.5%] z-30 flex justify-center px-6">
          <AnimatePresence>
            {!isLit ? (
              <motion.button
                key="tap-prompt"
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleIlluminate();
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="cursor-pointer rounded-full bg-soft-ivory/85 px-5 py-1.5 font-serif italic text-base sm:text-lg tracking-wide text-ink border border-[rgba(140,115,83,0.3)] shadow-sm backdrop-blur-[2px] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
              >
                <span className={prefersReducedMotion ? "opacity-95" : "animate-pulse"}>
                  Tap to illuminate
                </span>
              </motion.button>
            ) : (
              <motion.button
                key="scroll-prompt"
                type="button"
                onClick={handleScrollDown}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 1.1, ease: "easeOut" }}
                className="group flex flex-col items-center gap-1 rounded-full bg-soft-ivory/85 px-5 py-1.5 text-ink hover:text-bronze border border-[rgba(140,115,83,0.3)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
              >
                <span className="font-serif italic text-sm sm:text-base tracking-wide">
                  Scroll down
                </span>
                <motion.span
                  animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ChevronDown className="h-4 w-4 text-bronze" />
                </motion.span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            boxShadow: "inset 0 0 48px rgba(73, 59, 46, 0.18)",
          }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
