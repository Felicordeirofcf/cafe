export function CoffeeBean({
  className = '', rotate = 0, tone = '#5A3A22', tone2 = '#3A2214',
}: { className?: string; rotate?: number; tone?: string; tone2?: string }) {
  return (
    <svg viewBox="0 0 64 44" className={className} style={{ transform: `rotate(${rotate}deg)` }} aria-hidden>
      <defs>
        <linearGradient id={`bn-${tone.slice(1)}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={tone} />
          <stop offset="100%" stopColor={tone2} />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="22" rx="30" ry="20" fill={`url(#bn-${tone.slice(1)})`} />
      <path d="M32 3c-7 7-10 12-10 19s3 12 10 19c7-7 10-12 10-19S39 10 32 3Z" fill="#000" opacity=".22" />
      <path d="M32 4.5c-5.6 6.4-8.4 11-8.4 17.5S26.4 33.1 32 39.5c5.6-6.4 8.4-11 8.4-17.5S37.6 10.9 32 4.5Z"
        fill="none" stroke="#1B0F08" strokeWidth="2.4" strokeLinecap="round" opacity=".85" />
      <ellipse cx="22" cy="13" rx="9" ry="5" fill="#fff" opacity=".10" />
    </svg>
  );
}

export function BeanScatter({ className = '' }: { className?: string }) {
  const beans = [
    { x: 4, y: 12, r: -18, s: 0.9 }, { x: 22, y: 68, r: 34, s: 0.7 },
    { x: 48, y: 8, r: 12, s: 0.6 }, { x: 72, y: 54, r: -42, s: 0.85 },
    { x: 88, y: 20, r: 68, s: 0.65 }, { x: 60, y: 84, r: -8, s: 0.75 },
    { x: 34, y: 34, r: 52, s: 0.5 }, { x: 12, y: 88, r: 22, s: 0.55 },
  ];
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {beans.map((b, i) => (
        <div key={i} className="absolute" style={{ left: `${b.x}%`, top: `${b.y}%`, width: `${b.s * 64}px`, opacity: 0.16 }}>
          <CoffeeBean rotate={b.r} />
        </div>
      ))}
    </div>
  );
}
