import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import Brand from "./Brand.jsx"
import { useAuth } from "../context/AuthContext.jsx"

export default function PublicShell({ children }) {
  const { user } = useAuth()

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-ink text-slate-200">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-ink">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Brand />

          <nav
            aria-label="Public navigation"
            className="flex items-center gap-2 sm:gap-5"
          >
            <Link
              to="/pricing"
              className="rounded-lg px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:text-mint sm:text-sm"
            >
              Pricing
            </Link>

            {user ? (
              <Link
                to="/dashboard"
                className="btn-primary inline-flex items-center gap-2"
              >
                Dashboard
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-lg px-2 py-2 text-xs font-medium text-slate-300 transition-colors hover:text-mint sm:px-3 sm:text-sm"
                >
                  Log in
                </Link>

                <Link
                  to="/register"
                  className="btn-primary inline-flex items-center gap-2 px-3 py-2.5 sm:px-5"
                >
                  Get started
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="relative flex-1">{children}</main>

      <footer className="relative border-t border-white/10 bg-white/[0.015] px-4 py-7">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <Brand />

          <p>© {new Date().getFullYear()} Basit AI Hub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
