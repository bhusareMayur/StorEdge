interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export default function Logo({ variant = 'light', className = '' }: LogoProps) {
  const isDark = variant === 'dark';
  const navy = isDark ? '#FFFFFF' : '#062C5E';
  const orange = '#F59E0B';

  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <polygon points="3,21 24,5 45,21" fill={navy} />
        <path
          d="M7 42 A17 17 0 0 1 41 42"
          stroke={navy}
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        <rect x="15" y="33" width="8" height="7" rx="1" fill={orange} />
        <rect x="25" y="33" width="8" height="7" rx="1" fill="#D97706" />
        <rect x="20" y="25" width="8" height="7" rx="1" fill={orange} />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight" style={{ color: navy }}>
          Stor<span style={{ color: orange }}>Edge</span>
        </span>
        <span className="mt-1 flex items-center gap-1.5">
          <span className="h-px w-3" style={{ background: navy, opacity: 0.5 }} />
          <span
            className="text-[9px] font-semibold uppercase tracking-[0.18em]"
            style={{ color: navy, opacity: 0.85 }}
          >
            Solutions
          </span>
          <span className="h-px w-3" style={{ background: navy, opacity: 0.5 }} />
        </span>
      </span>
    </span>
  );
}
