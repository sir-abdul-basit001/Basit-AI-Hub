import { createGeminiProvider } from "./providers/gemini.provider.js"
import { createOpenRouterProvider } from "./providers/openrouter.provider.js"
import { env } from "../config/env.js"

export function createAIProvider() {
  const provider = env.AI_PROVIDER || "openrouter"

  switch (provider.toLowerCase()) {
    case "gemini":
      return createGeminiProvider({
        apiKey: env.AI_API_KEY,
        model: env.AI_MODEL,
        timeoutMs: env.AI_TIMEOUT_MS,
        thinkingBudget: env.AI_THINKING_BUDGET,
      })

    case "openrouter":
      return createOpenRouterProvider({
        apiKey: env.AI_API_KEY,
        model: env.AI_MODEL,
        timeoutMs: env.AI_TIMEOUT_MS,
      })

    default:
      throw new Error(`Unsupported AI provider: ${provider}`)
  }
}
