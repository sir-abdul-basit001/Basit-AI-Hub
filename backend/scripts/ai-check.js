import { aiService } from "../src/services/ai.service.js"

try {
  const result = await aiService.generate({
    systemPrompt: "You are a test assistant. Answer in one short sentence.",
    input: "Say hello and name one benefit of unit tests.",
  })
  console.log("Provider:", result.provider)
  console.log("Reply:", result.text)
  console.log("Truncated:", result.truncated)
  console.log("Usage:", result.usage)
  process.exit(0)
} catch (err) {
  console.error(`AI check failed (${err.statusCode ?? "n/a"}): ${err.message}`)
  process.exit(1)
}
