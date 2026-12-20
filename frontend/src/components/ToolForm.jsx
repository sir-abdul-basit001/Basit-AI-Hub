import { useState } from "react"
import { Sparkles, Copy, Check, WandSparkles, FileText } from "lucide-react"
import api, { getError } from "../api/client.js"

function Field({ field, value, onChange }) {
  const id = `f-${field.name}`

  const base = {
    id,
    name: field.name,
    value,
    required: field.required,
    onChange: (e) => onChange(field.name, e.target.value),
  }

  const fieldClass =
    "block w-full max-w-full box-border rounded-xl border border-white/10 bg-[#091B29]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-200 focus:border-[#55E6D0]/50 focus:bg-[#102738] focus:ring-2 focus:ring-[#55E6D0]/10"

  return (
    <div className="w-full min-w-0 space-y-2">
      <label
        htmlFor={id}
        className="block text-sm font-medium tracking-wide text-slate-300"
      >
        {field.label}
        <span className="ml-1 text-slate-500">
          {field.required ? "*" : "(optional)"}
        </span>
      </label>

      {field.type === "select" ? (
        <select {...base} className={`${fieldClass} cursor-pointer`}>
          {field.options.map((o) => (
            <option
              key={o.value}
              value={o.value}
              className="bg-[#091B29] text-white"
            >
              {o.label}
            </option>
          ))}
        </select>
      ) : field.type === "textarea" ? (
        <textarea
          {...base}
          rows={field.rows ?? 4}
          maxLength={field.max}
          placeholder={field.placeholder}
          className={`${fieldClass} min-h-32 resize-y leading-7 ${
            field.mono ? "font-mono text-xs" : ""
          }`}
        />
      ) : (
        <input
          {...base}
          type="text"
          maxLength={field.max}
          placeholder={field.placeholder}
          className={fieldClass}
        />
      )}
    </div>
  )
}

export default function ToolForm({ tool }) {
  const [values, setValues] = useState(() =>
    Object.fromEntries(tool.fields.map((f) => [f.name, f.default ?? ""])),
  )

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [result, setResult] = useState(null)
  const [copied, setCopied] = useState(false)

  const setValue = (name, value) => setValues((v) => ({ ...v, [name]: value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setError("")

    const payload = Object.fromEntries(
      Object.entries(values).filter(([, v]) => String(v).trim() !== ""),
    )

    if (tool.requireOneOf && !tool.requireOneOf.some((n) => payload[n])) {
      setError(tool.requireOneOfMessage)
      return
    }

    setLoading(true)

    try {
      const res = await api.post(`/ai/${tool.slug}`, payload)
      setResult(res.data.data)
    } catch (err) {
      setError(getError(err))
    } finally {
      setLoading(false)
    }
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result.generation.output)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      setError("Could not copy. Select the text and copy it by hand.")
    }
  }

  return (
    <div className="w-full min-w-0 space-y-6">
      <form
        onSubmit={onSubmit}
        className="relative w-full min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#10212C]/75 p-5 shadow-glass backdrop-blur-2xl sm:p-7"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#55E6D0]/5 blur-3xl" />

        <div className="relative mb-7 flex items-center gap-3 border-b border-white/10 pb-5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#55E6D0]/20 bg-[#55E6D0]/10 text-[#55E6D0]">
            <WandSparkles size={21} />
          </div>

          <div>
            <h2 className="font-display text-base font-semibold text-white">
              Configure your generation
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Customize the inputs to get your result.
            </p>
          </div>
        </div>

        <div className="relative grid w-full min-w-0 gap-6">
          {tool.fields.map((f) => (
            <Field
              key={f.name}
              field={f}
              value={values[f.name]}
              onChange={setValue}
            />
          ))}
        </div>

        {error && (
          <p className="alert-error mt-5" role="alert">
            {error}
          </p>
        )}

        <div className="relative mt-7 border-t border-white/10 pt-5">
          <button
            type="submit"
            disabled={loading}
            className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#55E6D0]/30 bg-gradient-to-r from-[#38BDF8] to-[#55E6D0] px-6 py-3.5 text-sm font-bold text-[#06111B] shadow-[0_8px_30px_rgba(56,189,248,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_35px_rgba(85,230,208,0.3)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#06111B]/30 border-t-[#06111B]" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles size={17} />
                Generate with AI
              </>
            )}
          </button>
        </div>
      </form>

      {result && (
        <section className="relative w-full min-w-0 overflow-hidden rounded-2xl border border-[#55E6D0]/15 bg-[#10212C]/75 p-5 shadow-glass backdrop-blur-2xl sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#55E6D0]/20 bg-[#55E6D0]/10 text-[#55E6D0]">
                <FileText size={19} />
              </div>

              <div>
                <h2 className="font-display text-base font-semibold text-white">
                  Generated Result
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Your AI-generated content
                </p>
              </div>
            </div>

            <button type="button" className="btn-ghost" onClick={copy}>
              {copied ? (
                <>
                  <Check size={15} className="text-[#55E6D0]" />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={15} />
                  Copy result
                </>
              )}
            </button>
          </div>

          <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-7 text-slate-300">
            {result.generation.output}
          </pre>

          {result.generation.truncated && (
            <p className="mt-5 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-xs leading-5 text-amber-300">
              The answer hit the length limit. Try a more focused request.
            </p>
          )}

          <div className="mt-6 border-t border-white/10 pt-4">
            <p className="text-xs text-slate-400">
              <span className="font-semibold text-[#55E6D0]">
                {result.usage.remainingRequests}
              </span>{" "}
              of {result.usage.requestLimit} requests left today.
            </p>
          </div>
        </section>
      )}
    </div>
  )
}
