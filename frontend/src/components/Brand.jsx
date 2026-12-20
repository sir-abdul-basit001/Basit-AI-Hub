import { Link } from "react-router-dom"
import { Sparkles } from "lucide-react"

export default function Brand({ to = "/" }) {
  return (
    <Link
      to={to}
      aria-label="Basit AI Hub home"
      className="group flex w-fit items-center gap-3"
    >
      <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-mint/30 bg-mint/10 text-mint shadow-glow transition duration-300 group-hover:border-mint/60 group-hover:bg-mint/15">
        <span className="font-display text-xl font-bold">B</span>
        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-mint/30 blur-sm" />
      </span>

      <span className="font-display text-sm font-bold tracking-[0.12em] text-white sm:text-base">
        BASIT <span className="text-mint">AI HUB</span>
      </span>
    </Link>
  )
}
