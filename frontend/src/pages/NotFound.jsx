import { Link } from "react-router-dom"
import { ArrowLeft, Compass } from "lucide-react"

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/10 blur-[120px]" />

      <div className="relative z-10">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan shadow-glass">
          <Compass size={30} />
        </div>

        <p className="text-xs font-semibold tracking-[0.25em] text-cyan">
          PAGE NOT FOUND
        </p>

        <h1 className="mt-3 font-display text-7xl font-bold tracking-tight text-white sm:text-8xl">
          404
        </h1>

        <p className="muted mb-7 mt-4 text-sm">That page does not exist.</p>

        <Link
          to="/"
          className="btn-primary inline-flex items-center gap-2 px-6"
        >
          <ArrowLeft size={17} />
          Go home
        </Link>
      </div>
    </div>
  )
}
