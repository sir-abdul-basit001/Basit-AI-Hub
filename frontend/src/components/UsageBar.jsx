export default function UsageBar({ label, used, limit }) {
  const pct = limit ? Math.min(100, (used / limit) * 100) : 0

  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-slate-300">{label}</span>

        <span className="text-xs font-semibold tabular-nums text-slate-400">
          {used.toLocaleString()} / {limit.toLocaleString()}
        </span>
      </div>

      <div
        className="h-2 overflow-hidden rounded-full bg-white/[0.07]"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        <div
          className={`h-full rounded-full transition-all duration-700 ${
            pct >= 90
              ? "bg-gradient-to-r from-rose-500 to-orange-400"
              : "bg-gradient-to-r from-mint to-electric"
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>

      <p className="mt-2 text-right text-[10px] font-medium text-slate-500">
        {Math.round(pct)}% used
      </p>
    </div>
  )
}
