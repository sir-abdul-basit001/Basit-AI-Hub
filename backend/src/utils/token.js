import jwt from "jsonwebtoken"
import crypto from "crypto"
import { env } from "../config/env.js"
import { AUTH_COOKIE_NAME, CSRF_COOKIE_NAME } from "../constants.js"
import { toMs } from "./duration.js"

export const signAccessToken = (user) =>
  jwt.sign(
    {
      sub: String(user._id),
      tv: user.tokenVersion ?? 0,
    },
    env.JWT_SECRET,
    {
      algorithm: "HS256",
      expiresIn: env.JWT_EXPIRES_IN,
    },
  )

export const verifyAccessToken = (token) =>
  jwt.verify(token, env.JWT_SECRET, {
    algorithms: ["HS256"],
  })

const baseCookie = () => ({
  httpOnly: true,
  secure: env.isProd,
  sameSite: env.isProd ? "none" : "lax",
  path: "/",
})

export const setAuthCookie = (res, token) => {
  res.cookie(AUTH_COOKIE_NAME, token, {
    ...baseCookie(),
    maxAge: toMs(env.JWT_EXPIRES_IN),
  })
}

export const issueCsrfToken = (res) => {
  const token = crypto.randomBytes(32).toString("hex")

  res.cookie(CSRF_COOKIE_NAME, token, {
    ...baseCookie(),
    maxAge: toMs(env.JWT_EXPIRES_IN),
  })

  return token
}

export const clearAuthCookies = (res) => {
  res.clearCookie(AUTH_COOKIE_NAME, baseCookie())
  res.clearCookie(CSRF_COOKIE_NAME, baseCookie())
}
