import { createAIProvider } from "./ai.factory.js"
import { ApiError } from "../utils/ApiError.js"

const provider = createAIProvider()

export const aiService = {
  async generate({
    systemPrompt,
    input,
    temperature = 0.7,
    maxOutputTokens = 2048,
  }) {
    if (typeof systemPrompt !== "string" || !systemPrompt.trim()) {
      throw new ApiError(400, "Invalid system instructions")
    }

    if (typeof input !== "string" || !input.trim()) {
      throw new ApiError(400, "Please provide valid input")
    }

    const result = await provider.generate({
      system: systemPrompt.trim(),
      prompt: input.trim(),
      temperature,
      maxOutputTokens,
    })

    return {
      text: result.text,
      provider: result.provider || "openrouter",
      model: result.model,
      truncated: Boolean(result.truncated),
      usage: result.usage || {
        inputTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
      },
    }
  },
}
