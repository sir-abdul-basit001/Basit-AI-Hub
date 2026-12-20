import { useCallback, useEffect, useState } from "react"
import {
  Clock3,
  Filter,
  Trash2,
  Eye,
  EyeOff,
  History as HistoryIcon,
} from "lucide-react"
import api, { getError } from "../api/client.js"
import { TOOLS, toolName } from "../config/tools.js"
import Spinner from "../components/Spinner.jsx"

export default function History() {
  const [page, setPage] = useState(1)
  const [tool, setTool] = useState("")
  const [data, setData] = useState(null)
  const [error, setError] = useState("")
  const [open, setOpen] = useState(null)

  const load = useCallback(async () => {
    setError("")

    try {
      const res = await api.get("/ai/history", {
        params: { page, limit: 10, ...(tool ? { tool } : {}) },
      })

      setData(res.data.data)
    } catch (err) {
      setError(getError(err))
    }
  }, [page, tool])

  useEffect(() => {
    load()
  }, [load])

  const remove = async (id) => {
    if (!window.confirm("Delete this generation?")) return

    try {
      await api.delete(`/ai/history/${id}`)

      if (data.items.length === 1 && page > 1) setPage((p) => p - 1)
      else load()
    } catch (err) {
      setError(getError(err))
    }
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-xs font-semibold tracking-[0.2em] text-cyan">
            YOUR ACTIVITY
          </p>

          <h1 className="mt-2 font-display text-3xl font-bold text-white">
            Generation history
          </h1>

          <p className="muted mt-2 text-sm">
            Review and manage your previous AI results.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Filter size={16} className="text-muted" />

          <select
            className="input min-w-[150px]"
            value={tool}
            onChange={(e) => {
              setTool(e.target.value)
              setPage(1)
            }}
            aria-label="Filter by tool"
          >
            <option value="">All tools</option>
            {TOOLS.map((t) => (
              <option key={t.key} value={t.key}>
                {t.name}
              </option>
            ))}
          </select>
        </div>
      </section>

      {error && <p className="alert-error">{error}</p>}

      {!data && !error && <Spinner />}

      {data && data.items.length === 0 && (
        <div className="card rounded-2xl border border-line/70 bg-panel/60 px-5 py-14 text-center shadow-glass backdrop-blur-xl">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan/10 text-cyan">
            <HistoryIcon size={23} />
          </div>

          <h2 className="font-display font-semibold text-white">
            No generations found
          </h2>

          <p className="muted mt-2 text-sm">
            Your generated content will appear here.
          </p>
        </div>
      )}

      <div className="space-y-3">
        {data?.items.map((g) => (
          <div
            key={g.id}
            className="card rounded-2xl border border-line/70 bg-panel/60 p-5 shadow-glass backdrop-blur-xl transition hover:border-cyan/25"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex min-w-0 items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan/15 bg-cyan/10 text-cyan">
                  <Clock3 size={18} />
                </div>

                <div className="min-w-0">
                  <p className="font-semibold text-white">
                    {toolName(g.toolName)}
                  </p>

                  <p className="mt-1 text-xs text-muted">
                    {new Date(g.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 gap-2">
                <button
                  className="btn-ghost flex items-center gap-2 px-3 py-2"
                  onClick={() => setOpen(open === g.id ? null : g.id)}
                >
                  {open === g.id ? <EyeOff size={15} /> : <Eye size={15} />}
                  {open === g.id ? "Hide" : "View"}
                </button>

                <button
                  className="btn-danger flex items-center gap-2 px-3 py-2"
                  onClick={() => remove(g.id)}
                >
                  <Trash2 size={15} />
                  Delete
                </button>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-line/50 bg-navy/40 px-4 py-3">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                Prompt
              </p>

              <p className="text-sm leading-6 text-slate-300">
                {g.input.replace(/\n/g, " | ").slice(0, 140)}
              </p>
            </div>

            {open === g.id && (
              <div className="mt-3 rounded-xl border border-cyan/15 bg-navy/65 p-4">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan">
                  Generated output
                </p>

                <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-7 text-slate-200">
                  {g.output}
                </pre>
              </div>
            )}
          </div>
        ))}
      </div>

      {data && data.totalPages > 1 && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-line/60 bg-panel/45 p-4 backdrop-blur-xl">
          <button
            className="btn-ghost"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </button>

          <span className="text-sm text-muted">
            Page <span className="font-semibold text-white">{data.page}</span>{" "}
            of {data.totalPages}
          </span>

          <button
            className="btn-ghost"
            disabled={page >= data.totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}
