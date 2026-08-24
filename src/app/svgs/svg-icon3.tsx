export default function Icon3({ cid }: { cid?: string }) {
  return (
    <svg className="w-auto h-[1.1875rem] block overflow-hidden hover:border-muted-foreground hover:text-muted-foreground hover:outline-muted-foreground hover:[text-decoration-color:var(--muted-foreground)] focus:border-muted-foreground focus:text-muted-foreground focus:outline-clr-8 focus:[outline-style:auto] focus:outline-[5px] focus:[text-decoration-color:var(--muted-foreground)]" data-component="icon" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" data-cid={cid}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.5 12h19M12 2.5c2.7 2.6 4.2 6 4.2 9.5s-1.5 6.9-4.2 9.5c-2.7-2.6-4.2-6-4.2-9.5S9.3 5.1 12 2.5z" />
    </svg>
  );
}
