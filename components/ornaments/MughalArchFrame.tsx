import React from "react";

interface MughalArchFrameProps {
  children: React.ReactNode;
  className?: string;
}

export function MughalArchFrame({ children, className = "" }: MughalArchFrameProps) {
  return (
    <div className={`relative mx-auto w-full max-w-[390px] ${className}`}>
      {/* Outer & inner Mughal pointed arch SVG border */}
      <svg
        viewBox="0 0 380 560"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="archFrameGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E5C67A" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#C9A45C" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#9E7E3E" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* Outer Mughal arch */}
        <path
          d="M 190 8
             C 210 34, 240 44, 266 56
             C 300 72, 338 96, 368 134
             L 368 548
             L 12 548
             L 12 134
             C 42 96, 80 72, 114 56
             C 140 44, 170 34, 190 8 Z"
          stroke="url(#archFrameGold)"
          strokeWidth="1.2"
        />

        {/* Inner Mughal arch */}
        <path
          d="M 190 22
             C 208 46, 236 56, 260 67
             C 292 82, 327 104, 354 140
             L 354 534
             L 26 534
             L 26 140
             C 53 104, 88 82, 120 67
             C 144 56, 172 46, 190 22 Z"
          stroke="#C9A45C"
          strokeOpacity="0.28"
          strokeWidth="0.9"
        />

        {/* Top finial diamond */}
        <path d="M190 2 L194 8 L190 14 L186 8 Z" fill="#E5C67A" fillOpacity="0.8" />
      </svg>

      {/* Content inside the arch */}
      <div className="relative z-10 px-8 pt-28 pb-16 text-center">{children}</div>
    </div>
  );
}

