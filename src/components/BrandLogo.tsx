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
          <linearGradient id="d4d-emblem-grad" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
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
          d="M19 16H31C41.4934 16 49 23.1634 49 32C49 40.8366 41.4934 48 31 48H19V16Z"
          stroke="url(#d4d-emblem-grad)"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path
          d="M27 25V33H37M34 24V40"
          stroke="#38BDF8"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.85"
        />
        <circle cx="34" cy="33" r="3.5" fill="#22D3EE" />
      </svg>

      <span className="flex flex-col leading-none text-left">
        <span className="text-sm sm:text-[15px] font-semibold tracking-[0.18em] text-white">
          D4D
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
