import { useEffect, useState } from "react"
import { Check, Crown, Sparkles, Zap } from "lucide-react"
import api from "../services/api"

export default function Plans() {
  const [usage, setUsage] = useState(null)

  useEffect(() => {
    api
      .get("/usage")
      .then((r) => setUsage(r.data))
      .catch(() => {})
  }, [])

  const plans = [
    {
      name: "FREE",
      requests: "10 requests/day",
      tokens: "30,000 tokens/day",
      icon: Sparkles,
      color: "text-slate-300",
      bg: "bg-slate-400/10",
    },
    {
      name: "PRO",
      requests: "200 requests/day",
      tokens: "600,000 tokens/day",
      icon: Zap,
      color: "text-cyan",
      bg: "bg-cyan/10",
    },
    {
      name: "BUSINESS",
      requests: "1,000 requests/day",
      tokens: "3,000,000 tokens/day",
      icon: Crown,
      color: "text-mint",
      bg: "bg-mint/10",
    },
  ]

  const requestPercent = Math.min(
    100,
    ((usage?.requests || 0) / (usage?.limits?.requests || 1)) * 100,
  )

  const tokenPercent = Math.min(
    100,
    ((usage?.tokens || 0) / (usage?.limits?.tokens || 1)) * 100,
  )

  return (
    <div className="space-y-8">
      <section>
        <p className="eyebrow text-xs font-semibold tracking-[0.2em] text-cyan">
          SUBSCRIPTION
        </p>

        <h1 className="mt-2 font-display text-3xl font-bold text-white">
          Plans and usage
        </h1>

        <p className="muted mt-2 text-sm">
          Your current quota and available plans.
        </p>
      </section>

      <section className="usage-panel rounded-2xl border border-line/70 bg-panel/65 p-5 shadow-glass backdrop-blur-xl sm:p-7">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan">
              Activity overview
            </p>

            <h2 className="mt-1 font-display text-lg font-semibold text-white">
              Today's usage
            </h2>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
            <Zap size={19} />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <div className="usage-line mb-2 flex items-center justify-between text-sm">
              <span className="text-slate-300">Requests</span>

              <b className="text-white">
                {usage?.requests ?? 0} / {usage?.limits?.requests ?? "..."}
              </b>
            </div>

            <div className="progress h-2 overflow-hidden rounded-full bg-navy">
              <span
                className="block h-full rounded-full bg-gradient-to-r from-ocean via-electric to-cyan transition-all duration-500"
                style={{ width: `${requestPercent}%` }}
              />
            </div>
          </div>

          <div>
            <div className="usage-line mb-2 flex items-center justify-between text-sm">
              <span className="text-slate-300">Tokens</span>

              <b className="text-white">
                {(usage?.tokens || 0).toLocaleString()} /{" "}
                {(usage?.limits?.tokens || 0).toLocaleString()}
              </b>
            </div>

            <div className="progress h-2 overflow-hidden rounded-full bg-navy">
              <span
                className="block h-full rounded-full bg-gradient-to-r from-ocean via-electric to-mint transition-all duration-500"
                style={{ width: `${tokenPercent}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="plan-grid grid gap-4 md:grid-cols-3">
        {plans.map(({ name, requests, tokens, icon: Icon, color, bg }) => {
          const current = usage?.plan === name

          return (
            <div
              className={`plan-card relative overflow-hidden rounded-2xl border bg-panel/65 p-5 shadow-glass backdrop-blur-xl transition duration-300 hover:-translate-y-1 sm:p-6 ${
                current
                  ? "current border-cyan/50 shadow-glow"
                  : "border-line/70 hover:border-cyan/25"
              }`}
              key={name}
            >
              <div className="mb-6 flex items-center justify-between">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${bg} ${color}`}
                >
                  <Icon size={20} />
                </div>

                {current && (
                  <span className="rounded-full border border-cyan/25 bg-cyan/10 px-3 py-1 text-[10px] font-semibold tracking-wide text-cyan">
                    CURRENT PLAN
                  </span>
                )}
              </div>

              <p className="eyebrow text-[10px] tracking-[0.18em] text-muted">
                {current ? "YOUR SUBSCRIPTION" : "AVAILABLE PLAN"}
              </p>

              <h2 className="mt-2 font-display text-2xl font-bold text-white">
                {name}
              </h2>

              <div className="my-6 space-y-4">
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <Check size={16} className="shrink-0 text-mint" />
                  {requests}
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <Check size={16} className="shrink-0 text-mint" />
                  {tokens}
                </div>
              </div>

              {name === "FREE" ? (
                <span className="inline-flex rounded-lg border border-mint/20 bg-mint/10 px-3 py-2 text-xs font-medium text-mint">
                  Included
                </span>
              ) : (
                <p className="rounded-xl border border-line/60 bg-navy/40 p-3 text-xs leading-5 text-muted">
                  Plan assignment is managed by an administrator. Payments are
                  not enabled.
                </p>
              )}
            </div>
          )
        })}
      </section>
    </div>
  )
}
