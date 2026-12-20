import { useState } from "react"
import { NavLink, Outlet } from "react-router-dom"
import {
  LayoutDashboard,
  Sparkles,
  History,
  UserRound,
  Settings,
  CreditCard,
  Menu,
  X,
  LogOut,
  ChevronRight,
} from "lucide-react"

import Brand from "./Brand.jsx"
import { useAuth } from "../context/AuthContext.jsx"

const links = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    to: "/tools",
    label: "AI Tools",
    icon: Sparkles,
  },
  {
    to: "/history",
    label: "History",
    icon: History,
  },
  {
    to: "/profile",
    label: "Profile",
    icon: UserRound,
  },
  {
    to: "/settings",
    label: "Settings",
    icon: Settings,
  },
  {
    to: "/pricing",
    label: "Pricing",
    icon: CreditCard,
  },
]

export default function Layout({ children }) {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)

  const closeMenu = () => setOpen(false)

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-ink text-slate-200">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-cyan/10 blur-[120px]" />
        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-electric/10 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-mint/5 blur-[120px]" />
      </div>

      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-ink/75 px-4 py-3 backdrop-blur-2xl lg:hidden">
        <Brand to="/dashboard" />

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-mint/30 hover:text-mint"
        >
          <Menu size={21} />
        </button>
      </header>

      {open && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMenu}
          className="fixed inset-0 z-40 cursor-default bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-white/10 bg-[#091B29]/90 p-5 shadow-2xl backdrop-blur-2xl transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-10 mt-1 px-1">
          <Brand to="/dashboard" />
        </div>

        <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
          Workspace
        </div>

        <nav
          aria-label="Main navigation"
          className="flex flex-1 flex-col gap-1.5"
        >
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={closeMenu}
              className={({ isActive }) =>
                `group flex items-center justify-between rounded-xl border px-3.5 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "border-mint/20 bg-mint/10 text-mint shadow-glow"
                    : "border-transparent text-slate-400 hover:border-white/10 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-3">
                    <Icon size={18} strokeWidth={1.8} />
                    {label}
                  </span>

                  {isActive && <ChevronRight size={15} className="text-mint" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.035] p-3.5 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-mint/20 bg-mint/10 font-display font-bold text-mint">
              {user?.name?.[0]?.toUpperCase() || "U"}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {user?.name}
              </p>
              <p className="mt-0.5 text-[10px] uppercase tracking-wider text-slate-500">
                {user?.subscriptionPlan} Plan
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={logout}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-rose-400/15 bg-rose-400/5 px-3 py-2.5 text-xs font-semibold text-rose-300 transition hover:border-rose-400/30 hover:bg-rose-400/10"
          >
            <LogOut size={15} />
            Log out
          </button>
        </div>
      </aside>

      <main className="relative min-h-screen lg:ml-[270px]">
        <div className="mx-auto min-h-screen w-full max-w-[1500px] px-4 py-6 sm:px-6 lg:px-10 lg:py-9">
          {children ?? <Outlet />}
        </div>
      </main>
    </div>
  )
}
