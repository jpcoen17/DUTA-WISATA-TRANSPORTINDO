import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  theme?: "light" | "dark";
  showWordmark?: boolean;
}

/**
 * Logo PT. Duta Wisata Transportindo (DWT) — badge bulat berisi globe biru,
 * siluet bus, huruf "DWT" merah tebal, dan teks melengkung nama perusahaan,
 * terinspirasi langsung dari identitas visual resmi perusahaan.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={cn("h-10 w-10", className)}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Logo PT. Duta Wisata Transportindo"
    >
      <defs>
        <linearGradient id="dwtGlobe" x1="15%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#4d7eac" />
          <stop offset="50%" stopColor="#1c3f85" />
          <stop offset="100%" stopColor="#0a1838" />
        </linearGradient>
        <linearGradient id="dwtRed" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ef5350" />
          <stop offset="100%" stopColor="#c4151c" />
        </linearGradient>
        <path id="dwtCurve" d="M13 102 A 87 87 0 0 0 187 102" fill="none" />
      </defs>

      {/* outer rings */}
      <circle cx="100" cy="100" r="99" fill="#ffffff" />
      <circle cx="100" cy="100" r="98" fill="none" stroke="#dc1f26" strokeWidth="3" />
      <circle cx="100" cy="100" r="90" fill="none" stroke="#dc1f26" strokeWidth="1.5" />

      {/* globe */}
      <circle cx="97" cy="74" r="48" fill="url(#dwtGlobe)" />
      <g stroke="#aac3e8" strokeWidth="1" fill="none" opacity="0.5">
        <ellipse cx="97" cy="74" rx="48" ry="16" />
        <ellipse cx="97" cy="74" rx="48" ry="31" />
        <ellipse cx="97" cy="74" rx="16" ry="48" />
        <ellipse cx="97" cy="74" rx="31" ry="48" />
      </g>
      <clipPath id="dwtGlobeClip">
        <circle cx="97" cy="74" r="48" />
      </clipPath>
      <g clipPath="url(#dwtGlobeClip)" fill="#e7eef9" opacity="0.8">
        <path d="M66 52c5-3 11-2 14 1 4-3 9 0 8 4-3 3-9 4-13 2-5 3-12-1-9-7z" />
        <path d="M92 84c8-4 19-2 23 4-2 5-13 8-20 5-6 4-13-3-3-9z" />
      </g>

      {/* bus silhouette */}
      <g transform="translate(104,62) rotate(-5)">
        <rect x="0" y="10" width="56" height="25" rx="4" fill="#f4f6f9" stroke="#16316a" strokeWidth="2.2" />
        <rect x="4" y="14" width="15" height="10" rx="1.5" fill="#16316a" opacity="0.85" />
        <rect x="22" y="14" width="13" height="10" rx="1.5" fill="#bcd0f0" opacity="0.9" />
        <rect x="38" y="14" width="13" height="10" rx="1.5" fill="#bcd0f0" opacity="0.9" />
        <circle cx="12" cy="36" r="4.8" fill="#16316a" />
        <circle cx="44" cy="36" r="4.8" fill="#16316a" />
      </g>

      {/* ribbon swoosh */}
      <path d="M16 116c26 18 142 18 168-2-10 24-50 36-84 36s-68-12-84-34z" fill="#ffffff" />
      <path d="M22 113c26 15 130 15 156-3" stroke="#dc1f26" strokeWidth="3" fill="none" opacity="0.9" />
      <path d="M30 122c22 11 118 11 140-3" stroke="#16316a" strokeWidth="2" fill="none" opacity="0.6" />

      {/* DWT wordmark */}
      <text
        x="100"
        y="151"
        textAnchor="middle"
        fontFamily="Arial Black, Arial, sans-serif"
        fontSize="48"
        fontWeight="900"
        fill="url(#dwtRed)"
        stroke="#ffffff"
        strokeWidth="4.5"
        paintOrder="stroke"
      >
        DWT
      </text>

      {/* curved company name */}
      <text fontFamily="Arial, sans-serif" fontSize="9.8" fontWeight="800" fill="#16316a" letterSpacing="0.6">
        <textPath href="#dwtCurve" startOffset="50%" textAnchor="middle">
          PT. DUTA WISATA TRANSPORTINDO
        </textPath>
      </text>
    </svg>
  );
}

export function Logo({ className, theme = "light", showWordmark = true }: LogoProps) {
  const textColor = theme === "light" ? "text-navy-900" : "text-cream";
  const subTextColor = theme === "light" ? "text-navy-600" : "text-navy-200";

  if (!showWordmark) {
    return <LogoMark className={className} />;
  }

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className="h-11 w-11 shrink-0" />
      <div className="flex flex-col leading-none">
        <span className={cn("font-display text-lg font-extrabold tracking-tight", textColor)}>
          DUTA<span className="text-gold-500">.</span>WISATA
        </span>
        <span
          className={cn(
            "font-display text-[0.55rem] font-semibold uppercase tracking-[0.15em]",
            subTextColor
          )}
        >
          PT. Duta Wisata Transportindo
        </span>
      </div>
    </div>
  );
}
