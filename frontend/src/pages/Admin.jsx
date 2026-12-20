import { useEffect, useState } from "react"
import { Search, ShieldCheck, Users, Activity, Coins } from "lucide-react"
import api from "../services/api"

export default function Admin() {
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [q, setQ] = useState("")

  const load = () =>
    Promise.all([
      api.get("/admin/stats").then((r) => setStats(r.data)),
      api
        .get(`/admin/users?q=${encodeURIComponent(q)}`)
        .then((r) => setUsers(r.data.users)),
    ])

  useEffect(() => {
    load()
  }, [])

  const update = async (id, body) => {
    await api.patch(`/admin/users/${id}`, body)
    load()
  }

  const statCards = [
    {
      label: "Total users",
      value: stats?.users,
      icon: Users,
      color: "text-cyan",
      bg: "bg-cyan/10",
    },
    {
      label: "Active users",
      value: stats?.active,
      icon: Activity,
      color: "text-mint",
      bg: "bg-mint/10",
    },
    {
      label: "AI generations",
      value: stats?.requests,
      icon: ShieldCheck,
      color: "text-sky-300",
      bg: "bg-sky-400/10",
    },
    {
      label: "Tokens recorded",
      value: stats?.tokens?.toLocaleString(),
      icon: Coins,
      color: "text-teal-200",
      bg: "bg-teal-300/10",
    },
  ]

  return (
    <div className="space-y-8">
      <section className="page-heading">
        <p className="eyebrow text-xs font-semibold tracking-[0.22em] text-cyan">
          CONTROL CENTER
        </p>

        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Admin dashboard
        </h1>

        <p className="muted mt-2 text-sm">
          Platform overview and account management.
        </p>
      </section>

      <section className="stats-grid grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map(({ label, value, icon: Icon, color, bg }) => (
          <div
            className="stat-card group rounded-2xl border border-line/70 bg-panel/65 p-5 shadow-glass backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan/30 hover:bg-panel-light/70"
            key={label}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">{label}</span>

              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${bg} ${color}`}
              >
                <Icon size={19} />
              </span>
            </div>

            <strong className="mt-5 block font-display text-3xl font-bold tracking-tight text-white">
              {value ?? "..."}
            </strong>
          </div>
        ))}
      </section>

      <section className="panel overflow-hidden rounded-2xl border border-line/70 bg-panel/65 shadow-glass backdrop-blur-xl">
        <div className="history-toolbar flex flex-col gap-4 border-b border-line/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="font-display text-lg font-semibold text-white">
              User management
            </h2>
            <p className="mt-1 text-sm text-muted">
              Manage account plans and access.
            </p>
          </div>

          <div className="search-box relative w-full sm:max-w-xs">
            <Search
              size={17}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              placeholder="Search name or email"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && load()}
              className="input w-full pl-10"
            />
          </div>
        </div>

        <div className="divide-y divide-line/60">
          {users.map((u) => (
            <div
              className="history-row admin-user flex flex-col gap-4 p-5 transition hover:bg-white/[0.025] sm:flex-row sm:items-center sm:justify-between sm:px-6"
              key={u._id}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan/20 bg-cyan/10 font-display font-bold text-cyan">
                  {u.name?.charAt(0)?.toUpperCase()}
                </div>

                <div className="min-w-0">
                  <b className="block truncate text-sm font-semibold text-white">
                    {u.name}
                  </b>

                  <small className="mt-1 block truncate text-xs text-muted">
                    {u.email} · {u.role}
                  </small>
                </div>
              </div>

              <div className="admin-actions flex flex-wrap items-center gap-2">
                <select
                  value={u.plan}
                  onChange={(e) => update(u._id, { plan: e.target.value })}
                  className="input min-w-[120px]"
                  aria-label={`Plan for ${u.name}`}
                >
                  <option>FREE</option>
                  <option>PRO</option>
                  <option>BUSINESS</option>
                </select>

                <button
                  className="btn btn-ghost"
                  onClick={() => update(u._id, { isActive: !u.isActive })}
                >
                  {u.isActive ? "Suspend" : "Reactivate"}
                </button>
              </div>
            </div>
          ))}

          {users.length === 0 && (
            <div className="px-5 py-12 text-center">
              <Users className="mx-auto mb-3 text-muted" size={28} />
              <p className="text-sm text-muted">No users found.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
