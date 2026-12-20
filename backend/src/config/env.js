import "dotenv/config"
import { z } from "zod"

const schema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  PORT: z.coerce.number().int().positive().default(8000),

  MONGO_URI: z.string().min(1, "MONGO_URI is required"),

  JWT_SECRET: z.string().min(32, "JWT_SECRET must be at least 32 characters"),

  JWT_EXPIRES_IN: z
    .string()
    .regex(/^\d+[smhd]$/, "JWT_EXPIRES_IN must look like 30m, 12h, or 7d")
    .default("7d"),

  CLIENT_URL: z.string().min(1, "CLIENT_URL is required"),

  TRUST_PROXY_HOPS: z.coerce.number().int().min(0).max(5).default(1),

  COOKIE_SAMESITE: z.enum(["lax", "strict", "none"]).default("lax"),

  COOKIE_SECURE: z.coerce.boolean().default(false),

  COOKIE_DOMAIN: z.string().optional(),

  ADMIN_EMAILS: z.string().default(""),

  AI_PROVIDER: z.enum(["gemini", "openrouter"]).default("openrouter"),

  AI_API_KEY: z.string().optional(),

  AI_MODEL: z.string().optional(),

  AI_TIMEOUT_MS: z.coerce.number().int().min(1000).max(120000).default(45000),

  AI_MAX_OUTPUT_TOKENS: z.coerce.number().int().min(16).max(8192).default(4096),

  AI_THINKING_BUDGET: z.coerce.number().int().min(0).optional(),

  AI_GLOBAL_DAILY_TOKEN_LIMIT: z.coerce.number().int().min(1).default(1000000),
})

const cleaned = Object.fromEntries(
  Object.entries(process.env).filter(([, value]) => value !== ""),
)

const parsed = schema.safeParse(cleaned)

if (!parsed.success) {
  const problems = parsed.error.issues
    .map((i) => `${i.path.join(".")}: ${i.message}`)
    .join("\n")

  console.error(`Invalid environment variables:\n${problems}`)
  process.exit(1)
}

if (parsed.data.AI_PROVIDER === "openrouter" && !parsed.data.AI_API_KEY) {
  console.error("AI_API_KEY is required for OpenRouter.")
  process.exit(1)
}

export const env = {
  ...parsed.data,
  isProd: parsed.data.NODE_ENV === "production",
  clientOrigins: parsed.data.CLIENT_URL.split(",").map((u) => u.trim()),
}
