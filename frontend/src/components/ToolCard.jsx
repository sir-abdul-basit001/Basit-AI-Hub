import { Link } from "react-router-dom"
import { ArrowUpRight, Sparkles } from "lucide-react"

export default function ToolCard({ tool }) {
  return (
    <Link
      to={`/tools/${tool.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-5 shadow-glass backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-mint/30 hover:bg-white/[0.055] hover:shadow-glow sm:p-6"
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-mint/5 blur-3xl transition group-hover:bg-mint/10" />

      <div className="relative mb-5 flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-mint/20 bg-mint/10 font-display text-xl font-bold text-mint transition group-hover:border-mint/40 group-hover:bg-mint/15">
          {tool.name[0]}
        </div>

        <ArrowUpRight
          size={19}
          className="text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-mint"
        />
      </div>

      <h3 className="relative font-display text-base font-semibold text-white">
        {tool.name}
      </h3>

      <p className="relative mt-2 text-sm leading-6 text-slate-400">
        {tool.description}
      </p>

      <div className="relative mt-5 flex items-center gap-2 text-xs font-semibold text-mint">
        <Sparkles size={14} />
        Explore tool
      </div>
    </Link>
  )
}
