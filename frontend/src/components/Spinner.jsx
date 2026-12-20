export default function Spinner({ full = false }) {
  const ring = (
    <div role="status" aria-label="Loading" className="relative h-10 w-10">
      <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-white/10 border-t-mint border-r-electric" />

      <div className="absolute inset-2 rounded-full bg-mint/10 blur-sm" />
    </div>
  )

  return full ? (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink">
      <div className="absolute h-64 w-64 rounded-full bg-mint/10 blur-[100px]" />

      <div className="relative flex flex-col items-center gap-4">
        {ring}

        <p className="text-xs font-medium tracking-widest text-slate-500">
          LOADING
        </p>
      </div>
    </div>
  ) : (
    ring
  )
}
