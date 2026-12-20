import bcrypt from "bcrypt"
import { User } from "../models/user.model.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/asyncHandler.js"
import {
  signAccessToken,
  setAuthCookie,
  issueCsrfToken,
  clearAuthCookies,
} from "../utils/token.js"
import { BCRYPT_ROUNDS } from "../constants.js"
import { googleAuthService } from "../services/google-auth.service.js"

const DUMMY_HASH = bcrypt.hashSync("timing-safe-placeholder", BCRYPT_ROUNDS)

const startSession = (res, user) => {
  setAuthCookie(res, signAccessToken(user))
  return issueCsrfToken(res)
}

const publicUser = (user) => {
  const data = user.toObject()

  delete data.password
  delete data.tokenVersion
  delete data.__v

  return data
}

export const getCsrfToken = asyncHandler(async (_req, res) => {
  const csrfToken = issueCsrfToken(res)

  res.status(200).json(new ApiResponse(200, { csrfToken }, "CSRF token issued"))
})

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    throw new ApiError(400, "Name, email and password are required")
  }

  const normalizedEmail = email.toLowerCase().trim()

  if (await User.exists({ email: normalizedEmail })) {
    throw new ApiError(409, "An account with this email already exists")
  }

  const user = await User.create({
    name,
    email: normalizedEmail,
    password,
    authProvider: "local",
  })

  const csrfToken = startSession(res, user)

  res
    .status(201)
    .json(
      new ApiResponse(
        201,
        { user: publicUser(user), csrfToken },
        "Account created successfully",
      ),
    )
})

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required")
  }

  const normalizedEmail = email.toLowerCase().trim()

  const user = await User.findOne({
    email: normalizedEmail,
  }).select("+password +tokenVersion")

  const passwordOk = await bcrypt.compare(
    password,
    user?.password || DUMMY_HASH,
  )

  if (!user || !user.password || !passwordOk) {
    throw new ApiError(401, "Invalid email or password")
  }

  if (!user.isActive) {
    throw new ApiError(403, "Your account has been disabled")
  }

  const csrfToken = startSession(res, user)

  res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { user: publicUser(user), csrfToken },
        "Logged in successfully",
      ),
    )
})

export const googleLogin = asyncHandler(async (req, res) => {
  const { credential } = req.body

  const user = await googleAuthService.authenticate(credential)

  const csrfToken = startSession(res, user)

  res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { user: publicUser(user), csrfToken },
        "Google login successful",
      ),
    )
})

export const logout = asyncHandler(async (_req, res) => {
  clearAuthCookies(res)

  res.status(200).json(new ApiResponse(200, null, "Logged out successfully"))
})

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json(new ApiResponse(200, { user: req.user }, "Current user"))
})

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body

  if (!currentPassword || !newPassword || newPassword.length < 8) {
    throw new ApiError(400, "Provide valid current and new passwords")
  }

  const user = await User.findById(req.user._id).select(
    "+password +tokenVersion",
  )

  if (!user) {
    throw new ApiError(404, "User not found")
  }

  if (!user.password) {
    throw new ApiError(400, "This account does not have a password")
  }

  const passwordOk = await bcrypt.compare(currentPassword, user.password)

  if (!passwordOk) {
    throw new ApiError(400, "Current password is incorrect")
  }

  user.password = newPassword
  user.passwordChangedAt = new Date()
  user.tokenVersion = (user.tokenVersion || 0) + 1
  user.authProvider = user.googleId ? "both" : "local"

  await user.save()

  const csrfToken = startSession(res, user)

  res
    .status(200)
    .json(new ApiResponse(200, { csrfToken }, "Password changed successfully"))
})
