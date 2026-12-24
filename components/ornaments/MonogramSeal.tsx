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
          <path
            id={pathId}
            d="M 60, 102.5 A 42.5,42.5 0 1,1 60,17.5 A 42.5,42.5 0 1,1 60,102.5"
          />
          <linearGradient id={`${pathId}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B99A68" />
            <stop offset="50%" stopColor="#8C7353" />
            <stop offset="100%" stopColor="#493B2E" />
          </linearGradient>
        </defs>

        {/* Outer warm ivory / light cream medallion */}
        <circle
          cx="60"
          cy="60"
          r="56"
          fill="#F5EFE4"
          stroke="#B99A68"
          strokeWidth="1.35"
        />
        <circle
          cx="60"
          cy="60"
          r="53.5"
          fill="none"
          stroke="#8C7353"
          strokeOpacity="0.32"
          strokeWidth="0.65"
        />

        {/* Inner 8-pointed Islamic Khatam geometric star */}
        <g opacity="0.45">
          <rect
            x="38"
            y="38"
            width="44"
            height="44"
            fill="#E4D3BB"
            fillOpacity="0.55"
            stroke="#B99A68"
            strokeWidth="0.75"
          />
          <rect
            x="38"
            y="38"
            width="44"
            height="44"
            transform="rotate(45 60 60)"
            fill="#E4D3BB"
            fillOpacity="0.45"
            stroke="#8C7353"
            strokeWidth="0.75"
          />
        </g>

        {/* Inner hairline ring */}
        <circle
          cx="60"
          cy="60"
          r="33"
          fill="#F1E7D7"
          fillOpacity="0.88"
          stroke="#8C7353"
          strokeOpacity="0.55"
          strokeWidth="0.85"
        />

        {/* Circular perimeter text */}
        <text
          fill="#493B2E"
          fillOpacity="0.92"
          fontSize="7.2"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
          letterSpacing="2.5"
        >
          <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
            {ringLabel}
          </textPath>
        </text>

        {/* Symmetrical 8-pointed mini star separator at 6 o'clock */}
        <g transform="translate(60, 100.5)">
          <rect x="-1.6" y="-1.6" width="3.2" height="3.2" fill="#8C7353" />
          <rect
            x="-1.6"
            y="-1.6"
            width="3.2"
            height="3.2"
            transform="rotate(45)"
            fill="#8C7353"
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

