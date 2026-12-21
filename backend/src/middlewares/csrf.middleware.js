import crypto from "crypto"
import { ApiError } from "../utils/ApiError.js"
import { CSRF_COOKIE_NAME, CSRF_HEADER } from "../constants.js"

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"])

const isMatch = (cookieToken, headerToken) => {
  const a = Buffer.from(cookieToken)
  const b = Buffer.from(headerToken)
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

export const verifyCsrf = (req, _res, next) => {
  if (SAFE_METHODS.has(req.method)) return next()

  const cookieToken = req.cookies?.[CSRF_COOKIE_NAME]
  const headerToken = req.get(CSRF_HEADER)

  if (
    !cookieToken ||
    !headerToken ||
    typeof cookieToken !== "string" ||
    !isMatch(cookieToken, headerToken)
  ) {
    console.warn("CSRF check failed", {
      path: req.originalUrl,
      hasCookie: Boolean(cookieToken),
      hasHeader: Boolean(headerToken),
    })
    return next(new ApiError(403, "Invalid CSRF token"))
  }

  next()
}
