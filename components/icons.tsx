export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <path d="M3.5 20.5l1.3-4.6A8.5 8.5 0 1 1 8.3 19.3z" />
      <path d="M9 8.8c.3 2.6 2.7 5 5.4 5.6l1.1-1.3-1.9-1-.8.6a4 4 0 0 1-1.8-1.8l.6-.8-1-1.9z" fill="currentColor" stroke="none" />
    </svg>
  );
}
