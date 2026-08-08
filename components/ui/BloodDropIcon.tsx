export function BloodDropIcon({
  size = 120,
  glow = true,
  className = "",
}: {
  size?: number;
  glow?: boolean;
  className?: string;
}) {
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 100 130" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="dropGrad" cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#e84040" />
          <stop offset="55%" stopColor="#9b1212" />
          <stop offset="100%" stopColor="#4a0808" />
        </radialGradient>
        <radialGradient id="shineGrad" cx="35%" cy="28%" r="40%">
          <stop offset="0%" stopColor="rgba(255,200,200,0.45)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        {glow && (
          <filter id="dropGlow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        )}
      </defs>
      {glow && <ellipse cx="50" cy="122" rx="24" ry="6" fill="rgba(178,24,24,0.25)" />}
      <path
        d="M50 8 C50 8, 14 52, 14 80 C14 101 30 118 50 118 C70 118 86 101 86 80 C86 52 50 8 50 8 Z"
        fill="url(#dropGrad)"
        filter={glow ? "url(#dropGlow)" : undefined}
      />
      <path
        d="M50 8 C50 8, 14 52, 14 80 C14 101 30 118 50 118 C70 118 86 101 86 80 C86 52 50 8 50 8 Z"
        fill="url(#shineGrad)"
      />
    </svg>
  );
}
