export default function EmptyState() {
  return (
    <div className="mt-12 text-center">
      <svg viewBox="0 0 200 120" className="drift mx-auto w-48" aria-hidden="true">
        <path d="M45 90a28 28 0 0 1 6-55 40 40 0 0 1 74-2 30 30 0 0 1 30 57z" fill="white" />
        <circle cx="82" cy="62" r="4" fill="#15212f" />
        <circle cx="118" cy="62" r="4" fill="#15212f" />
        <path d="M90 78q10-8 20 0" fill="none" stroke="#15212f" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <p className="mt-3 text-slate-500">Add your first city to get started.</p>
    </div>
  );
}
