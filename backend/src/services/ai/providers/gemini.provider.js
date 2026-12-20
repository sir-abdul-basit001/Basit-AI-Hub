import { GoogleGenerativeAI } from "@google/generative-ai"
import { env } from "../../../config/env.js"
import { AppError } from "../../../utils/errors.js"

export class GeminiProvider {
  async generate({ system, prompt, maxOutputTokens, temperature = 0.7 }) {
    if (!env.AI_API_KEY) {
      throw new AppError(
        "AI provider is not configured.",
        503,
        "AI_NOT_CONFIGURED",
      )
    }

    if (!prompt || typeof prompt !== "string") {
      throw new AppError("A valid prompt is required.", 400, "INVALID_PROMPT")
    }

    const client = new GoogleGenerativeAI(env.AI_API_KEY)

    const model = client.getGenerativeModel({
      model: env.AI_MODEL,
      systemInstruction: system,
      generationConfig: {
        maxOutputTokens: maxOutputTokens || env.AI_MAX_OUTPUT_TOKENS,
        temperature,
      },
    })

    const controller = new AbortController()

    const timer = setTimeout(() => controller.abort(), env.AI_TIMEOUT_MS)

    try {
      const result = await model.generateContent(
        {
          contents: [
            {
              role: "user",
              parts: [{ text: prompt }],
            },
          ],
        },
        { signal: controller.signal },
      )

      const response = result.response
      const text = response.text()

      if (!text?.trim()) {
        throw new AppError(
          "AI provider returned an empty response",
          502,
          "AI_EMPTY_RESPONSE",
        )
      }

      const metadata = response.usageMetadata || {}

      const inputTokens = metadata.promptTokenCount || 0

      const outputTokens =
        (metadata.candidatesTokenCount || 0) +
        (metadata.thoughtsTokenCount || 0)

      const finishReason = response.candidates?.[0]?.finishReason || "UNKNOWN"

      return {
        text,
        provider: "gemini",
        model: env.AI_MODEL,
        finishReason,
        truncated: finishReason === "MAX_TOKENS",
        usage: {
          inputTokens,
          outputTokens,
          totalTokens: metadata.totalTokenCount || inputTokens + outputTokens,
        },
      }
    } catch (err) {
      if (err instanceof AppError) throw err

      if (err.name === "AbortError") {
        throw new AppError("AI request timed out", 504, "AI_TIMEOUT")
      }

      const status = err.status || err.statusCode || 502

      throw new AppError(
        status === 429
          ? "AI provider rate limit reached"
          : "AI provider request failed",
        status === 429 ? 429 : 502,
        "AI_PROVIDER_ERROR",
      )
    } finally {
      clearTimeout(timer)
    }
  }
}
