import { useId } from "react";

// Neutral photographic stand-ins. Each variant is a self-contained SVG so the
// storefront has imagery without external image dependencies; real product
// photos can replace them later without touching layout code.
const TONES = {
  bottle: { a: "#E8DCCB", b: "#CBB394", accent: "#3A2A1F" },
  gift: { a: "#2C241E", b: "#140F0B", accent: "#C8A46B" },
  landscape: { a: "#9A7A57", b: "#3A2B1D", accent: "#E8C99B" },
  petal: { a: "#F5EDE1", b: "#D9C3A5", accent: "#8A5F14" },
  dark: { a: "#2A211A", b: "#100C09", accent: "#C8912F" },
};

export default function PlaceholderMedia({
  variant = "bottle",
  className = "",
  label = "",
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const t = TONES[variant] ?? TONES.bottle;
  const grad = `${uid}-grad`;

  return (
    <svg
      className={className}
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      role={label ? "img" : "presentation"}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={t.a} />
          <stop offset="100%" stopColor={t.b} />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#${grad})`} />

      {variant === "gift" ? (
        <g opacity="0.9">
          <rect x="90" y="230" width="220" height="150" rx="8" fill={t.accent} opacity="0.5" />
          <rect x="78" y="206" width="244" height="42" rx="6" fill={t.accent} opacity="0.7" />
          <path d="M200 206c-18-40-52-46-52-18 0 14 20 18 52 18Zm0 0c18-40 52-46 52-18 0 14-20 18-52 18Z" fill={t.accent} />
        </g>
      ) : variant === "landscape" ? (
        <g opacity="0.85">
          <circle cx="300" cy="130" r="52" fill={t.accent} opacity="0.7" />
          <path d="M0 420 120 260l70 80 80-130 130 210Z" fill={t.b} opacity="0.8" />
          <path d="M0 500V400l110-90 90 110 90-70 110 100v50Z" fill={t.b} />
        </g>
      ) : variant === "petal" ? (
        <g fill={t.accent} opacity="0.28">
          <ellipse cx="200" cy="250" rx="44" ry="120" />
          <ellipse cx="200" cy="250" rx="44" ry="120" transform="rotate(60 200 250)" />
          <ellipse cx="200" cy="250" rx="44" ry="120" transform="rotate(120 200 250)" />
          <circle cx="200" cy="250" r="20" fill={t.accent} opacity="0.6" />
        </g>
      ) : (
        <g>
          <rect x="168" y="120" width="64" height="34" rx="4" fill={t.accent} opacity="0.85" />
          <rect x="128" y="150" width="144" height="236" rx="18" fill={t.accent} opacity="0.55" />
          <rect x="146" y="168" width="18" height="196" rx="9" fill="#FFFFFF" opacity="0.2" />
          <rect x="166" y="240" width="68" height="70" rx="3" fill={t.b} opacity="0.35" />
          <path d="M184 275h32" stroke={t.accent} strokeWidth="2" opacity="0.9" />
          <circle cx="200" cy="258" r="5" fill="none" stroke={t.accent} strokeWidth="2" opacity="0.9" />
          <ellipse cx="200" cy="404" rx="110" ry="16" fill={t.b} opacity="0.35" />
        </g>
      )}
    </svg>
  );
}
