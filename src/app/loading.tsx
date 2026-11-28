export default function Loading() {
  return (
    <div className="flex min-h-[100svh] items-center justify-center" role="status" aria-label="Loading">
      <div className="flex flex-col items-center gap-5">
        <span className="font-hindi text-3xl text-maroon">राधे</span>
        <span className="relative block h-px w-24 overflow-hidden bg-ink/10">
          <span className="absolute inset-y-0 left-0 w-1/3 animate-pulse bg-maroon" />
        </span>
        <p className="text-xs uppercase tracking-[0.2em] text-ink/45">Crafting your experience…</p>
      </div>
    </div>
  );
}
