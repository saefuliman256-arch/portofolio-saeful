export default function Loading() {
  return (
    <div
      className="flex min-h-screen items-center justify-center bg-[var(--bg-primary)] px-6"
      role="status"
      aria-live="polite"
      aria-label="Memuat halaman portfolio"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-electric-500/30 bg-navy-900/70">
          <span className="font-mono text-sm font-bold tracking-tight text-slate-100">
            SI
          </span>
          <span className="absolute -inset-1 animate-pulse-slow rounded-2xl border border-cyanGlow/25" />
        </div>
        <div className="h-1 w-28 overflow-hidden rounded-full bg-slate-800/40 dark:bg-slate-800">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-electric-600 to-cyanGlow" />
        </div>
        <span className="font-mono text-xs tracking-wider text-[var(--text-secondary)]">
          MEMUAT...
        </span>
      </div>
    </div>
  );
}