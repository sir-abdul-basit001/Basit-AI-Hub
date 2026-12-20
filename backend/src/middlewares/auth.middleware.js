import { User } from "../models/user.model.js"
import { ApiError } from "../utils/ApiError.js"
import { asyncHandler } from "../utils/asyncHandler.js"
import { verifyAccessToken } from "../utils/token.js"
import { AUTH_COOKIE_NAME } from "../constants.js"

export const protect = asyncHandler(async (req, _res, next) => {
  const token = req.cookies?.[AUTH_COOKIE_NAME]
  if (typeof token !== "string" || !token) {
    throw new ApiError(401, "Authentication required")
  }

  // Invalid or expired tokens throw JWT errors, which the error handler maps to 401
  const payload = verifyAccessToken(token)

  const user = await User.findById(payload.sub).select("+tokenVersion")
  if (!user || payload.tv !== user.tokenVersion) {
    throw new ApiError(401, "Authentication required")
  }

  req.user = user
  next()
})

export const restrictTo = (...roles) => (req, _res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(new ApiError(403, "You do not have permission to do this"))
  }
  next()
}
