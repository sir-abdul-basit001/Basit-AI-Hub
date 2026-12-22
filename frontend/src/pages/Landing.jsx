import { Link } from "react-router-dom"
import { ArrowRight, Sparkles, ShieldCheck, History } from "lucide-react"

import PublicShell from "../components/PublicShell.jsx"
import { TOOLS } from "../config/tools.js"

import HeroDesktop from "../assets/BasitAiHub-1600.webp"
import HeroTablet from "../assets/BasitAiHub-960.webp"
import HeroMobile from "../assets/BasitAiHub-640.webp"

const features = [
  {
    title: "AI-Powered Tools",
    description: "Powerful AI tools for everyday productivity and creativity.",
    icon: Sparkles,
    iconClass: "text-cyan",
  },
  {
    title: "Saved History",
    description: "Access and manage your previous AI generations.",
    icon: History,
    iconClass: "text-mint",
  },
  {
    title: "Secure Accounts",
    description: "Manage your account, usage, and subscription plans.",
    icon: ShieldCheck,
    iconClass: "text-sky-300",
  },
]

export default function Landing() {
  return (
    <PublicShell>
      <section className="relative overflow-hidden px-4 pb-16 pt-8 sm:pt-12">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-2xl border border-line/70 bg-panel sm:rounded-3xl">
            <picture className="block">
              <source
                media="(max-width: 640px)"
                srcSet={HeroMobile}
                type="image/webp"
              />

              <source
                media="(max-width: 1024px)"
                srcSet={HeroTablet}
                type="image/webp"
              />

              <img
                src={HeroDesktop}
                alt="Basit AI Hub - Your Complete AI Technology Hub"
                width={1600}
                height={900}
                loading="eager"
                fetchPriority="high"
                className="block h-auto w-full"
              />
            </picture>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/register"
              className="btn-primary inline-flex items-center gap-2 px-6 py-3"
            >
              Get Started Free
              <ArrowRight size={17} aria-hidden="true" />
            </Link>

            <Link to="/pricing" className="btn-ghost px-6 py-3">
              Explore Plans
            </Link>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
            {features.map((feature) => {
              const FeatureIcon = feature.icon

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-line/60 bg-panel/50 p-5"
                >
                  <FeatureIcon
                    size={20}
                    className={feature.iconClass}
                    aria-hidden="true"
                  />

                  <h3 className="mt-4 text-sm font-semibold text-white">
                    {feature.title}
                  </h3>

                  <p className="muted mt-2 text-sm leading-6">
                    {feature.description}
                  </p>
                </div>
              )
            })}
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
            <article
              key={tool.key}
              className="card group rounded-2xl border border-line/70 bg-panel/55 p-5 transition-colors duration-200 hover:border-cyan/35 hover:bg-panel-light/60"
            >
              <span
                aria-hidden="true"
                className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan/20 bg-cyan/10 font-display text-lg font-bold text-cyan"
              >
                {tool.name[0]}
              </span>

              <h3 className="font-display font-semibold text-white">
                {tool.name}
              </h3>

              <p className="muted mt-2 text-sm leading-6">{tool.description}</p>
            </article>
          ))}
        </div>
      </section>
    </PublicShell>
  )
}
