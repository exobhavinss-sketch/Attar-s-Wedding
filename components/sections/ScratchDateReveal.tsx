"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CalendarPlus, Sparkles } from "lucide-react";
import { FloralDivider } from "@/components/ornaments/FloralDivider";
import { downloadCalendarEvent } from "@/lib/calendar";
import { WEDDING_FUNCTIONS } from "@/lib/wedding-data";

interface ScratchCardProps {
  value: string;
  label: string;
}

function ScratchCard({ value, label }: ScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#E8CE85");
    grad.addColorStop(0.35, "#D1AE5E");
    grad.addColorStop(0.7, "#F0DA98");
    grad.addColorStop(1, "#A9843E");

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 1;
    for (let y = 8; y < height; y += 10) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    const cx = width / 2;
    const cy = height / 2;
    ctx.fillStyle = "rgba(255, 250, 232, 0.85)";
    ctx.beginPath();
    ctx.moveTo(cx, cy - 11);
    ctx.quadraticCurveTo(cx + 2, cy - 2, cx + 11, cy);
    ctx.quadraticCurveTo(cx + 2, cy + 2, cx, cy + 11);
    ctx.quadraticCurveTo(cx - 2, cy + 2, cx - 11, cy);
    ctx.quadraticCurveTo(cx - 2, cy - 2, cx, cy - 11);
    ctx.fill();
  }, []);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    const step = 16;
    for (let i = 3; i < imageData.length; i += step) {
      if (imageData[i] < 128) cleared++;
    }
    const totalSamples = imageData.length / step;
    if (cleared / totalSamples > 0.32) {
      setRevealed(true);
    }
  };

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="relative h-32 w-24 sm:h-36 sm:w-28 overflow-hidden rounded-xl border border-gold/40 bg-obsidian-elevated shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
        <div className="flex h-full w-full items-center justify-center px-2 text-center select-none">
          <span
            className={`font-serif font-medium text-ivory ${
              value.length > 4 ? "text-xl sm:text-2xl" : "text-3xl sm:text-4xl"
            }`}
          >
            {value}
          </span>
        </div>

        <canvas
          ref={canvasRef}
          width={180}
          height={240}
          onPointerDown={(e) => {
            isDrawingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!isDrawingRef.current) return;
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            isDrawingRef.current = false;
          }}
          onPointerCancel={() => {
            isDrawingRef.current = false;
          }}
          onClick={() => {
            if (!revealed) setRevealed(true);
          }}
          aria-label={`Scratch or tap to reveal ${label}: ${value}`}
          className={`absolute inset-0 h-full w-full touch-none cursor-grab active:cursor-grabbing transition-opacity duration-500 ${
            revealed ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        />
      </div>

      <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-stone">
        {label}
      </span>
    </div>
  );
}

export function ScratchDateReveal() {
  const weddingEvent = WEDDING_FUNCTIONS.find((f) => f.id === "wedding")!;

  return (
    <section
      id="the-date"
      className="relative px-4 py-16 sm:py-24 text-center"
      aria-label="The Date"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mx-auto max-w-md"
      >
        <h2 className="font-script text-4xl sm:text-5xl text-gold-gradient">
          The Date
        </h2>
        <FloralDivider />

        <p className="mt-4 mb-7 inline-flex items-center gap-2 font-serif italic text-sm sm:text-base text-stone">
          <Sparkles className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
          Scratch to reveal the date
          <Sparkles className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
        </p>

        <div className="flex items-center justify-center gap-3.5 sm:gap-5">
          <ScratchCard value="25" label="Day" />
          <ScratchCard value="January" label="Month" />
          <ScratchCard value="2027" label="Year" />
        </div>

        <div className="mt-8 space-y-2">
          <p className="font-serif text-base sm:text-lg text-ivory/90">
            Monday, at 7:00 pm
          </p>
          <button
            type="button"
            onClick={() => downloadCalendarEvent(weddingEvent)}
            className="inline-flex items-center gap-1.5 font-serif text-sm text-gold-light underline decoration-gold/50 underline-offset-4 hover:text-ivory transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded px-2 py-1"
          >
            <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
            Add to calendar
          </button>
        </div>
      </motion.div>
    </section>
  );
}
