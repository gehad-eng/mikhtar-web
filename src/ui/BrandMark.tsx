// The مِخبَر mark: a white lab flask and amber pulse on a deep teal tile. Colour lives in tokens.
export function BrandMark({ className }: { readonly className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="30" height="30" rx="8" fill="var(--brand-mark)" />
      <g
        fill="none"
        stroke="var(--brand-mark-ink)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12.2 7.5h7.6M13.6 7.5v6.2l-5 8.2a1.6 1.6 0 0 0 1.4 2.4h12a1.6 1.6 0 0 0 1.4-2.4l-5-8.2V7.5" />
        <path d="M10.7 19.6h10.6" />
      </g>
      <path
        d="M10.6 23.6h3.2l1.6-2.4 2.3 4 1.6-1.6h2.1"
        fill="none"
        stroke="var(--brand-mark-accent)"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
