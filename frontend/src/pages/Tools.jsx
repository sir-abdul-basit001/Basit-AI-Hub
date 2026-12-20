import { Sparkles } from "lucide-react"
import { TOOLS } from "../config/tools.js"
import ToolCard from "../components/ToolCard.jsx"

export default function Tools() {
  return (
    <div className="space-y-7">
      <section>
        <p className="eyebrow text-xs font-semibold tracking-[0.2em] text-cyan">
          YOUR AI WORKSPACE
        </p>

        <h1 className="mt-2 font-display text-3xl font-bold text-white">
          AI tools
        </h1>

        <p className="muted mt-2 text-sm">Choose a tool to get started.</p>
      </section>

      <div className="flex items-center gap-3 rounded-xl border border-line/60 bg-panel/45 px-4 py-3 backdrop-blur-xl">
        <Sparkles size={18} className="text-cyan" />

        <p className="text-sm text-slate-300">
          <span className="font-semibold text-white">{TOOLS.length}</span> tools
          available in your workspace.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {TOOLS.map((t) => (
          <ToolCard key={t.key} tool={t} />
        ))}
      </div>
    </div>
  )
}
