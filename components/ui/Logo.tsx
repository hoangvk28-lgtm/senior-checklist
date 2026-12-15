interface LogoProps {
  className?: string;
  /** Use on dark backgrounds (header, footer). */
  inverse?: boolean;
  showWordmark?: boolean;
}

/**
 * SeniorChecklist mark: a rounded badge with a check mark, plus a two-tone
 * "Senior" / "Checklist" wordmark. Pure SVG.
 */
export function Logo({ className, inverse = false, showWordmark = true }: LogoProps) {
  const ink = inverse ? "#F7F3EA" : "#17324D";
  const teal = inverse ? "#5FB8B1" : "#2F7D78";

  return (
    <svg
      viewBox={showWordmark ? "0 0 212 36" : "0 0 36 36"}
      className={className}
      role="img"
      aria-label="SeniorChecklist"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="2" y="2" width="32" height="32" rx="9" fill={teal} />
      <path d="M10 18.5 L16 24.5 L26.5 12" fill="none" stroke="#FFFFFF" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      {showWordmark && (
        <text x="44" y="25" fontFamily="Space Grotesk, system-ui, sans-serif" fontWeight="700" fontSize="20" letterSpacing="-0.02em">
          <tspan fill={ink}>Senior</tspan>
          <tspan fill={teal}>Checklist</tspan>
        </text>
      )}
    </svg>
  );
}
