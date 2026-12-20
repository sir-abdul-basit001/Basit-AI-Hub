import { useState } from "react"
import { UserRound, Mail, ShieldCheck, CalendarDays } from "lucide-react"
import api, { getError } from "../api/client.js"
import { useAuth } from "../context/AuthContext.jsx"

export default function Profile() {
  const { user, setUser } = useAuth()

  const [name, setName] = useState(user.name)
  const [msg, setMsg] = useState({ type: "", text: "" })
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setMsg({ type: "", text: "" })
    setLoading(true)

    try {
      const res = await api.patch("/users/profile", { name })
      setUser(res.data.data.user)
      setMsg({ type: "ok", text: "Profile updated." })
    } catch (err) {
      setMsg({ type: "error", text: getError(err) })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-7">
      <section>
        <p className="eyebrow text-xs font-semibold tracking-[0.2em] text-cyan">
          ACCOUNT
        </p>

        <h1 className="mt-2 font-display text-3xl font-bold text-white">
          Your profile
        </h1>

        <p className="muted mt-2 text-sm">
          Manage your personal account information.
        </p>
      </section>

      <form
        onSubmit={submit}
        className="card space-y-5 rounded-2xl border border-line/70 bg-panel/65 p-5 shadow-glass backdrop-blur-xl sm:p-7"
      >
        <div className="mb-2 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
            <UserRound size={21} />
          </div>

          <div>
            <h2 className="font-display font-semibold text-white">
              Personal information
            </h2>

            <p className="muted mt-1 text-xs">Update your display name.</p>
          </div>
        </div>

        <div>
          <label htmlFor="name" className="label">
            Name
          </label>

          <input
            id="name"
            className="input w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            minLength={2}
            maxLength={50}
          />
        </div>

        <div>
          <label className="label">Email</label>

          <div className="relative">
            <Mail
              size={17}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
            />

            <p className="input w-full pl-10 opacity-70">{user.email}</p>
          </div>
        </div>

        {msg.text && (
          <p
            className={
              msg.type === "ok"
                ? "alert-ok rounded-xl border border-mint/20 bg-mint/10 px-4 py-3 text-sm text-mint"
                : "alert-error"
            }
            role="status"
          >
            {msg.text}
          </p>
        )}

        <button
          className="btn-primary"
          disabled={loading || name === user.name}
        >
          {loading ? "Saving..." : "Save changes"}
        </button>
      </form>

      <section className="card grid grid-cols-1 gap-5 rounded-2xl border border-line/70 bg-panel/65 p-5 shadow-glass backdrop-blur-xl sm:grid-cols-3 sm:p-6">
        <div>
          <ShieldCheck size={19} className="mb-3 text-cyan" />
          <p className="muted text-xs">Plan</p>
          <p className="mt-1 font-medium capitalize text-white">
            {user.subscriptionPlan}
          </p>
        </div>

        <div>
          <UserRound size={19} className="mb-3 text-mint" />
          <p className="muted text-xs">Role</p>
          <p className="mt-1 font-medium capitalize text-white">{user.role}</p>
        </div>

        <div>
          <CalendarDays size={19} className="mb-3 text-sky-300" />
          <p className="muted text-xs">Member since</p>
          <p className="mt-1 font-medium text-white">
            {new Date(user.createdAt).toLocaleDateString()}
          </p>
        </div>
      </section>
    </div>
  )
}
