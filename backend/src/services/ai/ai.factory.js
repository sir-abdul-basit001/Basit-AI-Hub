import { GeminiProvider } from "./providers/gemini.provider.js"
export function createAIProvider() {
  return new GeminiProvider()
}
