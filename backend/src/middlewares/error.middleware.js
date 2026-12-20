import { ZodError } from "zod"
import mongoose from "mongoose"
import { ApiError } from "../utils/ApiError.js"
import { env } from "../config/env.js"

export const notFound = (req, _res, next) => {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`))
}

const normalize = (err) => {
  if (err instanceof ApiError) return err

  if (err instanceof ZodError) {
    const errors = err.issues.map((i) => ({
      field: i.path.join("."),
      message: i.message
    }))
    return new ApiError(400, "Validation failed", errors)
  }

  if (err instanceof mongoose.Error.ValidationError) {
    const errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message
    }))
    return new ApiError(400, "Validation failed", errors)
  }

  if (err instanceof mongoose.Error.CastError) {
    return new ApiError(400, `Invalid ${err.path}`)
  }

  if (err?.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || "field"
    return new ApiError(409, `${field} already exists`)
  }

  if (err?.name === "JsonWebTokenError") {
    return new ApiError(401, "Invalid token")
  }

  if (err?.name === "TokenExpiredError") {
    return new ApiError(401, "Token expired")
  }

  if (err?.type === "entity.too.large") {
    return new ApiError(413, "Request body too large")
  }

  if (err?.type === "entity.parse.failed") {
    return new ApiError(400, "Malformed JSON body")
  }

  return null
}

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, _req, res, _next) => {
  const known = normalize(err)
  const statusCode = known ? known.statusCode : 500

  if (!known) {
    // Log the error name and message only. Never log request bodies or headers.
    console.error(`Unhandled error: ${err?.name}: ${err?.message}`)
    if (!env.isProd) console.error(err?.stack)
  }

  const message = known ? known.message : "Internal server error"

  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    errors: known ? known.errors : [],
    ...(!env.isProd && !known ? { stack: err?.stack } : {})
  })
}
