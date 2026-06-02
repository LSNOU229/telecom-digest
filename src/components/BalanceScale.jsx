
export default function BalanceScale({ size = 30, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <line x1="20" y1="4" x2="20" y2="36" stroke="rgba(250,248,244,0.45)" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="6" y1="8" x2="34" y2="8" stroke="rgba(250,248,244,0.65)" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="6" y1="8" x2="6" y2="18" stroke="rgba(250,248,244,0.45)" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="34" y1="8" x2="34" y2="18" stroke="rgba(250,248,244,0.45)" strokeWidth="1.2" strokeLinecap="round"/>
      <ellipse cx="6" cy="20" rx="5" ry="3" fill="rgba(200,55,13,0.80)"/>
      <ellipse cx="34" cy="20" rx="5" ry="3" fill="rgba(200,55,13,0.80)"/>
      <line x1="14" y1="36" x2="26" y2="36" stroke="rgba(250,248,244,0.35)" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="20" cy="8" r="2" fill="rgba(250,248,244,0.55)"/>
    </svg>
  )
}
