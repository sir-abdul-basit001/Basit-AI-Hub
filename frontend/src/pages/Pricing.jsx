import { Link } from "react-router-dom"
import { Check, Crown, Sparkles, Zap } from "lucide-react"
import { useAuth } from "../context/AuthContext.jsx"

const PLANS = [
  {
    id: "free",
    name: "Free",
    requests: "10",
    tokens: "30,000",
    note: "For trying the tools.",
    icon: Sparkles,
    color: "text-slate-300",
    bg: "bg-slate-400/10",
  },
  {
    id: "pro",
    name: "Pro",
    requests: "200",
    tokens: "600,000",
    note: "For daily use.",
    icon: Zap,
    color: "text-cyan",
    bg: "bg-cyan/10",
  },
  {
    id: "business",
    name: "Business",
    requests: "1,000",
    tokens: "3,000,000",
    note: "For teams and heavy use.",
    icon: Crown,
    color: "text-mint",
    bg: "bg-mint/10",
  },
]

export default function Pricing() {
  const { user } = useAuth()

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="mb-12 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
          SIMPLE AND CLEAR
        </p>

        <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
          Plans that fit your workflow
        </h1>

        <p className="muted mx-auto mt-4 max-w-2xl text-sm leading-7">
          All plans include all seven tools and saved history. Limits reset
          every day at midnight UTC.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {PLANS.map((p) => {
          const current = user?.subscriptionPlan === p.id
          const Icon = p.icon

          return (
            <div
              key={p.id}
              className={`card relative flex flex-col overflow-hidden rounded-2xl border p-6 shadow-glass backdrop-blur-xl transition duration-300 hover:-translate-y-1 ${
                current
                  ? "border-cyan/50 bg-panel-light/75 shadow-glow"
                  : "border-line/70 bg-panel/60 hover:border-cyan/30"
              }`}
            >
              {current && (
                <div className="absolute right-0 top-0 rounded-bl-xl bg-cyan/15 px-4 py-2 text-[10px] font-bold tracking-wider text-cyan">
                  YOUR PLAN
                </div>
              )}

              <div
                className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${p.bg} ${p.color}`}
              >
                <Icon size={22} />
              </div>

              <h2 className="font-display text-xl font-bold text-white">
                {p.name}
              </h2>

              <p className="muted mt-2 text-sm">{p.note}</p>

              <div className="my-6 h-px bg-line/70" />

              <ul className="mb-7 flex-1 space-y-4 text-sm text-slate-300">
                <li className="flex items-center gap-3">
                  <Check size={17} className="shrink-0 text-mint" />
                  {p.requests} requests per day
                </li>

                <li className="flex items-center gap-3">
                  <Check size={17} className="shrink-0 text-mint" />
                  {p.tokens} tokens per day
                </li>

                <li className="flex items-center gap-3">
                  <Check size={17} className="shrink-0 text-mint" />7 AI tools
                </li>

                <li className="flex items-center gap-3">
                  <Check size={17} className="shrink-0 text-mint" />
                  Generation history
                </li>
              </ul>

              {current ? (
                <span className="btn-ghost cursor-default text-center">
                  Your plan
                </span>
              ) : p.id === "free" ? (
                <Link
                  to={user ? "/dashboard" : "/register"}
                  className="btn-primary text-center"
                >
                  {user ? "Go to dashboard" : "Get started"}
                </Link>
              ) : (
                <button className="btn-ghost w-full" disabled>
                  Paid plans coming soon
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
