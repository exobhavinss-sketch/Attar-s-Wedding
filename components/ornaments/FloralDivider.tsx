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
          <linearGradient id="arabesqueGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9B8054" stopOpacity="0.1" />
            <stop offset="28%" stopColor="#D6B66E" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#E5CC8E" stopOpacity="1" />
            <stop offset="72%" stopColor="#D6B66E" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#9B8054" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Left arabesque tendril */}
        <path
          d="M12 16 C38 16, 52 9, 72 16 C88 21, 102 13, 118 16"
          stroke="url(#arabesqueGold)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M44 13 C50 8, 59 8, 63 13 C57 15, 50 15, 44 13 Z"
          fill="#D6B66E"
          fillOpacity="0.5"
        />
        <path
          d="M78 18 C84 23, 93 23, 97 18 C91 16, 84 16, 78 18 Z"
          fill="#D6B66E"
          fillOpacity="0.6"
        />
        <path
          d="M103 14 C107 10, 113 10, 116 14 C111 16, 107 16, 103 14 Z"
          fill="#E5CC8E"
          fillOpacity="0.7"
        />
        <path d="M26 16 L29 13.5 L32 16 L29 18.5 Z" fill="#D6B66E" fillOpacity="0.6" />

        {/* Center 8-pointed Islamic Khatam geometric star */}
        <g transform="translate(140, 16)">
          <circle
            r="11.5"
            stroke="#D6B66E"
            strokeWidth="0.85"
            strokeOpacity="0.8"
            fill="#071B17"
          />
          {/* Square 1 */}
          <rect
            x="-6.2"
            y="-6.2"
            width="12.4"
            height="12.4"
            stroke="#E5CC8E"
            strokeWidth="0.8"
            fill="#103B32"
            fillOpacity="0.75"
          />
          {/* Square 2 rotated 45 deg */}
          <rect
            x="-6.2"
            y="-6.2"
            width="12.4"
            height="12.4"
            transform="rotate(45)"
            stroke="#E5CC8E"
            strokeWidth="0.8"
            fill="#103B32"
            fillOpacity="0.75"
          />
          <circle r="2.2" fill="#E5CC8E" fillOpacity="0.95" />
        </g>

        {/* Right arabesque tendril (mirrored) */}
        <path
          d="M268 16 C242 16, 228 9, 208 16 C192 21, 178 13, 162 16"
          stroke="url(#arabesqueGold)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M236 13 C230 8, 221 8, 217 13 C223 15, 230 15, 236 13 Z"
          fill="#D6B66E"
          fillOpacity="0.5"
        />
        <path
          d="M202 18 C196 23, 187 23, 183 18 C189 16, 196 16, 202 18 Z"
          fill="#D6B66E"
          fillOpacity="0.6"
        />
        <path
          d="M177 14 C173 10, 167 10, 164 14 C169 16, 173 16, 177 14 Z"
          fill="#E5CC8E"
          fillOpacity="0.7"
        />
        <path d="M254 16 L251 13.5 L248 16 L251 18.5 Z" fill="#D6B66E" fillOpacity="0.6" />
      </svg>
    </div>
  );
}
