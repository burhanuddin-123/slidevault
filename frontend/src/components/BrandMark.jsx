// SlideVault wordmark: a simple inline SVG + text, no external image assets.
export default function BrandMark({ className = '' }) {
  return (
    <div className={`flex items-center gap-2 font-bold tracking-tight text-secondary-900 ${className}`}>
      <svg viewBox="0 0 64 64" className="h-8 w-8 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#4f46e5" />
        <rect x="14" y="18" width="36" height="24" rx="3" fill="none" stroke="#fff" strokeWidth="4" />
        <path d="M26 50h12" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <span className="text-xl">SlideVault</span>
    </div>
  );
}
