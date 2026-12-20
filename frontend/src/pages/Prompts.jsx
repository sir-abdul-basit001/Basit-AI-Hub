import { useEffect, useState } from "react"
import { Copy, FileText, Plus, Sparkles } from "lucide-react"
import api from "../services/api"

export default function Prompts() {
  const [items, setItems] = useState([])
  const [title, setTitle] = useState("")
  const [prompt, setPrompt] = useState("")
  const [category, setCategory] = useState("General")

  const load = () =>
    api
      .get("/prompts")
      .then((r) => setItems(r.data.items))
      .catch(() => {})

  useEffect(load, [])

  const save = async (e) => {
    e.preventDefault()

    await api.post("/prompts", {
      title,
      prompt,
      category,
    })

    setTitle("")
    setPrompt("")
    load()
  }

  return (
    <div className="space-y-8">
      <section>
        <p className="eyebrow text-xs font-semibold tracking-[0.2em] text-cyan">
          REUSABLE WORKFLOWS
        </p>

        <h1 className="mt-2 font-display text-3xl font-bold text-white">
          Prompt library
        </h1>

        <p className="muted mt-2 text-sm">
          Save useful prompts for future work.
        </p>
      </section>

      <div className="two-column grid gap-5 xl:grid-cols-2">
        <form
          className="panel space-y-5 rounded-2xl border border-line/70 bg-panel/65 p-5 shadow-glass backdrop-blur-xl sm:p-6"
          onSubmit={save}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
              <Plus size={21} />
            </div>

            <div>
              <h2 className="font-display font-semibold text-white">
                Create a prompt
              </h2>

              <p className="muted mt-1 text-xs">
                Store a reusable instruction.
              </p>
            </div>
          </div>

          <div>
            <label className="label">Title</label>

            <input
              className="input w-full"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              maxLength="100"
              placeholder="e.g. Blog article writer"
            />
          </div>

          <div>
            <label className="label">Category</label>

            <input
              className="input w-full"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              maxLength="50"
              placeholder="General"
            />
          </div>

          <div>
            <label className="label">Prompt</label>

            <textarea
              className="input min-h-36 w-full resize-y"
              rows="6"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              required
              maxLength="5000"
              placeholder="Write your reusable prompt here..."
            />
          </div>

          <button className="btn btn-primary flex w-full items-center justify-center gap-2">
            <Plus size={17} />
            Save prompt
          </button>
        </form>

        <div className="panel rounded-2xl border border-line/70 bg-panel/65 p-5 shadow-glass backdrop-blur-xl sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint/10 text-mint">
              <Sparkles size={21} />
            </div>

            <div>
              <h2 className="font-display font-semibold text-white">
                Your prompts
              </h2>

              <p className="muted mt-1 text-xs">{items.length} saved prompts</p>
            </div>
          </div>

          <div className="space-y-3">
            {items.map((p) => (
              <div
                className="prompt-item rounded-xl border border-line/70 bg-navy/40 p-4 transition hover:border-cyan/25"
                key={p._id}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <b className="block break-words text-sm font-semibold text-white">
                      {p.title}
                    </b>

                    <small className="mt-1 inline-block rounded-md bg-cyan/10 px-2 py-1 text-[10px] font-medium text-cyan">
                      {p.category}
                    </small>
                  </div>

                  <FileText size={18} className="shrink-0 text-muted" />
                </div>

                <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-slate-400">
                  {p.prompt}
                </p>

                <button
                  className="btn btn-ghost mt-4 flex items-center gap-2 px-3 py-2 text-xs"
                  onClick={() => navigator.clipboard.writeText(p.prompt)}
                >
                  <Copy size={14} />
                  Copy prompt
                </button>
              </div>
            ))}

            {!items.length && (
              <div className="rounded-xl border border-dashed border-line bg-navy/30 px-4 py-10 text-center">
                <FileText size={25} className="mx-auto mb-3 text-muted" />

                <p className="text-sm font-medium text-slate-300">
                  No saved prompts yet
                </p>

                <p className="muted mt-1 text-xs">
                  Your reusable prompts will appear here.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
