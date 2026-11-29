import React from "react";

export function PracticalLifeDoodle({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 110" fill="none" className={className} aria-hidden="true">
      {/* Brass pouring pitcher with fine ink crosshatching */}
      <path d="M28 32H58L64 74H24L28 32Z" fill="#F2B728" fillOpacity="0.45" stroke="#141A18" strokeWidth="2" strokeLinejoin="round" />
      <path d="M29 42H57M27 52H59M26 62H61" stroke="#141A18" strokeWidth="1.2" opacity="0.4" />
      <path d="M48 34L44 74M53 34L49 74" stroke="#141A18" strokeWidth="1.2" opacity="0.35" />
      <path d="M28 32C21 28 17 31 22 38" stroke="#141A18" strokeWidth="2" strokeLinecap="round" />
      <path d="M59 39C70 39 72 58 61 60" stroke="#141A18" strokeWidth="2" strokeLinecap="round" />
      {/* Ceramic bowl with crosshatch shadow */}
      <path d="M54 78H96C94 90 86 95 75 95C64 95 56 90 54 78Z" fill="#F2EFE6" stroke="#141A18" strokeWidth="2" strokeLinejoin="round" />
      <path d="M62 84L68 92M70 84L76 93M78 84L84 92" stroke="#141A18" strokeWidth="1.2" opacity="0.4" />
      {/* Wooden spoon */}
      <path d="M76 50L88 78" stroke="#141A18" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="74" cy="46" rx="5.5" ry="7.5" transform="rotate(-22 74 46)" fill="#D96B4F" fillOpacity="0.7" stroke="#141A18" strokeWidth="2" />
    </svg>
  );
}

export function SensorialDoodle({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 110" fill="none" className={className} aria-hidden="true">
      {/* Pink Tower Cubes in 2.5D perspective with hatching */}
      <rect x="14" y="74" width="32" height="20" rx="1.5" fill="#D96B4F" fillOpacity="0.55" stroke="#141A18" strokeWidth="2" />
      <polygon points="46,74 53,69 53,89 46,94" fill="#D96B4F" fillOpacity="0.3" stroke="#141A18" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M18 80H42M18 86H42" stroke="#141A18" strokeWidth="1.2" opacity="0.35" />

      <rect x="19" y="57" width="22" height="17" rx="1.5" fill="#F2EFE6" stroke="#141A18" strokeWidth="2" />
      <rect x="23" y="42" width="14" height="15" rx="1.5" fill="#F2B728" fillOpacity="0.6" stroke="#141A18" strokeWidth="2" />
      <rect x="27" y="30" width="8" height="12" rx="1.5" fill="#D96B4F" fillOpacity="0.65" stroke="#141A18" strokeWidth="2" />

      {/* Wooden Cylinder Block */}
      <rect x="60" y="76" width="38" height="18" rx="2" fill="#F2EFE6" stroke="#141A18" strokeWidth="2" />
      <path d="M64 82H94M64 88H94" stroke="#141A18" strokeWidth="1.2" opacity="0.35" />
      <rect x="66" y="65" width="5.5" height="11" fill="#F2B728" fillOpacity="0.7" stroke="#141A18" strokeWidth="1.8" />
      <rect x="76" y="61" width="5.5" height="15" fill="#F2B728" fillOpacity="0.7" stroke="#141A18" strokeWidth="1.8" />
      <rect x="86" y="57" width="5.5" height="19" fill="#F2B728" fillOpacity="0.7" stroke="#141A18" strokeWidth="1.8" />

      {/* Geometric Cone */}
      <polygon points="79,22 68,48 90,48" fill="#F2B728" fillOpacity="0.45" stroke="#141A18" strokeWidth="2" strokeLinejoin="round" />
      <path d="M74 36L84 44M71 42L79 47" stroke="#141A18" strokeWidth="1.2" opacity="0.4" />
    </svg>
  );
}

