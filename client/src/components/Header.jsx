export default function Header({ onLogout }) {
  return (
    <header className="border-b border-slate-300/70 px-5 py-4">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
            <rect width="32" height="32" rx="9" fill="#15212f" />
            <circle cx="20" cy="13" r="6" fill="#ffd36b" />
            <path d="M0 23c8-6 14 3 22-1s7-1 10 0v1a9 9 0 0 1-9 9H9a9 9 0 0 1-9-9z" fill="#c3e3ee" />
          </svg>
          AtmosView
        </a>
        {onLogout && <button onClick={onLogout} className="cursor-pointer text-sm underline">Log out</button>}
      </div>
    </header>
  );
}

