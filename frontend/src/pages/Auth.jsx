import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react"
import { useAuth } from "../context/AuthContext"

export default function Auth({ mode = "login" }) {
  const isRegister = mode === "register"

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  })
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const { login, register } = useAuth()
  const navigate = useNavigate()

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError("")

    try {
      if (isRegister) await register(form)
      else await login({ email: form.email, password: form.password })

      navigate("/dashboard")
    } catch (err) {
      setError(
        err.response?.data?.error?.message || "Unable to complete sign in.",
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth-page relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-12">
      <div className="pointer-events-none absolute left-[-10rem] top-[-10rem] h-[28rem] w-[28rem] rounded-full bg-cyan/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-10rem] right-[-10rem] h-[28rem] w-[28rem] rounded-full bg-mint/10 blur-[120px]" />

      <div className="relative z-10 w-full max-w-md">
        <Link
          to="/"
          className="brand mb-7 flex items-center justify-center gap-3 font-display text-sm font-bold tracking-[0.15em] text-white"
        >
          <span className="brand-mark flex h-11 w-11 items-center justify-center rounded-xl border border-cyan/30 bg-cyan/10 text-xl text-cyan shadow-glow">
            B
          </span>

          <span>
            BASIT <b className="text-cyan">AI HUB</b>
          </span>
        </Link>

        <form
          className="auth-card space-y-5 rounded-3xl border border-line/80 bg-panel/75 p-6 shadow-glass backdrop-blur-2xl sm:p-8"
          onSubmit={submit}
        >
          <div>
            <p className="eyebrow text-xs font-semibold tracking-[0.2em] text-cyan">
              {isRegister ? "CREATE YOUR WORKSPACE" : "WELCOME BACK"}
            </p>

            <h1 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              {isRegister ? "Create your account" : "Sign in"}
            </h1>

            <p className="muted mt-2 text-sm">
              {isRegister
                ? "Start with the free plan."
                : "Continue to your AI workspace."}
            </p>
          </div>

          {isRegister && (
            <label className="block">
              <span className="label">Full name</span>

              <div className="relative">
                <UserRound
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                />

                <input
                  name="name"
                  className="input w-full pl-10"
                  value={form.name}
                  onChange={update}
                  minLength="2"
                  maxLength="80"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                />
              </div>
            </label>
          )}

          <label className="block">
            <span className="label">Email address</span>

            <div className="relative">
              <Mail
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
              />

              <input
                name="email"
                type="email"
                className="input w-full pl-10"
                value={form.email}
                onChange={update}
                required
                autoComplete="email"
                placeholder="you@example.com"
              />
            </div>
          </label>

          <label className="block">
            <span className="label">Password</span>

            <div className="relative">
              <LockKeyhole
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
              />

              <input
                name="password"
                type={showPassword ? "text" : "password"}
                className="input w-full pl-10 pr-12"
                value={form.password}
                onChange={update}
                minLength={isRegister ? 10 : 1}
                required
                autoComplete={isRegister ? "new-password" : "current-password"}
                placeholder="Enter your password"
              />

              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-xl text-muted transition hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan/60"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>

          {isRegister && (
            <small className="muted block text-xs">
              Use at least 10 characters with uppercase, lowercase and a number.
            </small>
          )}

          {error && (
            <div className="error-box rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200">
              {error}
            </div>
          )}

          <button
            className="btn btn-primary btn-full w-full"
            disabled={busy}
            type="submit"
          >
            {busy
              ? "Please wait..."
              : isRegister
                ? "Create account"
                : "Sign in"}
          </button>

          <div className="auth-switch text-center text-sm text-muted">
            {isRegister ? "Already have an account?" : "New to BASIT AI HUB?"}{" "}
            <Link
              className="font-semibold text-cyan transition hover:text-mint hover:underline"
              to={isRegister ? "/login" : "/register"}
            >
              {isRegister ? "Sign in" : "Create account"}
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
