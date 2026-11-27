/** Product mark: a distribution-board chip with an energy bolt. */
export function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <rect x="2" y="2" width="60" height="60" rx="13" fill="rgb(var(--panel))" stroke="rgb(var(--cool))" strokeWidth="2.5" />
      <path d="M12 20h8M12 32h8M12 44h8M44 20h8M44 32h8M44 44h8" stroke="rgb(var(--mute))" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="20" y="12" width="24" height="40" rx="4" fill="rgb(var(--panel2))" stroke="rgb(var(--cool))" strokeWidth="3" />
      <path d="M34 18 L24 34 h7 L29 48 L42 29 H33 Z" fill="rgb(var(--amber))" />
    </svg>
  );
}
