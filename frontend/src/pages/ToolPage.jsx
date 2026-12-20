import { Link, Navigate, useParams } from "react-router-dom"
import { ArrowLeft, Sparkles } from "lucide-react"
import { TOOLS } from "../config/tools.js"
import ToolForm from "../components/ToolForm.jsx"

export default function ToolPage() {
  const { slug } = useParams()
  const tool = TOOLS.find((t) => t.slug === slug)

  if (!tool) return <Navigate to="/tools" replace />

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        to="/tools"
        className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-cyan"
      >
        <ArrowLeft size={16} />
        Back to tools
      </Link>

      <section className="rounded-2xl border border-line/70 bg-panel/55 p-5 shadow-glass backdrop-blur-xl sm:p-7">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan/20 bg-cyan/10 text-cyan">
          <Sparkles size={22} />
        </div>

        <p className="eyebrow text-xs font-semibold tracking-[0.18em] text-cyan">
          AI WORKSPACE
        </p>

        <h1 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
          {tool.name}
        </h1>

        <p className="muted mt-2 text-sm leading-6">{tool.description}</p>
      </section>

      <ToolForm key={tool.slug} tool={tool} />
    </div>
  )
}
