import crypto from "crypto"
import { ApiError } from "../utils/ApiError.js"
import { CSRF_COOKIE_NAME, CSRF_HEADER } from "../constants.js"

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"])

export const verifyCsrf = (req, _res, next) => {
  if (SAFE_METHODS.has(req.method)) return next()

  const cookieToken = req.cookies?.[CSRF_COOKIE_NAME]
  const headerToken = req.get(CSRF_HEADER)

  if (typeof cookieToken !== "string" || typeof headerToken !== "string" || !cookieToken) {
    return next(new ApiError(403, "Invalid CSRF token"))
  }

  const a = Buffer.from(cookieToken)
  const b = Buffer.from(headerToken)
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return next(new ApiError(403, "Invalid CSRF token"))
  }
  next()
}
