import React from 'react';

interface BrandMarkProps {
  className?: string;
}

/**
 * Brand badge matching src/app/icon.svg (Cobalt rounded square + bold white A + crimson 4-point star).
 */
export function BrandMark({ className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={`shrink-0 ${className}`.trim()}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill="#004AAD" />
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="11"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="2"
      />
      <text
        x="30"
        y="46"
        textAnchor="middle"
        fontFamily="var(--font-poppins), Poppins, Arial, sans-serif"
        fontSize="40"
        fontWeight="900"
        fill="#FFFFFF"
      >
        A
      </text>
      <path
        d="M50 8 L52.2 14.8 L59 17 L52.2 19.2 L50 26 L47.8 19.2 L41 17 L47.8 14.8 Z"
        fill="#B82124"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
