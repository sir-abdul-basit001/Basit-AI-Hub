import { Generation } from "../models/generation.model.js"
import { aiService } from "../services/ai.service.js"
import * as usageService from "../services/usage.service.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/asyncHandler.js"

export const runTool = (tool) =>
  asyncHandler(async (req, res) => {
    const user = req.user

    const input = tool.buildInput(req.body)

    if (!input?.trim()) {
      throw new ApiError(400, "Please provide valid input")
    }

    const { row, limits } = await usageService.reserveRequest(user)

    let result

    try {
      result = await aiService.generate({
        systemPrompt: tool.systemPrompt,
        input,
        temperature: tool.temperature,
        maxOutputTokens: tool.maxOutputTokens,
      })
    } catch (error) {
      if (error.usage?.totalTokens > 0) {
        try {
          await usageService.recordTokens(
            user._id,
            row,
            limits,
            error.usage.totalTokens,
          )
        } catch (usageError) {
          console.error(
            "Failed to record failed-request usage:",
            usageError.message,
          )
        }
      } else {
        await usageService.releaseRequest(row).catch((releaseError) => {
          console.error("Usage release failed:", releaseError.message)
        })
      }

      throw error
    }

    const usage = result.usage || {
      inputTokens: 0,
      outputTokens: 0,
      totalTokens: 0,
    }

    const usageDoc = await usageService.recordTokens(
      user._id,
      row,
      limits,
      usage.totalTokens,
    )

    let generation = null

    try {
      generation = await Generation.create({
        userId: user._id,
        toolName: tool.key,
        input,
        output: result.text,
        truncated: result.truncated,
        provider: result.provider || "openrouter",
        tokenUsage: usage,
      })
    } catch (error) {
      console.error("History save failed:", error.message)
    }

    return res.status(200).json(
      new ApiResponse(
        200,
        {
          generation: {
            id: generation?.id ?? null,
            toolName: tool.key,
            output: result.text,
            truncated: result.truncated,
            createdAt: generation?.createdAt ?? new Date(),
          },
          usage: {
            plan: user.plan || "FREE",
            requests: usageDoc?.requests ?? row.requests,
            tokens: usageDoc?.tokens ?? row.tokens,
            limits,
          },
        },
        "Generated successfully",
      ),
    )
  })

export const listHistory = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1)
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10))

  const filter = {
    userId: req.user._id,
    ...(req.query.tool ? { toolName: req.query.tool } : {}),
  }

  const [items, total] = await Promise.all([
    Generation.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),

    Generation.countDocuments(filter),
  ])

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        items,
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      "History fetched",
    ),
  )
})

export const getHistoryItem = asyncHandler(async (req, res) => {
  const item = await Generation.findOne({
    _id: req.params.id,
    userId: req.user._id,
  })

  if (!item) {
    throw new ApiError(404, "Generation not found")
  }

  return res
    .status(200)
    .json(new ApiResponse(200, { generation: item }, "Generation fetched"))
})

export const deleteHistoryItem = asyncHandler(async (req, res) => {
  const item = await Generation.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id,
  })

  if (!item) {
    throw new ApiError(404, "Generation not found")
  }

  return res.status(200).json(new ApiResponse(200, null, "Generation deleted"))
})
