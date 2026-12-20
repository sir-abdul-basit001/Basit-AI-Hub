import { Outlet, useNavigate } from "react-router-dom"
import { LogOut } from "lucide-react"
import Sidebar from "../components/Sidebar"
import { useAuth } from "../context/AuthContext"

export default function AppLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const signOut = async () => {
    await logout()
    navigate("/")
  }

  return (
    <div className="app-shell min-h-screen">
      <Sidebar />

      <main className="main-area min-w-0">
        <header className="topbar sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-line/70 bg-ink/75 px-4 backdrop-blur-2xl sm:px-7 lg:px-9">
          <div className="topbar-mobile-brand flex items-center gap-3 font-display text-sm font-bold tracking-[0.16em] text-white lg:hidden">
            <span className="brand-mark flex h-9 w-9 items-center justify-center rounded-xl border border-cyan/30 bg-cyan/10 text-lg text-cyan shadow-glow">
              B
            </span>
            <span>
              BASIT <span className="text-cyan">AI HUB</span>
            </span>
          </div>

          <div className="hidden lg:block">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              AI workspace
            </p>
            <p className="mt-1 text-sm text-slate-300">
              Your personal creative studio
            </p>
          </div>

          <div className="topbar-right flex items-center gap-3 rounded-2xl border border-line/70 bg-panel/60 px-3 py-2 backdrop-blur-xl sm:gap-4 sm:px-4">
            <span className="online-dot h-2 w-2 rounded-full bg-mint shadow-[0_0_12px_rgba(124,235,208,0.8)]" />

            <span className="max-w-[120px] truncate text-sm font-medium text-slate-200 sm:max-w-[180px]">
              {user?.name}
            </span>

            <span className="h-6 w-px bg-line" />

            <button
              className="icon-button flex h-9 w-9 items-center justify-center rounded-xl text-muted transition hover:bg-red-400/10 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300/50"
              onClick={signOut}
              title="Log out"
              aria-label="Log out"
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>

        <div className="page-wrap mx-auto w-full max-w-[1600px] px-4 py-7 sm:px-7 sm:py-9 lg:px-9">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
