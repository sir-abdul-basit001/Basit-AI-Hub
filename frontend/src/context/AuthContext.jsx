import { createContext, useContext, useEffect, useState } from "react"
import api, { clearCsrf } from "../api/client.js"

export const AuthContext = createContext(null)

export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get("/auth/me")
      .then((res) => setUser(res.data.data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false))

    const onExpired = () => setUser(null)

    window.addEventListener("auth:expired", onExpired)

    return () => {
      window.removeEventListener("auth:expired", onExpired)
    }
  }, [])

  const login = async (email, password) => {
    const res = await api.post("/auth/login", {
      email,
      password,
    })

    setUser(res.data.data.user)

    return res.data.data.user
  }

  const register = async (name, email, password) => {
    const res = await api.post("/auth/register", {
      name,
      email,
      password,
    })

    setUser(res.data.data.user)

    return res.data.data.user
  }

  const googleLogin = async (credential) => {
    const res = await api.post("/auth/google", {
      credential,
    })

    setUser(res.data.data.user)

    return res.data.data.user
  }

  const logout = async () => {
    try {
      await api.post("/auth/logout")
    } finally {
      clearCsrf()
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        login,
        register,
        googleLogin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
