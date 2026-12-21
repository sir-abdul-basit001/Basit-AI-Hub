import axios from "axios"

const baseURL = import.meta.env.PROD
  ? "/api/v1"
  : import.meta.env.VITE_API_URL || "/api/v1"

const SAFE = ["get", "head", "options"]
const TIMEOUT = 60000

let csrfToken = null
export const clearCsrf = () => {
  csrfToken = null
}

const api = axios.create({ baseURL, withCredentials: true, timeout: TIMEOUT })

const ensureCsrf = async () => {
  if (!csrfToken) {
    const res = await axios.get(`${baseURL}/auth/csrf`, {
      withCredentials: true,
      timeout: TIMEOUT,
    })
    csrfToken = res.data.data.csrfToken
  }
  return csrfToken
}

api.interceptors.request.use(async (config) => {
  if (!SAFE.includes((config.method || "get").toLowerCase())) {
    config.headers["X-CSRF-Token"] = await ensureCsrf()
  }
  return config
})

api.interceptors.response.use(
  (res) => {
    const fresh = res.data?.data?.csrfToken
    if (fresh) csrfToken = fresh
    return res
  },
  async (error) => {
    const { config, response } = error
    if (!response || !config) throw error

    if (
      response.status === 403 &&
      /csrf/i.test(response.data?.message || "") &&
      !config._retried
    ) {
      config._retried = true
      csrfToken = null
      return api(config)
    }

    const url = config.url || ""
    if (
      response.status === 401 &&
      !url.includes("/auth/login") &&
      !url.includes("/auth/me")
    ) {
      window.dispatchEvent(new Event("auth:expired"))
    }
    throw error
  },
)

export const getError = (err) => {
  const data = err?.response?.data
  if (data?.errors?.length) {
    return data.errors
      .map((e) => (e.field ? `${e.field}: ${e.message}` : e.message))
      .join(". ")
  }
  if (data?.message) return data.message
  if (err?.request) return "Cannot reach the server. Check your connection."
  return err?.message || "Something went wrong"
}

export default api
