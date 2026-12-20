import rateLimit from "express-rate-limit"
import { env } from "../config/env.js"

const build = (windowMs, limit, message, extra = {}) =>
  rateLimit({
    windowMs,
    limit,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    // Limiters are off in tests unless a test sets TEST_RATE_LIMIT=1
    skip: () => env.NODE_ENV === "test" && process.env.TEST_RATE_LIMIT !== "1",
    message: { success: false, statusCode: 429, message, errors: [] },
    ...extra
  })

export const globalLimiter = build(
  15 * 60 * 1000,
  300,
  "Too many requests. Try again later."
)

// Counts failed attempts only, so normal logins never hit the cap
export const authLimiter = build(
  15 * 60 * 1000,
  10,
  "Too many failed attempts. Try again in 15 minutes.",
  { skipSuccessfulRequests: true }
)

export const registerLimiter = build(
  60 * 60 * 1000,
  10,
  "Too many accounts created from this address. Try again later."
)

// Keyed by user id, so it must run after the protect middleware
export const aiLimiter = build(
  60 * 1000,
  10,
  "Too many AI requests. Slow down and try again in a minute.",
  { keyGenerator: (req) => String(req.user?._id ?? "anonymous") }
)
