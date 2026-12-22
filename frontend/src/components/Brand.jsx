import { Link } from "react-router-dom"

export default function Brand({ to = "/" }) {
  return (
    <Link
      to={to}
      aria-label="Basit AI Hub home"
      className="group flex w-fit shrink-0 items-center gap-3"
    >
      <span
        aria-hidden="true"
        className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-mint/30 bg-mint/10 text-mint transition-colors duration-200 group-hover:border-mint/60 group-hover:bg-mint/15"
      >
        <span className="font-display text-xl font-bold">B</span>
      </span>

      <span className="whitespace-nowrap font-display text-sm font-bold tracking-[0.12em] text-white sm:text-base">
        BASIT <span className="text-mint">AI HUB</span>
      </span>
    </Link>
  )
}
