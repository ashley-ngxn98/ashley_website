export default function Icon2({ cid }: { cid?: string }) {
  return (
    <svg className="w-4.5 h-4.5 hidden min-w-0 overflow-hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-cid={cid}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
