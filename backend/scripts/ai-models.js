import { env } from "../src/config/env.js"

if (!env.AI_API_KEY) {
  console.error("Set AI_API_KEY in your .env first.")
  process.exit(1)
}

const res = await fetch("https://openrouter.ai/api/v1/models", {
  headers: {
    Authorization: `Bearer ${env.AI_API_KEY}`,
  },
})

if (!res.ok) {
  console.error(
    `Request failed with status ${res.status}. Check your OpenRouter API key.`,
  )
  process.exit(1)
}

const data = await res.json()

const models = (data.data ?? [])
  .filter((model) => model.architecture?.output_modalities?.includes("text"))
  .map((model) => ({
    id: model.id,
    name: model.name,
    contextLength: model.context_length,
    promptPrice: model.pricing?.prompt,
    completionPrice: model.pricing?.completion,
  }))
  .sort((a, b) => a.id.localeCompare(b.id))

console.log("Available OpenRouter text models:")

for (const model of models) {
  console.log(`${model.id} | ${model.name}`)
}
