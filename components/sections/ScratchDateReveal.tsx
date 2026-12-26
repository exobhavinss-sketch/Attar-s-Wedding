"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CalendarPlus } from "lucide-react";
import { FloralDivider } from "@/components/ornaments/FloralDivider";
import { IslamicStarPattern } from "@/components/ornaments/IslamicStarPattern";
import { downloadTimelineCalendarEvent } from "@/lib/calendar";
import { TIMELINE_EVENTS } from "@/lib/wedding-data";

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
    grad.addColorStop(0, "#E4CFA0");
    grad.addColorStop(0.38, "#C7A66B");
    grad.addColorStop(0.72, "#DEC58D");
    grad.addColorStop(1, "#9E8052");

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(255, 250, 240, 0.22)";
    ctx.lineWidth = 1;
    for (let y = 8; y < height; y += 10) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    const cx = width / 2;
    const cy = height / 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = "rgba(73, 59, 46, 0.35)";
    ctx.lineWidth = 1.4;
    ctx.strokeRect(-11, -11, 22, 22);
    ctx.rotate(Math.PI / 4);
    ctx.strokeRect(-11, -11, 22, 22);
    ctx.fillStyle = "rgba(245, 239, 228, 0.85)";
    ctx.beginPath();
    ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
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
      <div className="relative h-32 w-24 sm:h-36 sm:w-28 overflow-hidden rounded-xl border border-[rgba(140,115,83,0.45)] bg-cream shadow-[0_8px_22px_rgba(73,59,46,0.12)]">
        {/* Subtle inner Islamic geometric border */}
        <div
          className="pointer-events-none absolute inset-1.5 rounded-lg border border-[rgba(185,154,104,0.35)]"
          aria-hidden="true"
        />
        <div className="flex h-full w-full items-center justify-center px-2 text-center select-none">
          <span
            className={`font-serif font-semibold text-ink ${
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

      <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-ink-muted font-medium">
        {label}
      </span>
    </div>
  );
}

export function ScratchDateReveal() {
  const nikahEvent = TIMELINE_EVENTS.find((e) => e.id === "aqd-nikah")!;

  return (
    <section
      id="the-date"
      className="relative bg-soft-ivory/65 px-4 py-16 sm:py-24 text-center border-y border-[rgba(140,115,83,0.18)]"
      aria-label="The Date"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mx-auto max-w-lg"
      >
        <h2 className="font-script text-4xl sm:text-5xl text-gold-gradient">
          The Date
        </h2>
        <FloralDivider />

        <p className="mt-4 mb-7 inline-flex items-center gap-2.5 font-serif italic text-sm sm:text-base text-ink-muted">
          <IslamicStarPattern size={14} />
          Scratch to reveal the date
          <IslamicStarPattern size={14} />
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 justify-items-center max-w-[440px] mx-auto">
          <ScratchCard value="Friday" label="Day" />
          <ScratchCard value="25" label="Date" />
          <ScratchCard value="December" label="Month" />
          <ScratchCard value="2026" label="Year" />
        </div>

        <div className="mt-8 space-y-2">
          <p className="font-serif text-base sm:text-lg text-ink font-medium">
            Friday, 25 December 2026
          </p>
          <button
            type="button"
            onClick={() => downloadTimelineCalendarEvent(nikahEvent)}
            className="inline-flex items-center gap-1.5 font-serif text-sm text-bronze underline decoration-gold/60 underline-offset-4 hover:text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded px-2 py-1"
          >
            <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
            Add to calendar
          </button>
        </div>
      </motion.div>
    </section>
  );
}
