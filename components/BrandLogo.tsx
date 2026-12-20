import React from "react";

interface BrandLogoProps {
  variant?: "ss" | "rv";
  size?: number;
  className?: string;
}

export default function BrandLogo({ variant = "ss", size = 40, className = "" }: BrandLogoProps) {
  const gradId = variant === "rv" ? "brandShieldRv" : "brandShieldSs";
  const goldId = variant === "rv" ? "brandGoldRv" : "brandGoldSs";

  return (
    <svg
      width={size}
      height={size}
      style={{ width: `${size}px`, height: `${size}px`, minWidth: `${size}px`, maxWidth: `${size}px`, flexShrink: 0 }}
      className={`shrink-0 drop-shadow-md ${className}`}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="10" y1="6" x2="90" y2="94" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="50%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id={goldId} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      {/* Outer Crest Shield */}
      <path
        d="M50 5 L88 18 V49 C88 73 71 89 50 96 C29 89 12 73 12 49 V18 L50 5 Z"
        fill={`url(#${gradId})`}
        stroke={`url(#${goldId})`}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />

      {/* Inner Subtle Ring */}
      <path
        d="M50 12 L81 23 V49 C81 69 67 82 50 88 C33 82 19 69 19 49 V23 L50 12 Z"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.5"
      />

      {/* Top Selection Star */}
      <path
        d="M50 17 L52.6 22.8 L58.8 23.5 L54.1 27.6 L55.4 33.7 L50 30.5 L44.6 33.7 L45.9 27.6 L41.2 23.5 L47.4 22.8 Z"
        fill={`url(#${goldId})`}
      />

      {/* Monogram */}
      <text
        x="50"
        y="63"
        textAnchor="middle"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="30"
        fontWeight="900"
        letterSpacing="-1"
        fill="#ffffff"
      >
        {variant === "rv" ? "RV" : "SS"}
      </text>

      {/* Bottom Accent Bar */}
      <rect x="30" y="70" width="40" height="4.5" rx="2.25" fill={`url(#${goldId})`} />
    </svg>
  );
}
