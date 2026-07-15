export default function Logo({ size = 28, lineColor = '#FFFFFF', showFilament = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" fill="none">
      <circle cx="15" cy="12" r="8" stroke="#F0C447" strokeWidth="2.5" />
      <line x1="12" y1="23" x2="18" y2="23" stroke={lineColor} strokeWidth="2" strokeLinecap="round" />
      <line x1="13" y1="26" x2="17" y2="26" stroke={lineColor} strokeWidth="2" strokeLinecap="round" />
      {showFilament && (
        <line x1="15" y1="4" x2="15" y2="1" stroke="#F0C447" strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  );
}
