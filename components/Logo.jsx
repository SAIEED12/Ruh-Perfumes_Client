// Brand lockup: gold monogram + RUH wordmark.
export default function Logo({ inverse = false, compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 no-underline">
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="20"
          cy="20"
          r="18.5"
          fill="none"
          stroke={inverse ? "#C8912F" : "#8A5F14"}
          strokeWidth="0.8"
        />
        <path
          d="M20 8 32 20 20 32 8 20Z"
          fill="none"
          stroke={inverse ? "#C8912F" : "#8A5F14"}
          strokeWidth="0.9"
          transform="rotate(45 20 20)"
        />
        <text
          x="20"
          y="26"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize="17"
          fill={inverse ? "#C8912F" : "#1A1714"}
        >
          R
        </text>
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-serif text-[21px] font-semibold tracking-[0.18em] ${
              inverse ? "text-white" : "text-ink"
            }`}
          >
            RUH
          </span>
          <span className="mt-1 text-[7px] font-medium tracking-[0.3em] text-gold-deep">
            SCENTS &amp; ATTARS
          </span>
        </span>
      )}
    </span>
  );
}
