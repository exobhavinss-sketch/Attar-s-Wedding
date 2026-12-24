import React, { useId } from "react";
import { WEDDING_COUPLE } from "@/lib/wedding-data";

interface MonogramSealProps {
  size?: number;
  className?: string;
}

export function MonogramSeal({ size = 104, className = "" }: MonogramSealProps) {
  const pathId = useId();

  return (
    <div
      className={`inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-label={`${WEDDING_COUPLE.bride} & ${WEDDING_COUPLE.groom} Monogram`}
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <path
            id={pathId}
            d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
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
          fill="#121015"
          fillOpacity="0.85"
          stroke={`url(#${pathId}-gold)`}
          strokeWidth="1.2"
        />
        {/* Inner hairline ring */}
        <circle
          cx="60"
          cy="60"
          r="33"
          fill="none"
          stroke="#C9A45C"
          strokeOpacity="0.45"
          strokeWidth="0.75"
        />

        {/* Circular perimeter text */}
        <text
          fill="#E5C67A"
          fillOpacity="0.85"
          fontSize="6.4"
          fontFamily="var(--font-sans), sans-serif"
          letterSpacing="2.2"
        >
          <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
            {WEDDING_COUPLE.sealRingText}
          </textPath>
        </text>

        {/* Centered KM monogram */}
        <text
          x="60"
          y="68"
          textAnchor="middle"
          fill={`url(#${pathId}-gold)`}
          fontSize="26"
          fontFamily="var(--font-serif), Georgia, serif"
          fontWeight="500"
          letterSpacing="1"
        >
          {WEDDING_COUPLE.monogram}
        </text>
      </svg>
    </div>
  );
}

