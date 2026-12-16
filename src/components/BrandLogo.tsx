interface BrandLogoProps {
  compact?: boolean
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_0_12px_rgba(34,211,238,0.35)]"
      >
        <defs>
          <linearGradient id="qyntriva-emblem-grad" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#67E8F9" />
            <stop offset="50%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="16"
          fill="#090B10"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.5"
        />
        <path
          d="M32 13C21.5066 13 13 21.5066 13 32C13 42.4934 21.5066 51 32 51C37.136 51 41.7955 48.961 45.2132 45.649"
          stroke="url(#qyntriva-emblem-grad)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M49.5 32C49.5 23.625 43.62 16.625 35.75 14.875"
          stroke="#38BDF8"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
        <path
          d="M36 36L50 50"
          stroke="url(#qyntriva-emblem-grad)"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <circle cx="32" cy="32" r="4.5" fill="#22D3EE" />
      </svg>

      <span className="flex flex-col leading-none text-left">
        <span className="text-sm sm:text-[15px] font-semibold tracking-[0.18em] text-white">
          QYNTRIVA
        </span>
        {!compact && (
          <span className="mt-1 text-[9px] sm:text-[10px] font-mono tracking-[0.28em] text-cyan-300/80 uppercase">
            TECHNOLOGIES
          </span>
        )}
      </span>
    </span>
  )
}
