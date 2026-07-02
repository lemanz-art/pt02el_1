import { SITE_NAME } from "@/lib/site"
import { LOGO_M_PATH, LOGO_M_PATH_COMPACT } from "./logo-wordmark-paths"

interface LogoProps {
  className?: string
  variant?: "full" | "compact"
}

function CasinoIcon({
  idPrefix,
  primary,
  primaryDark,
  bg,
  card,
  border,
  mPath,
}: {
  idPrefix: string
  primary: string
  primaryDark: string
  bg: string
  card: string
  border: string
  mPath: string
}) {
  return (
    <>
      <rect x="1" y="4" width="46" height="40" rx="7" fill={card} stroke={primary} strokeWidth="1.5" />
      <rect x="1" y="4" width="46" height="40" rx="7" fill={`url(#${idPrefix}Glow)`} opacity="0.35" />
      <path
        d="M6 32h36M10 32V22a6 6 0 0 1 12 0v10M22 32V18a6 6 0 0 1 12 0v14M34 32V22a6 6 0 0 1 8 0v10"
        stroke={primary}
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M6 32h36" stroke={primaryDark} strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="14" r="7" fill={bg} stroke={primary} strokeWidth="1.2" />
      <circle cx="24" cy="14" r="4.5" fill="none" stroke={border} strokeWidth="0.8" strokeDasharray="2 1.5" />
      <path d={mPath} fill={primary} />
      <path
        d="M42 10l0.8 2 2 0.8-2 0.8-0.8 2-0.8-2-2-0.8 2-0.8 0.8-2z"
        fill={primary}
        opacity="0.85"
      />
    </>
  )
}

const THEME = {
  primary: "#F59E0B",
  primaryDark: "#D97706",
  bg: "#1C1917",
  card: "#292524",
  border: "#44403C",
}

export function Logo({ className = "h-10 w-auto", variant = "full" }: LogoProps) {
  if (variant === "compact") {
    return (
      <svg
        className={className}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={SITE_NAME}
      >
        <title>{SITE_NAME}</title>
        <defs>
          <linearGradient id="logoGlowCompact" x1="2" y1="6" x2="46" y2="42" gradientUnits="userSpaceOnUse">
            <stop stopColor={THEME.primary} />
            <stop offset="1" stopColor={THEME.primary} stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x="2" y="6" width="44" height="36" rx="6" fill={THEME.card} stroke={THEME.primary} strokeWidth="1.5" />
        <path
          d="M7 34h34M11 34V26a5 5 0 0 1 10 0v8M21 34V20a5 5 0 0 1 10 0v14M31 34V26a5 5 0 0 1 6 0v8"
          stroke={THEME.primary}
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M7 34h34" stroke={THEME.primaryDark} strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="24" cy="16" r="6" fill={THEME.bg} stroke={THEME.primary} strokeWidth="1" />
        <path d={LOGO_M_PATH_COMPACT} fill={THEME.primary} />
      </svg>
    )
  }

  return (
    <svg
      className={className}
      viewBox="0 0 320 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={SITE_NAME}
    >
      <title>{SITE_NAME}</title>
      <defs>
        <linearGradient id="logoGlow" x1="1" y1="4" x2="47" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor={THEME.primary} />
          <stop offset="1" stopColor={THEME.primary} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="logoAccent" x1="58" y1="27" x2="300" y2="27" gradientUnits="userSpaceOnUse">
          <stop stopColor={THEME.primary} />
          <stop offset="1" stopColor={THEME.primary} stopOpacity="0" />
        </linearGradient>
      </defs>
      <CasinoIcon
        idPrefix="logo"
        primary={THEME.primary}
        primaryDark={THEME.primaryDark}
        bg={THEME.bg}
        card={THEME.card}
        border={THEME.border}
        mPath={LOGO_M_PATH}
      />
      <text
        x="58"
        y="22"
        fill="#F8FAFC"
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="700"
        fontSize="13"
        letterSpacing="0.02em"
      >
        {SITE_NAME}
      </text>
      <text
        x="58"
        y="38"
        fill={THEME.primary}
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="500"
        fontSize="9"
        letterSpacing="0.08em"
      >
        CASINOS ONLINE PORTUGAL
      </text>
      <rect x="58" y="26" width="180" height="2" rx="1" fill="url(#logoAccent)" />
    </svg>
  )
}
