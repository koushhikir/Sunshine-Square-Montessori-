import React from "react";

export function PencilSvg({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <g transform="rotate(-35 32 32)">
        <rect x="24" y="10" width="16" height="36" rx="2" fill="#F2B728" stroke="#141A18" strokeWidth="2" />
        <line x1="29" y1="10" x2="29" y2="46" stroke="#141A18" strokeWidth="1.2" opacity="0.35" />
        <line x1="35" y1="10" x2="35" y2="46" stroke="#141A18" strokeWidth="1.2" opacity="0.35" />
        <rect x="24" y="6" width="16" height="6" rx="1" fill="#F2EFE6" stroke="#141A18" strokeWidth="2" />
        <path d="M24 6C24 3.5 26 2 28.5 2H35.5C38 2 40 3.5 40 6H24Z" fill="#D96B4F" stroke="#141A18" strokeWidth="2" />
        <polygon points="24,46 40,46 32,59" fill="#FBF9F3" stroke="#141A18" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="29.5,54.5 34.5,54.5 32,59" fill="#141A18" />
      </g>
    </svg>
  );
}

export function EraserSvg({ className = "w-14 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 44" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="8" width="40" height="28" rx="4" fill="#D96B4F" stroke="#141A18" strokeWidth="2" />
      <rect x="40" y="8" width="26" height="28" rx="4" fill="#F2EFE6" stroke="#141A18" strokeWidth="2" />
      <line x1="40" y1="8" x2="40" y2="36" stroke="#141A18" strokeWidth="2" />
      <path d="M12 16H30" stroke="#FBF9F3" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}

export function PaperPlaneSvg({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M56 10L8 29L25 36L56 10Z" fill="#FBF9F3" stroke="#141A18" strokeWidth="2" strokeLinejoin="round" />
      <path d="M56 10L36 52L25 36L56 10Z" fill="#F2EFE6" stroke="#141A18" strokeWidth="2" strokeLinejoin="round" />
      <path d="M25 36L24 50L32 42" fill="#F2B728" stroke="#141A18" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function SunDoodle({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="13" fill="#F2B728" stroke="#141A18" strokeWidth="2" />
      <path
        d="M32 6V13M32 51V58M6 32H13M51 32H58M13.6 13.6L18.5 18.5M45.5 45.5L50.4 50.4M50.4 13.6L45.5 18.5M18.5 45.5L13.6 50.4"
        stroke="#141A18"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PencilUnderline({
  color = "#F2B728",
  className = "w-44 h-3.5",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 220 14" fill="none" className={className} aria-hidden="true">
      <path d="M2 9C60 3 145 2 218 8" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <path d="M18 12C78 7 152 6 202 11" stroke="#141A18" strokeWidth="1.2" strokeLinecap="round" opacity="0.35" />
    </svg>
  );
}
