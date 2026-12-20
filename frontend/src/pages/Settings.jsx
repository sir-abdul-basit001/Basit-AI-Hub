import { useState } from "react"
import { Eye, EyeOff, LockKeyhole, ShieldCheck, LogOut } from "lucide-react"
import api, { getError } from "../api/client.js"
import { useAuth } from "../context/AuthContext.jsx"

const strong = /^(?=.*[A-Za-z])(?=.*\d).{8,72}$/

export default function Settings() {
  const { logout } = useAuth()

  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirm: "",
  })

  const [msg, setMsg] = useState({ type: "", text: "" })
  const [loading, setLoading] = useState(false)
  const [visible, setVisible] = useState({
    currentPassword: false,
    newPassword: false,
    confirm: false,
  })

  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const toggleVisibility = (field) => {
    setVisible((v) => ({ ...v, [field]: !v[field] }))
  }

  const submit = async (e) => {
    e.preventDefault()
    setMsg({ type: "", text: "" })

    if (!strong.test(form.newPassword)) {
      return setMsg({
        type: "error",
        text: "New password needs 8 to 72 characters with a letter and a number.",
      })
    }

    if (form.newPassword !== form.confirm) {
      return setMsg({
        type: "error",
        text: "The new passwords do not match.",
      })
    }

    setLoading(true)

    try {
      await api.patch("/auth/change-password", {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      })

      setForm({
        currentPassword: "",
        newPassword: "",
        confirm: "",
      })

      setMsg({
        type: "ok",
        text: "Password changed. Your other devices were logged out.",
      })
    } catch (err) {
      setMsg({ type: "error", text: getError(err) })
    } finally {
      setLoading(false)
    }
  }

  const fields = [
    ["currentPassword", "Current password", "current-password"],
    ["newPassword", "New password", "new-password"],
    ["confirm", "Confirm new password", "new-password"],
  ]

  return (
    <div className="mx-auto max-w-2xl space-y-7">
      <section>
        <p className="eyebrow text-xs font-semibold tracking-[0.2em] text-cyan">
          PREFERENCES
        </p>

        <h1 className="mt-2 font-display text-3xl font-bold text-white">
          Settings
        </h1>

        <p className="muted mt-2 text-sm">
          Manage your account security and session.
        </p>
      </section>

      <form
        onSubmit={submit}
        className="card space-y-5 rounded-2xl border border-line/70 bg-panel/65 p-5 shadow-glass backdrop-blur-xl sm:p-7"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
            <LockKeyhole size={21} />
          </div>

          <div>
            <h2 className="font-display font-semibold text-white">
              Change password
            </h2>

            <p className="muted mt-1 text-xs">Keep your account protected.</p>
          </div>
        </div>

        {fields.map(([name, label, ac]) => (
          <div key={name}>
            <label htmlFor={name} className="label">
              {label}
            </label>

            <div className="relative">
              <input
                id={name}
                name={name}
                type={visible[name] ? "text" : "password"}
                className="input w-full pr-12"
                value={form[name]}
                onChange={set}
                required
                maxLength={72}
                autoComplete={ac}
              />

              <button
                type="button"
                onClick={() => toggleVisibility(name)}
                aria-label={visible[name] ? `Hide ${label}` : `Show ${label}`}
                aria-pressed={visible[name]}
                className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-xl text-muted transition hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan/60"
              >
                {visible[name] ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        ))}

        <p className="muted text-xs">
          Use 8 to 72 characters, including at least one letter and one number.
        </p>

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

        <button className="btn-primary" disabled={loading}>
          {loading ? "Saving..." : "Change password"}
        </button>
      </form>

      <section className="card rounded-2xl border border-line/70 bg-panel/65 p-5 shadow-glass backdrop-blur-xl sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint/10 text-mint">
            <ShieldCheck size={21} />
          </div>

          <div>
            <h2 className="font-display font-semibold text-white">Session</h2>

            <p className="muted mt-1 text-xs">Log out of this browser.</p>
          </div>
        </div>

        <button
          className="btn-danger mt-5 flex items-center gap-2"
          onClick={logout}
        >
          <LogOut size={16} />
          Log out
        </button>
      </section>
    </div>
  )
}
