import { User } from "../models/user.model.js"
import { ApiError } from "../utils/ApiError.js"
import { asyncHandler } from "../utils/asyncHandler.js"
import { verifyAccessToken } from "../utils/token.js"
import { AUTH_COOKIE_NAME } from "../constants.js"

export const protect = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.[AUTH_COOKIE_NAME]

  if (!token) {
    throw new ApiError(401, "Authentication required")
  }

  let payload

  try {
    payload = verifyAccessToken(token)
  } catch {
    throw new ApiError(401, "Session expired or invalid")
  }

  const user = await User.findById(payload.sub).select("+tokenVersion")

  if (!user || !user.isActive) {
    throw new ApiError(401, "Session is no longer valid")
  }

  if ((user.tokenVersion || 0) !== (payload.tv || 0)) {
    throw new ApiError(401, "Session has been revoked")
  }

  req.user = user

  next()
})

export const requireAuth = protect

export const requireAdmin = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return next(new ApiError(403, "Administrator access required"))
  }

  next()
}
