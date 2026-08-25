export default function Icon4({ cid }: { cid?: string }) {
  return (
    <svg className="w-auto h-4.5 block overflow-hidden hover:border-clr-5 hover:text-clr-5 hover:outline-clr-5 hover:[text-decoration-color:var(--clr-5)] focus:border-clr-5 focus:text-clr-5 focus:outline-clr-8 focus:[outline-style:auto] focus:outline-[5px] focus:[text-decoration-color:var(--clr-5)]" data-component="icon" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" data-cid={cid}>
      <path d="M11 5 6 9H3v6h3l5 4z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 6a8 8 0 0 1 0 12" />
    </svg>
  );
}
