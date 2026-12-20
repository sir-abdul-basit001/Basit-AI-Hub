import { useEffect, useRef, useState } from "react"
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom"
import { Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react"
import { GoogleLogin } from "@react-oauth/google"
import { useAuth } from "../context/AuthContext.jsx"
import { getError } from "../api/client.js"

function GoogleAuthButton({ onSuccess, onError, text, disabled }) {
  const wrapRef = useRef(null)
  const [scaleX, setScaleX] = useState(1)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const update = () => setScaleX(el.offsetWidth / 400)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={wrapRef}
      className="group relative h-[58px] w-full overflow-hidden rounded-xl focus-within:ring-2 focus-within:ring-cyan"
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-3 rounded-xl border border-line bg-white/[0.04] text-base font-semibold text-white transition group-hover:border-cyan/50 group-hover:bg-white/[0.08]">
        <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
          <path
            fill="#EA4335"
            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
          />
          <path
            fill="#4285F4"
            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
          />
          <path
            fill="#FBBC05"
            d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
          />
          <path
            fill="#34A853"
            d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
          />
        </svg>
        {text}
      </div>

      <div
        className={`absolute left-0 top-0 origin-top-left opacity-[0.01] ${
          disabled ? "pointer-events-none" : ""
        }`}
        style={{ transform: `scale(${scaleX}, 1.45)` }}
      >
        <GoogleLogin
          onSuccess={onSuccess}
          onError={onError}
          size="large"
          width="400"
          locale="en"
        />
      </div>
    </div>
  )
}

export default function AuthForm({ mode }) {
  const isLogin = mode === "login"
  const { user, login, register, googleLogin } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  })

  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  if (user) return <Navigate to="/dashboard" replace />

  const set = (e) => {
    setForm((f) => ({
      ...f,
      [e.target.name]: e.target.value,
    }))
  }

  const redirect = () => {
    navigate(location.state?.from?.pathname || "/dashboard", {
      replace: true,
    })
  }

  const submit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      if (isLogin) {
        await login(form.email, form.password)
      } else {
        await register(form.name, form.email, form.password)
      }

      redirect()
    } catch (err) {
      setError(getError(err))
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSuccess = async (response) => {
    if (!response.credential) {
      setError("Google did not return a valid credential.")
      return
    }

    setError("")
    setLoading(true)

    try {
      await googleLogin(response.credential)
      redirect()
    } catch (err) {
      setError(getError(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0b2027] px-4 py-10 sm:px-6">
      <div className="pointer-events-none absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-cyan/10 blur-[130px]" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-mint/10 blur-[140px]" />

      <form
        onSubmit={submit}
        className="relative z-10 w-full max-w-xl space-y-7 rounded-[30px] border border-line/80 bg-[#0d222b]/90 px-6 py-9 shadow-glass backdrop-blur-2xl sm:px-10 sm:py-11"
      >
        <div>
          <p className="eyebrow text-xs font-semibold tracking-[0.22em] text-mint">
            {isLogin ? "WELCOME BACK" : "GET STARTED"}
          </p>

          <h1 className="mt-5 font-display text-3xl font-bold leading-tight text-white sm:text-[38px]">
            {isLogin ? "Welcome back" : "Create your account"}
          </h1>

          <p className="muted mt-3 text-base leading-7">
            {isLogin
              ? "Sign in to continue to your AI workspace."
              : "Create your account and start using your AI tools."}
          </p>
        </div>

        {!isLogin && (
          <div>
            <label
              htmlFor="name"
              className="label mb-3 block text-sm font-semibold"
            >
              Name
            </label>

            <div className="relative">
              <UserRound
                size={19}
                strokeWidth={1.8}
                className="pointer-events-none absolute left-5 top-1/2 z-10 -translate-y-1/2 text-muted"
              />

              <input
                id="name"
                name="name"
                type="text"
                className="input h-[65px] w-full !rounded-2xl !pl-12 pr-4 text-base"
                value={form.name}
                onChange={set}
                required
                minLength={2}
                maxLength={80}
                autoComplete="name"
                placeholder="Your full name"
              />
            </div>
          </div>
        )}

        <div>
          <label
            htmlFor="email"
            className="label mb-3 block text-sm font-semibold"
          >
            Email address
          </label>

          <div className="relative">
            <Mail
              size={19}
              strokeWidth={1.8}
              className="pointer-events-none absolute left-5 top-1/2 z-10 -translate-y-1/2 text-muted"
            />

            <input
              id="email"
              name="email"
              type="email"
              className="input h-[65px] w-full !rounded-2xl !pl-12 pr-4 text-base"
              value={form.email}
              onChange={set}
              required
              autoComplete="email"
              placeholder="you@example.com"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="password"
            className="label mb-3 block text-sm font-semibold"
          >
            Password
          </label>

          <div className="relative">
            <LockKeyhole
              size={19}
              strokeWidth={1.8}
              className="pointer-events-none absolute left-5 top-1/2 z-10 -translate-y-1/2 text-muted"
            />

            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              className="input h-[65px] w-full !rounded-2xl !pl-12 !pr-12 text-base"
              value={form.password}
              onChange={set}
              required
              minLength={isLogin ? 1 : 8}
              maxLength={72}
              autoComplete={isLogin ? "current-password" : "new-password"}
              placeholder="Enter your password"
            />

            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-2xl text-muted transition hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {!isLogin && (
            <p className="muted mt-3 text-sm">
              At least 8 characters with a letter and a number.
            </p>
          )}
        </div>

        {error && (
          <p
            className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200"
            role="alert"
          >
            {error}
          </p>
        )}

        <button
          className="btn-primary min-h-[58px] w-full !rounded-xl text-base font-bold shadow-[0_8px_30px_rgba(45,205,220,0.12)] transition hover:brightness-110"
          disabled={loading}
          type="submit"
        >
          {loading ? "Please wait..." : isLogin ? "Log in" : "Create account"}
        </button>

        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-line" />
          <span className="muted whitespace-nowrap text-xs tracking-[0.18em]">
            OR CONTINUE WITH
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-line" />
        </div>

        <GoogleAuthButton
          text={isLogin ? "Sign in with Google" : "Sign up with Google"}
          disabled={loading}
          onSuccess={handleGoogleSuccess}
          onError={() => setError("Google sign-in failed. Please try again.")}
        />

        <p className="muted pt-1 text-center text-base">
          {isLogin ? "New here? " : "Already have an account? "}

          <Link
            className="font-semibold text-cyan transition hover:text-mint hover:underline"
            to={isLogin ? "/register" : "/login"}
          >
            {isLogin ? "Create an account" : "Log in"}
          </Link>
        </p>
      </form>
    </main>
  )
}
