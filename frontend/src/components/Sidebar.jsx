import { NavLink } from "react-router-dom"
import {
  LayoutDashboard,
  History,
  Library,
  CreditCard,
  Settings,
  Shield,
  Sparkles,
  ChevronRight,
} from "lucide-react"

import { useAuth } from "../context/AuthContext"

const links = [
  ["Dashboard", "/dashboard", LayoutDashboard],
  ["AI History", "/history", History],
  ["Prompt Library", "/prompts", Library],
  ["Plans & Usage", "/plans", CreditCard],
  ["Settings", "/settings", Settings],
]

export default function Sidebar() {
  const { user } = useAuth()

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-[270px] flex-col border-r border-white/10 bg-[#091B29]/90 p-5 shadow-2xl backdrop-blur-2xl">
      <div className="mb-10 flex items-center gap-3 px-2">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-mint/30 bg-mint/10 font-display text-xl font-bold text-mint shadow-glow">
          B
        </span>

        <span className="font-display text-sm font-bold tracking-wider text-white">
          BASIT <span className="text-mint">AI HUB</span>
        </span>
      </div>

      <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
        Workspace
      </div>

      <nav
        aria-label="Sidebar navigation"
        className="flex flex-1 flex-col gap-1.5"
      >
        {links.map(([label, to, Icon]) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `group flex items-center justify-between rounded-xl border px-3.5 py-3 text-sm font-medium transition ${
                isActive
                  ? "border-mint/20 bg-mint/10 text-mint shadow-glow"
                  : "border-transparent text-slate-400 hover:border-white/10 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className="flex items-center gap-3">
                  <Icon size={18} />
                  {label}
                </span>

                {isActive && <ChevronRight size={15} />}
              </>
            )}
          </NavLink>
        ))}

        {user?.role === "admin" && (
          <>
            <div className="mb-2 mt-7 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
              Administration
            </div>

            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl border px-3.5 py-3 text-sm font-medium transition ${
                  isActive
                    ? "border-mint/20 bg-mint/10 text-mint"
                    : "border-transparent text-slate-400 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <Shield size={18} />
              Admin console
            </NavLink>
          </>
        )}
      </nav>

      <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-3.5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint/10 font-bold text-mint">
            {user?.name?.[0]?.toUpperCase() || "U"}
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {user?.name}
            </p>

            <p className="mt-1 text-[10px] uppercase tracking-widest text-slate-500">
              {user?.plan} Plan
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}
