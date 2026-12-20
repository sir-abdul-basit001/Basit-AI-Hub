import { ApiError } from "../../utils/ApiError.js"

const BASE_URL = "https://generativelanguage.googleapis.com/v1beta"
const RETRYABLE_STATUS = new Set([500, 502, 503, 504])
const BLOCKED_FINISH = new Set([
  "SAFETY",
  "PROHIBITED_CONTENT",
  "BLOCKLIST",
  "SPII",
  "RECITATION",
])

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// ApiError that also carries billing info for the route:
//   usage     -> tokens Google may have billed even though the request failed
//   ambiguous -> true when we can't know if Google billed (timeouts)
const fail = (status, message, { usage = null, ambiguous = false } = {}) => {
  const err = new ApiError(status, message)
  err.usage = usage
  err.ambiguous = ambiguous
  return err
}

const readUsage = (meta = {}) => {
  const inputTokens = meta.promptTokenCount ?? 0
  // Thinking tokens are billed as output, so they count toward usage
  const outputTokens =
    (meta.candidatesTokenCount ?? 0) + (meta.thoughtsTokenCount ?? 0)
  return {
    inputTokens,
    outputTokens,
    totalTokens: meta.totalTokenCount ?? inputTokens + outputTokens,
  }
}

export const createGeminiProvider = ({
  apiKey,
  model,
  timeoutMs,
  thinkingBudget,
  maxRetries = 1,
  retryDelayMs = 500,
  fetchImpl = fetch,
}) => {
  // Fail fast: an empty key would make redact() mangle every log line
  if (!apiKey || typeof apiKey !== "string" || apiKey.trim().length < 10) {
    throw new Error("AI_API_KEY is missing or invalid")
  }
  if (!model) throw new Error("AI model name is missing")
  if (!timeoutMs) throw new Error("AI timeoutMs is missing")

  const url = `${BASE_URL}/models/${encodeURIComponent(model)}:generateContent`

  const redact = (text) =>
    String(text ?? "")
      .split(apiKey)
      .join("[redacted]")
      .slice(0, 300)

  const callOnce = async (body) => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeoutMs)
    try {
      const res = await fetchImpl(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      })
      let json = null
      try {
        json = await res.json()
      } catch (err) {
        if (err?.name === "AbortError") throw err
      }
      return { ok: res.ok, status: res.status, json }
    } catch (err) {
      if (err?.name === "AbortError") {
        // Google may have finished and billed after we aborted
        throw fail(504, "The AI provider took too long to respond", {
          ambiguous: true,
        })
      }
      console.error(`AI provider network error: ${redact(err?.message)}`)
      throw fail(502, "Could not reach the AI provider")
    } finally {
      clearTimeout(timer)
    }
  }

  const toApiError = ({ status, json }) => {
    const detail = redact(json?.error?.message)
    console.error(`AI provider error ${status}: ${detail}`)

    if (status === 429) {
      return fail(429, "The AI provider is busy. Try again in a minute.")
    }
    if (status === 401 || status === 403 || status === 404) {
      return fail(503, "The AI service is not available right now")
    }
    if (status === 400 && /api key/i.test(json?.error?.message ?? "")) {
      return fail(503, "The AI service is not available right now")
    }
    if (status === 400) {
      return fail(502, "The AI provider rejected the request")
    }
    return fail(502, "The AI provider had an error. Try again shortly.")
  }

  const generate = async ({
    systemPrompt,
    userContent,
    maxOutputTokens,
    temperature,
  }) => {
    const body = {
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: "user", parts: [{ text: userContent }] }],
      generationConfig: {
        maxOutputTokens,
        temperature,
        ...(thinkingBudget !== undefined
          ? { thinkingConfig: { thinkingBudget } }
          : {}),
      },
    }

    let result
    for (let attempt = 0; ; attempt++) {
      result = await callOnce(body)
      if (result.ok) break
      if (RETRYABLE_STATUS.has(result.status) && attempt < maxRetries) {
        await sleep(retryDelayMs)
        continue
      }
      throw toApiError(result)
    }

    const data = result.json
    const usage = readUsage(data?.usageMetadata)

    if (data?.promptFeedback?.blockReason) {
      throw fail(
        422,
        "Your request was blocked by the AI safety filter. Rephrase and try again.",
        { usage },
      )
    }

    const candidate = data?.candidates?.[0]
    if (!candidate) {
      throw fail(502, "The AI provider returned no result", { usage })
    }

    const finishReason = candidate.finishReason ?? "UNKNOWN"
    if (BLOCKED_FINISH.has(finishReason)) {
      throw fail(
        422,
        "The AI response was blocked by the safety filter. Rephrase and try again.",
        { usage },
      )
    }

    const text = (candidate.content?.parts ?? [])
      .filter((p) => typeof p.text === "string" && !p.thought)
      .map((p) => p.text)
      .join("")

    if (!text.trim()) {
      console.error(
        `AI provider returned empty text. finishReason=${finishReason}`,
      )
      throw fail(502, "The AI provider returned an empty response", { usage })
    }

    return {
      text,
      finishReason,
      truncated: finishReason === "MAX_TOKENS", // lets the route warn the user the output was cut short
      usage,
    }
  }

  return { name: "gemini", generate }
}
