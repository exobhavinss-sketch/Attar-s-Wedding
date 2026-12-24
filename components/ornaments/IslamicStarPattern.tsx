import React from "react";

interface IslamicStarPatternProps {
  size?: number;
  className?: string;
}

export function IslamicStarPattern({
  size = 24,
  className = "",
}: IslamicStarPatternProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        stroke="#B99A68"
        strokeOpacity="0.8"
        strokeWidth="1"
      />
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        transform="rotate(45 16 16)"
        stroke="#8C7353"
        strokeOpacity="0.75"
        strokeWidth="1"
      />
      <circle cx="16" cy="16" r="2.5" fill="#8C7353" fillOpacity="0.9" />
    </svg>
  );
}
