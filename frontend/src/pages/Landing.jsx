import { Link } from "react-router-dom"
import { ArrowRight, Sparkles, ShieldCheck, History } from "lucide-react"

import PublicShell from "../components/PublicShell.jsx"
import { TOOLS } from "../config/tools.js"
import Hero from "../assets/BasitAiHub.png"

export default function Landing() {
  return (
    <PublicShell>
      <section className="relative overflow-hidden px-4 pb-16 pt-8 sm:pt-12">
        <div className="pointer-events-none absolute left-1/2 top-20 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan/10 blur-[130px]" />

        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-2xl border border-line/70 bg-panel shadow-glass sm:rounded-3xl">
            <img
              src={Hero}
              alt="Basit AI Hub futuristic artificial intelligence technology banner"
              fetchPriority="high"
              className="block h-auto w-full object-cover"
            />
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/register"
              className="btn-primary inline-flex items-center gap-2 px-6 py-3"
            >
              Get Started Free
              <ArrowRight size={17} />
            </Link>

            <Link to="/pricing" className="btn-ghost px-6 py-3">
              Explore Plans
            </Link>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-line/60 bg-panel/50 p-5 backdrop-blur-xl">
              <Sparkles size={20} className="text-cyan" />

              <h3 className="mt-4 text-sm font-semibold text-white">
                AI-Powered Tools
              </h3>

              <p className="muted mt-2 text-sm leading-6">
                Powerful AI tools for everyday productivity and creativity.
              </p>
            </div>

            <div className="rounded-2xl border border-line/60 bg-panel/50 p-5 backdrop-blur-xl">
              <History size={20} className="text-mint" />

              <h3 className="mt-4 text-sm font-semibold text-white">
                Saved History
              </h3>

              <p className="muted mt-2 text-sm leading-6">
                Access and manage your previous AI generations.
              </p>
            </div>

            <div className="rounded-2xl border border-line/60 bg-panel/50 p-5 backdrop-blur-xl">
              <ShieldCheck size={20} className="text-sky-300" />

              <h3 className="mt-4 text-sm font-semibold text-white">
                Secure Accounts
              </h3>

              <p className="muted mt-2 text-sm leading-6">
                Manage your account, usage, and subscription plans.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
            Built for your workflow
          </p>

          <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
            Explore AI Tools
          </h2>

          <p className="muted mx-auto mt-3 max-w-xl text-sm leading-6">
            Everything you need for writing, development, planning, and creative
            work in one place.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool) => (
            <div
              key={tool.key}
              className="card group rounded-2xl border border-line/70 bg-panel/55 p-5 shadow-glass backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan/35 hover:bg-panel-light/60"
            >
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan/20 bg-cyan/10 font-display text-lg font-bold text-cyan transition group-hover:border-mint/30 group-hover:bg-mint/10 group-hover:text-mint">
                {tool.name[0]}
              </span>

              <h3 className="font-display font-semibold text-white">
                {tool.name}
              </h3>

              <p className="muted mt-2 text-sm leading-6">{tool.description}</p>
            </div>
          ))}
        </div>
      </section>
    </PublicShell>
  )
}
