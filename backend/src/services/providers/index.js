import { env } from "../../config/env.js"
import { ApiError } from "../../utils/ApiError.js"
import { createGeminiProvider } from "./gemini.provider.js"

export const createProvider = (name = env.AI_PROVIDER) => {
  if (name === "gemini") {
    const missing = []
    if (!env.AI_API_KEY) missing.push("AI_API_KEY")
    if (!env.AI_MODEL) missing.push("AI_MODEL")
    if (missing.length) {
      console.error(`AI service not configured. Missing: ${missing.join(", ")}`)
      throw new ApiError(503, "The AI service is not configured")
    }
    return createGeminiProvider({
      apiKey: env.AI_API_KEY,
      model: env.AI_MODEL,
      timeoutMs: env.AI_TIMEOUT_MS,
      thinkingBudget: env.AI_THINKING_BUDGET
    })
  }
  throw new ApiError(503, "The AI service is not configured")
}
