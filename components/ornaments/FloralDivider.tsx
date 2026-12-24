import React from "react";

interface FloralDividerProps {
  className?: string;
}

export function FloralDivider({ className = "" }: FloralDividerProps) {
  return (
    <div
      className={`flex items-center justify-center w-full max-w-[260px] mx-auto my-3 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 280 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-7 text-gold"
      >
        <defs>
          <linearGradient id="dividerGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9E7E3E" stopOpacity="0.1" />
            <stop offset="28%" stopColor="#C9A45C" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#E5C67A" stopOpacity="1" />
            <stop offset="72%" stopColor="#C9A45C" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#9E7E3E" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Left vine scroll */}
        <path
          d="M14 16 C42 16, 56 10, 74 16 C88 20, 102 14, 118 16"
          stroke="url(#dividerGold)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M46 13 C52 8, 60 8, 64 13 C58 15, 51 15, 46 13 Z"
          fill="#C9A45C"
          fillOpacity="0.55"
        />
        <path
          d="M78 18 C84 23, 92 23, 96 18 C90 16, 83 16, 78 18 Z"
          fill="#C9A45C"
          fillOpacity="0.65"
        />
        <path
          d="M102 14 C106 9, 113 10, 116 14 C111 16, 106 16, 102 14 Z"
          fill="#E5C67A"
          fillOpacity="0.7"
        />
        <circle cx="34" cy="16" r="1.5" fill="#C9A45C" fillOpacity="0.6" />

        {/* Center lotus rosette */}
        <g transform="translate(140, 16)">
          <circle
            r="11"
            stroke="#C9A45C"
            strokeWidth="0.9"
            strokeOpacity="0.85"
            fill="#151318"
          />
          <circle
            r="8.5"
            stroke="#E5C67A"
            strokeWidth="0.6"
            strokeOpacity="0.55"
            strokeDasharray="1.5 1.5"
          />
          {/* 8 petals */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <path
              key={angle}
              d="M0 -7.5 C2 -4.5, 2 -2, 0 0 C-2 -2, -2 -4.5, 0 -7.5 Z"
              fill="#E5C67A"
              fillOpacity="0.85"
              transform={`rotate(${angle})`}
            />
          ))}
          <circle r="2" fill="#0D0C0F" stroke="#E5C67A" strokeWidth="0.8" />
        </g>

        {/* Right vine scroll (mirrored) */}
        <path
          d="M266 16 C238 16, 224 10, 206 16 C192 20, 178 14, 162 16"
          stroke="url(#dividerGold)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M234 13 C228 8, 220 8, 216 13 C222 15, 229 15, 234 13 Z"
          fill="#C9A45C"
          fillOpacity="0.55"
        />
        <path
          d="M202 18 C196 23, 188 23, 184 18 C190 16, 197 16, 202 18 Z"
          fill="#C9A45C"
          fillOpacity="0.65"
        />
        <path
          d="M178 14 C174 9, 167 10, 164 14 C169 16, 174 16, 178 14 Z"
          fill="#E5C67A"
          fillOpacity="0.7"
        />
        <circle cx="246" cy="16" r="1.5" fill="#C9A45C" fillOpacity="0.6" />
      </svg>
    </div>
  );
}

