import { SITE } from '@/lib/site';

export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <defs>
        <linearGradient id="lg-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E0A264" />
          <stop offset="100%" stopColor="#A3622B" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="22" fill="#1C1310" />
      <circle cx="24" cy="24" r="22" fill="none" stroke="url(#lg-ring)" strokeWidth="2" />
      <ellipse cx="24" cy="24" rx="13.5" ry="9.5" fill="#C87F3F" />
      <path d="M24 14.5c-3.4 3.3-5 5.9-5 9.5s1.6 6.2 5 9.5c3.4-3.3 5-5.9 5-9.5s-1.6-6.2-5-9.5Z"
        fill="none" stroke="#1C1310" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className = '', dark = false }: { className?: string; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="leading-none">
        <span className={`block font-display text-[1.35rem] font-semibold tracking-tight ${dark ? 'text-cream' : 'text-espresso'}`}>
          {SITE.name}
        </span>
        <span className={`block text-[0.62rem] uppercase tracking-[0.22em] ${dark ? 'text-cream/60' : 'text-espresso/50'}`}>
          100% arábica
        </span>
      </span>
    </span>
  );
}
