export function Logo() {
  return (
    <span className="inline-flex items-center gap-1.5">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2.5" />
        <path
          d="M5.5 17.5 A 8.5 8.5 0 0 1 4.2 9.5"
          className="stroke-orange-bright"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-xl font-extrabold tracking-tight text-foreground">RTO</span>
    </span>
  );
}
