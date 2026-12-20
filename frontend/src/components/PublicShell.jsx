import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import Brand from "./Brand.jsx"
import { useAuth } from "../context/AuthContext.jsx"

export default function PublicShell({ children }) {
  const { user } = useAuth()

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-ink text-slate-200">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-mint/10 blur-[130px]" />
        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-electric/10 blur-[130px]" />
      </div>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-ink/70 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Brand />

          <nav
            aria-label="Public navigation"
            className="flex items-center gap-2 sm:gap-5"
          >
            <Link
              to="/pricing"
              className="rounded-lg px-3 py-2 text-xs font-medium text-slate-400 transition hover:text-mint sm:text-sm"
            >
              Pricing
            </Link>

            {user ? (
              <Link to="/dashboard" className="btn-primary">
                Dashboard <ArrowRight size={15} />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-lg px-2 py-2 text-xs font-medium text-slate-300 transition hover:text-mint sm:px-3 sm:text-sm"
                >
                  Log in
                </Link>

                <Link
                  to="/register"
                  className="btn-primary px-3 py-2.5 sm:px-5"
                >
                  Get started <ArrowRight size={15} />
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="relative flex-1">{children}</main>

      <footer className="relative border-t border-white/10 bg-white/[0.015] px-4 py-7 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
          <Brand />

          <p>© {new Date().getFullYear()} Basit AI Hub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
