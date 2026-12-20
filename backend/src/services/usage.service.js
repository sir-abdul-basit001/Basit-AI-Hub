import Usage from "../models/Usage.js"
import GlobalUsage from "../models/GlobalUsage.js"
import { PLANS } from "../constants/plans.js"
import { utcDay } from "../utils/date.js"
import { ApiError } from "../utils/ApiError.js"
import { env } from "../config/env.js"

const getLimits = (plan) => PLANS[plan] || PLANS.FREE

class AppError extends ApiError {
  constructor(message, statusCode, code) {
    super(statusCode, message, code ? [{ code }] : [])
    this.name = "AppError"
  }
}

export async function reserveRequest(user) {
  if (!user?._id) {
    throw new AppError("Authentication required", 401, "UNAUTHORIZED")
  }

  const day = utcDay()
  const limits = getLimits(user.plan)

  let row

  try {
    row = await Usage.findOneAndUpdate(
      {
        user: user._id,
        day,
        requests: { $lt: limits.requests },
      },
      {
        $inc: { requests: 1 },
        $setOnInsert: { tokens: 0 },
      },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      },
    )
  } catch (error) {
    if (error.code !== 11000) throw error

    row = await Usage.findOneAndUpdate(
      {
        user: user._id,
        day,
        requests: { $lt: limits.requests },
      },
      {
        $inc: { requests: 1 },
      },
      { new: true },
    )
  }

  if (!row) {
    throw new AppError(
      "Daily request quota reached",
      429,
      "REQUEST_QUOTA_EXCEEDED",
    )
  }

  return { row, limits }
}

export async function releaseRequest(row) {
  if (!row?._id) return

  await Usage.updateOne(
    {
      _id: row._id,
      requests: { $gt: 0 },
    },
    {
      $inc: { requests: -1 },
    },
  )
}

async function reserveGlobalTokens(day, tokens) {
  if (
    !Number.isSafeInteger(tokens) ||
    tokens < 0 ||
    tokens > env.AI_GLOBAL_DAILY_TOKEN_LIMIT
  ) {
    throw new AppError("Invalid token usage", 400, "INVALID_TOKEN_USAGE")
  }

  if (tokens === 0) return

  let row

  try {
    row = await GlobalUsage.findOneAndUpdate(
      {
        day,
        tokens: {
          $lte: env.AI_GLOBAL_DAILY_TOKEN_LIMIT - tokens,
        },
      },
      {
        $inc: { tokens },
      },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      },
    )
  } catch (error) {
    if (error.code !== 11000) throw error

    row = await GlobalUsage.findOneAndUpdate(
      {
        day,
        tokens: {
          $lte: env.AI_GLOBAL_DAILY_TOKEN_LIMIT - tokens,
        },
      },
      {
        $inc: { tokens },
      },
      { new: true },
    )
  }

  if (!row) {
    throw new AppError(
      "Platform daily AI token limit reached",
      429,
      "GLOBAL_TOKEN_QUOTA_EXCEEDED",
    )
  }
}

export async function recordTokens(userId, row, limits, tokens = 0) {
  if (!row?._id) {
    throw new AppError("Usage record not found", 500, "USAGE_RECORD_NOT_FOUND")
  }

  const totalTokens = Math.max(0, Math.floor(Number(tokens) || 0))

  if (!Number.isSafeInteger(totalTokens)) {
    throw new AppError(
      "Invalid token usage returned by AI provider",
      500,
      "INVALID_TOKEN_USAGE",
    )
  }

  if (totalTokens === 0) {
    return Usage.findById(row._id)
  }

  const day = row.day

  try {
    await reserveGlobalTokens(day, totalTokens)
  } catch (error) {
    await releaseRequest(row)
    throw error
  }

  let updated

  try {
    updated = await Usage.findOneAndUpdate(
      {
        _id: row._id,
        tokens: {
          $lte: limits.tokens - totalTokens,
        },
      },
      {
        $inc: { tokens: totalTokens },
      },
      { new: true },
    )
  } catch (error) {
    await GlobalUsage.updateOne(
      {
        day,
        tokens: { $gte: totalTokens },
      },
      {
        $inc: { tokens: -totalTokens },
      },
    )

    await releaseRequest(row)
    throw error
  }

  if (!updated) {
    await GlobalUsage.updateOne(
      {
        day,
        tokens: { $gte: totalTokens },
      },
      {
        $inc: { tokens: -totalTokens },
      },
    )

    await releaseRequest(row)

    throw new AppError("Daily token quota reached", 429, "TOKEN_QUOTA_EXCEEDED")
  }

  return updated
}

export async function getUsage(user) {
  if (!user?._id) {
    throw new AppError("Authentication required", 401, "UNAUTHORIZED")
  }

  const day = utcDay()

  const row = await Usage.findOne({
    user: user._id,
    day,
  }).lean()

  const limits = getLimits(user.plan)
  const requests = row?.requests || 0
  const tokens = row?.tokens || 0

  return {
    plan: user.plan || "FREE",
    day,
    requests,
    tokens,
    limits,
    remaining: {
      requests: Math.max(0, limits.requests - requests),
      tokens: Math.max(0, limits.tokens - tokens),
    },
  }
}

export async function getSummary(user) {
  return getUsage(user)
}

const usageService = {
  reserveRequest,
  releaseRequest,
  recordTokens,
  getUsage,
  getSummary,
}

export default usageService
