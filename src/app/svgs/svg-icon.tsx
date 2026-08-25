export default function Icon({ cid }: { cid?: string }) {
  return (
    <svg className="w-auto h-4.5 block overflow-hidden focus:outline-clr-8 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-cid={cid}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}
