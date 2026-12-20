import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Activity, ArrowUpRight, Clock3, Sparkles } from "lucide-react"
import api, { getError } from "../api/client.js"
import { useAuth } from "../context/AuthContext.jsx"
import { TOOLS, toolName } from "../config/tools.js"
import ToolCard from "../components/ToolCard.jsx"
import UsageBar from "../components/UsageBar.jsx"
import Spinner from "../components/Spinner.jsx"

const lastSevenDays = (rows = []) => {
  const safeRows = Array.isArray(rows) ? rows : []

  const byDate = Object.fromEntries(
    safeRows.map((row) => [row.date, row.requestCount ?? 0]),
  )

  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(Date.now() - (6 - i) * 86400000)
      .toISOString()
      .slice(0, 10)

    return {
      date,
      count: byDate[date] ?? 0,
    }
  })
}

export default function Dashboard() {
  const { user } = useAuth()

  const [usage, setUsage] = useState(null)
  const [recent, setRecent] = useState([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    const loadDashboard = async () => {
      try {
        setLoading(true)
        setError("")

        const [usageResponse, historyResponse] = await Promise.all([
          api.get("/usage"),
          api.get("/ai/history", {
            params: { limit: 5 },
          }),
        ])

        if (!active) return

        const usageData = usageResponse.data?.data ?? {}

        setUsage({
          ...usageData,
          last7Days: Array.isArray(usageData.last7Days)
            ? usageData.last7Days
            : [],
          today: usageData.today ?? {
            requestCount: 0,
            requestLimit: 0,
            tokenUsage: 0,
            tokenLimit: 0,
          },
        })

        const historyData = historyResponse.data?.data ?? {}

        setRecent(Array.isArray(historyData.items) ? historyData.items : [])
      } catch (err) {
        if (active) {
          setError(getError(err))
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadDashboard()

    return () => {
      active = false
    }
  }, [])

  const days = lastSevenDays(usage?.last7Days)
  const max = Math.max(1, ...days.map((day) => day.count))
  const today = usage?.today

  return (
    <div className="space-y-9">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow text-xs font-semibold tracking-[0.2em] text-cyan">
            YOUR WORKSPACE
          </p>

          <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Welcome back, {user?.name?.split(" ")[0] || "User"}
          </h1>

          <p className="muted mt-2 text-sm">
            Pick a tool or review your recent work.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-mint/20 bg-mint/5 px-3 py-2 text-xs text-mint">
          <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_10px_rgba(124,235,208,0.8)]" />
          Workspace ready
        </div>
      </section>

      {error && <div className="alert-error">{error}</div>}

      {loading && <Spinner />}

      {!loading && usage && (
        <div className="grid gap-4 xl:grid-cols-3">
          <div className="card space-y-6 rounded-2xl border border-line/70 bg-panel/65 p-5 shadow-glass backdrop-blur-xl sm:p-6 xl:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan">
                  Usage overview
                </p>
                <h2 className="mt-1 font-display text-lg font-semibold text-white">
                  Today's usage
                </h2>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                <Activity size={19} />
              </div>
            </div>

            <div className="space-y-5">
              <UsageBar
                label="Requests"
                used={today.requestCount}
                limit={today.requestLimit}
              />

              <UsageBar
                label="Tokens"
                used={today.tokenUsage}
                limit={today.tokenLimit}
              />
            </div>

            <div className="rounded-xl border border-line/60 bg-navy/40 p-3">
              <p className="muted text-xs">Limits reset at midnight UTC.</p>
            </div>

            <div>
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-medium text-slate-200">
                  Last 7 days
                </p>
                <span className="text-xs text-muted">Daily requests</span>
              </div>

              <div className="flex h-28 items-end gap-2 sm:gap-3">
                {days.map((day) => (
                  <div
                    key={day.date}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <div className="flex h-full w-full items-end overflow-hidden rounded-t-lg bg-navy/60">
                      <div
                        className="w-full rounded-t-md bg-gradient-to-t from-ocean via-electric to-cyan transition-all duration-500"
                        style={{
                          height: `${(day.count / max) * 100}%`,
                          minHeight: day.count ? 4 : 2,
                          opacity: day.count ? 1 : 0.25,
                        }}
                        title={`${day.date}: ${day.count} requests`}
                      />
                    </div>

                    <span className="text-[10px] text-muted">
                      {day.date.slice(8)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
            <div className="card rounded-2xl border border-line/70 bg-panel/65 p-5 shadow-glass backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint/10 text-mint">
                  <Sparkles size={19} />
                </div>

                <span className="text-xs text-muted">Current plan</span>
              </div>

              <p className="mt-5 text-xs uppercase tracking-[0.15em] text-muted">
                Subscription
              </p>

              <p className="mt-1 font-display text-2xl font-bold capitalize text-cyan">
                {usage.plan || user?.plan || "FREE"}
              </p>

              <Link
                to="/pricing"
                className="btn-ghost mt-5 flex w-full items-center justify-center gap-2"
              >
                View plans <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="card rounded-2xl border border-line/70 bg-panel/65 p-5 shadow-glass backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                  <Clock3 size={19} />
                </div>

                <span className="text-xs text-muted">Personal details</span>
              </div>

              <p className="mt-5 text-xs uppercase tracking-[0.15em] text-muted">
                Account
              </p>

              <p className="mt-1 truncate text-sm font-medium text-white">
                {user?.email || "No email available"}
              </p>

              <div className="mt-5 flex gap-2">
                <Link to="/profile" className="btn-ghost flex-1 text-center">
                  Profile
                </Link>

                <Link to="/settings" className="btn-ghost flex-1 text-center">
                  Settings
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
              Explore
            </p>
            <h2 className="mt-1 font-display text-xl font-semibold text-white">
              AI tools
            </h2>
          </div>

          <span className="text-xs text-muted">{TOOLS.length} tools</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {TOOLS.map((tool) => (
            <ToolCard key={tool.key} tool={tool} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
              Your activity
            </p>
            <h2 className="mt-1 font-display text-xl font-semibold text-white">
              Recent generations
            </h2>
          </div>

          <Link
            to="/history"
            className="flex items-center gap-1 text-sm font-medium text-cyan transition hover:text-mint"
          >
            View all <ArrowUpRight size={16} />
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="card rounded-2xl border border-line/70 bg-panel/55 px-5 py-10 text-center backdrop-blur-xl">
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
              <Clock3 size={20} />
            </div>

            <p className="text-sm font-medium text-slate-200">
              No generations yet
            </p>

            <p className="muted mt-1 text-sm">
              Run a tool and your results will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {recent.map((generation) => (
              <Link
                key={generation.id}
                to="/history"
                className="card group block rounded-2xl border border-line/70 bg-panel/55 p-4 transition duration-300 hover:border-cyan/35 hover:bg-panel-light/60"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-white">
                    {toolName(generation.toolName)}
                  </p>

                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan"
                  />
                </div>

                <p className="muted mt-2 truncate text-sm">
                  {generation.output}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
