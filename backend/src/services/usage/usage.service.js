import Usage from "../../models/Usage.js"
import GlobalUsage from "../../models/GlobalUsage.js"
import { PLANS } from "../../constants/plans.js"
import { utcDay } from "../../utils/date.js"
import { AppError } from "../../utils/errors.js"
import { env } from "../../config/env.js"

async function reserveRequest(user) {
  const day = utcDay()
  const limits = PLANS[user.plan] || PLANS.FREE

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

async function releaseRequest(row) {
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
  if (tokens > env.AI_GLOBAL_DAILY_TOKEN_LIMIT) {
    throw new AppError(
      "This generation exceeds the platform daily token allowance",
      429,
      "GLOBAL_TOKEN_QUOTA_EXCEEDED",
    )
  }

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

  return row
}

async function recordTokens(userId, row, limits, tokens = 0) {
  if (!tokens || tokens <= 0) {
    return Usage.findById(row._id)
  }

  const day = row.day

  try {
    await reserveGlobalTokens(day, tokens)
  } catch (error) {
    await releaseRequest(row)
    throw error
  }

  const updated = await Usage.findOneAndUpdate(
    {
      _id: row._id,
      tokens: { $lte: limits.tokens - tokens },
    },
    {
      $inc: { tokens },
    },
    { new: true },
  )

  if (!updated) {
    await GlobalUsage.updateOne({ day }, { $inc: { tokens: -tokens } })

    await releaseRequest(row)

    throw new AppError("Daily token quota reached", 429, "TOKEN_QUOTA_EXCEEDED")
  }

  return updated
}

async function getUsage(user) {
  const day = utcDay()
  const row = await Usage.findOne({
    user: user._id,
    day,
  }).lean()

  const limits = PLANS[user.plan] || PLANS.FREE

  const requests = row?.requests || 0
  const tokens = row?.tokens || 0

  return {
    plan: user.plan,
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

export { reserveRequest, releaseRequest, recordTokens, getUsage }

const usageService = {
  reserveRequest,
  releaseRequest,
  recordTokens,
  getUsage,
}

export default usageService