export function LanguageDoodle({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 110" fill="none" className={className} aria-hidden="true">
      {/* Open Hardcover Storybook */}
      <path d="M14 48C27 42 43 44 55 52C67 44 83 42 96 48V89C83 83 67 85 55 91C43 85 27 83 14 89V48Z" fill="#FBF9F3" stroke="#141A18" strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 89L10 92H100L96 89" stroke="#141A18" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="55" y1="52" x2="55" y2="91" stroke="#141A18" strokeWidth="2" />
      <path d="M22 58H44M22 65H42M22 72H44M66 58H88M66 65H84M66 72H86" stroke="#141A18" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      {/* Sketched Letters */}
      <text x="24" y="34" fill="#D96B4F" fontSize="16" fontWeight="700" fontFamily="serif">A</text>
      <text x="45" y="25" fill="#F2B728" fontSize="15" fontWeight="700" fontFamily="serif">b</text>
      <text x="64" y="33" fill="#141A18" fontSize="15" fontWeight="700" fontFamily="serif">c</text>
      {/* Wooden Pencil & Ink Nib */}
      <path d="M80 14L95 29L89 35L74 20L80 14Z" fill="#F2B728" fillOpacity="0.65" stroke="#141A18" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="74,20 71,32 82,29" fill="#F2EFE6" stroke="#141A18" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function MathematicsDoodle({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 110" fill="none" className={className} aria-hidden="true">
      {/* Golden Bead Frame / Wooden Abacus */}
      <rect x="18" y="20" width="74" height="58" rx="3" fill="#FBF9F3" stroke="#141A18" strokeWidth="2" />
      <path d="M22 24L88 24" stroke="#141A18" strokeWidth="1.2" opacity="0.35" />
      <line x1="18" y1="35" x2="92" y2="35" stroke="#141A18" strokeWidth="1.8" />
      <line x1="18" y1="50" x2="92" y2="50" stroke="#141A18" strokeWidth="1.8" />
      <line x1="18" y1="65" x2="92" y2="65" stroke="#141A18" strokeWidth="1.8" />
      <circle cx="32" cy="35" r="5" fill="#F2B728" stroke="#141A18" strokeWidth="1.8" />
      <circle cx="44" cy="35" r="5" fill="#F2B728" stroke="#141A18" strokeWidth="1.8" />
      <circle cx="64" cy="50" r="5" fill="#D96B4F" fillOpacity="0.8" stroke="#141A18" strokeWidth="1.8" />
      <circle cx="76" cy="50" r="5" fill="#D96B4F" fillOpacity="0.8" stroke="#141A18" strokeWidth="1.8" />
      <circle cx="38" cy="65" r="5" fill="#F2B728" stroke="#141A18" strokeWidth="1.8" />
      <circle cx="50" cy="65" r="5" fill="#F2B728" stroke="#141A18" strokeWidth="1.8" />
      {/* Graduated Number Rod with crosshatching */}
      <rect x="20" y="86" width="70" height="10" rx="1.5" fill="#D96B4F" fillOpacity="0.55" stroke="#141A18" strokeWidth="2" />
      <rect x="37" y="86" width="18" height="10" fill="#F2EFE6" stroke="#141A18" strokeWidth="1.8" />
      <rect x="73" y="86" width="17" height="10" fill="#F2EFE6" stroke="#141A18" strokeWidth="1.8" />
      <path d="M24 89L29 94M59 89L64 94" stroke="#141A18" strokeWidth="1.2" opacity="0.45" />
    </svg>
  );
}

export function CultureNatureDoodle({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 110" fill="none" className={className} aria-hidden="true">
      {/* Tilted Desk Globe */}
      <circle cx="44" cy="46" r="22" fill="#F2EFE6" stroke="#141A18" strokeWidth="2" />
      <path d="M34 38C40 36 46 40 42 48C38 54 30 50 34 38Z" fill="#F2B728" fillOpacity="0.55" stroke="#141A18" strokeWidth="1.4" />
      <path d="M50 34C56 34 60 42 54 48C48 52 46 40 50 34Z" fill="#D96B4F" fillOpacity="0.5" stroke="#141A18" strokeWidth="1.4" />
      <path d="M26 56C34 64 52 64 60 56" stroke="#141A18" strokeWidth="1.2" opacity="0.35" />
      <path d="M44 68V85M32 85H56" stroke="#141A18" strokeWidth="2" strokeLinecap="round" />
      {/* Potted Botanical Fern */}
      <polygon points="72,72 90,72 87,90 75,90" fill="#D96B4F" fillOpacity="0.55" stroke="#141A18" strokeWidth="2" strokeLinejoin="round" />
      <path d="M81 72V50M81 62C75 56 71 58 75 65M81 58C87 52 92 54 87 61" stroke="#141A18" strokeWidth="1.8" strokeLinecap="round" />
      {/* Magnifying Glass */}
      <circle cx="80" cy="28" r="10" fill="#FBF9F3" stroke="#141A18" strokeWidth="2" />
      <line x1="87" y1="35" x2="96" y2="44" stroke="#141A18" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function SubjectDoodle({
  id,
  className = "w-24 h-24",
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case "practical-life":
      return <PracticalLifeDoodle className={className} />;
    case "sensorial":
      return <SensorialDoodle className={className} />;
    case "language":
      return <LanguageDoodle className={className} />;
    case "mathematics":
      return <MathematicsDoodle className={className} />;
    default:
      return <CultureNatureDoodle className={className} />;
  }
}
