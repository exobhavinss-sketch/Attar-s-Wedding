import React from "react";

interface MughalArchFrameProps {
  children: React.ReactNode;
  className?: string;
}

export function MughalArchFrame({ children, className = "" }: MughalArchFrameProps) {
  return (
    <div className={`relative mx-auto w-full max-w-[390px] ${className}`}>
      <svg
        viewBox="0 0 380 560"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_14px_34px_rgba(73,59,46,0.12)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="mughalArchGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B99A68" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#8C7353" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#B99A68" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="mughalArchFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F5EFE4" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#F1E7D7" stopOpacity="0.98" />
          </linearGradient>
        </defs>

        {/* Warm Ivory / Light Cream pointed Mughal arch card */}
        <path
          d="M 190 12
             C 210 38, 240 48, 266 60
             C 300 76, 338 100, 366 136
             L 366 546
             L 14 546
             L 14 136
             C 42 100, 80 76, 114 60
             C 140 48, 170 38, 190 12 Z"
          fill="url(#mughalArchFill)"
        />

        {/* Outer antique gold pointed arch border */}
        <path
          d="M 190 12
             C 210 38, 240 48, 266 60
             C 300 76, 338 100, 366 136
             L 366 546
             L 14 546
             L 14 136
             C 42 100, 80 76, 114 60
             C 140 48, 170 38, 190 12 Z"
          stroke="url(#mughalArchGold)"
          strokeWidth="1.4"
        />

        {/* Inner interlacing muted bronze arch border */}
        <path
          d="M 190 25
             C 208 49, 236 59, 260 70
             C 292 85, 327 107, 353 142
             L 353 533
             L 27 533
             L 27 142
             C 53 107, 88 85, 120 70
             C 144 59, 172 49, 190 25 Z"
          stroke="#8C7353"
          strokeOpacity="0.4"
          strokeWidth="0.95"
        />

        {/* Top 8-pointed Khatam finial */}
        <g transform="translate(190, 12)">
          <rect
            x="-4.5"
            y="-4.5"
            width="9"
            height="9"
            fill="#F5EFE4"
            stroke="#B99A68"
            strokeWidth="1"
          />
          <rect
            x="-4.5"
            y="-4.5"
            width="9"
            height="9"
            transform="rotate(45)"
            fill="#F5EFE4"
            stroke="#8C7353"
            strokeWidth="1"
          />
          <circle r="1.6" fill="#8C7353" />
        </g>

        {/* Bottom corner geometric rosettes */}
        <circle cx="27" cy="533" r="2.2" fill="#B99A68" fillOpacity="0.75" />
        <circle cx="353" cy="533" r="2.2" fill="#B99A68" fillOpacity="0.75" />
      </svg>

      <div className="relative z-10 px-8 pt-28 pb-16 text-center">{children}</div>
    </div>
  );
}
