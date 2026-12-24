import React, { useId } from "react";
import { WEDDING_COUPLE } from "@/lib/wedding-data";

interface MonogramSealProps {
  size?: number;
  className?: string;
}

export function MonogramSeal({ size = 104, className = "" }: MonogramSealProps) {
  const pathId = useId();
  const ringLabel = WEDDING_COUPLE.sealRingText.replace(/\s*•\s*$/, "");

  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
      aria-label={`${WEDDING_COUPLE.groom} & ${WEDDING_COUPLE.bride} Monogram`}
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Two-semicircle clockwise path starting & ending at 6 o'clock so 50% is 12 o'clock */}
          <path
            id={pathId}
            d="M 60, 102.5 A 42.5,42.5 0 1,1 60,17.5 A 42.5,42.5 0 1,1 60,102.5"
          />
          <linearGradient id={`${pathId}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E3A8" />
            <stop offset="50%" stopColor="#C9A45C" />
            <stop offset="100%" stopColor="#9E7E3E" />
          </linearGradient>
        </defs>

        {/* Outer ring */}
        <circle
          cx="60"
          cy="60"
          r="56"
          fill="#071B17"
          fillOpacity="0.92"
          stroke={`url(#${pathId}-gold)`}
          strokeWidth="1.25"
        />
        <circle
          cx="60"
          cy="60"
          r="53.5"
          fill="none"
          stroke="#D6B66E"
          strokeOpacity="0.24"
          strokeWidth="0.6"
        />

        {/* Inner 8-pointed Islamic Khatam geometric star framing the MK monogram */}
        <g opacity="0.34">
          <rect
            x="38"
            y="38"
            width="44"
            height="44"
            fill="#103B32"
            fillOpacity="0.45"
            stroke="#D6B66E"
            strokeWidth="0.7"
          />
          <rect
            x="38"
            y="38"
            width="44"
            height="44"
            transform="rotate(45 60 60)"
            fill="#103B32"
            fillOpacity="0.45"
            stroke="#D6B66E"
            strokeWidth="0.7"
          />
        </g>

        {/* Inner hairline ring */}
        <circle
          cx="60"
          cy="60"
          r="33"
          fill="#103B32"
          fillOpacity="0.35"
          stroke="#D6B66E"
          strokeOpacity="0.55"
          strokeWidth="0.8"
        />

        {/* Circular perimeter text spanning ~310 degrees (86% of circumference) */}
        <text
          fill="#E5CC8E"
          fillOpacity="0.94"
          fontSize="7.2"
          fontWeight="500"
          fontFamily="var(--font-sans), sans-serif"
          letterSpacing="2.5"
        >
          <textPath
            href={`#${pathId}`}
            startOffset="50%"
            textAnchor="middle"
          >
            {ringLabel}
          </textPath>
        </text>

        {/* Symmetrical 8-pointed mini star separator at 6 o'clock */}
        <g transform="translate(60, 100.5)">
          <rect x="-1.6" y="-1.6" width="3.2" height="3.2" fill="#E5CC8E" fillOpacity="0.85" />
          <rect
            x="-1.6"
            y="-1.6"
            width="3.2"
            height="3.2"
            transform="rotate(45)"
            fill="#E5CC8E"
            fillOpacity="0.85"
          />
        </g>

        {/* Centered MK monogram */}
        <text
          x="60"
          y="60"
          dominantBaseline="central"
          textAnchor="middle"
          fill={`url(#${pathId}-gold)`}
          fontSize="26"
          fontFamily="var(--font-serif), Georgia, serif"
          fontWeight="600"
          letterSpacing="1.2"
        >
          {WEDDING_COUPLE.monogram}
        </text>
      </svg>
    </div>
  );
}
