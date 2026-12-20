interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-5 h-5' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="9" width="2.6" height="6" rx="1.3" fill="currentColor" />
      <rect x="7" y="5" width="2.6" height="14" rx="1.3" fill="#00E3AA" />
      <rect x="12" y="3" width="2.6" height="18" rx="1.3" fill="currentColor" />
      <rect x="17" y="7" width="2.6" height="10" rx="1.3" fill="#00E3AA" />
      <rect x="21.5" y="10" width="2" height="4" rx="1" fill="currentColor" />
    </svg>
  );
}
