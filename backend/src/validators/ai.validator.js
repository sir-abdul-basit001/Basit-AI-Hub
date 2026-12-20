import { z } from "zod"
import { TOOL_KEYS } from "../constants.js"

const text = (min, max) => z.string().trim().min(min).max(max)
const optional = (max) => z.string().trim().max(max).optional()
const tone = z
  .enum(["professional", "casual", "friendly", "persuasive", "humorous"])
  .default("professional")

export const contentSchema = z
  .object({
    contentType: z.enum(["article", "blogPost", "caption", "socialPost"]),
    topic: text(3, 500),
    tone,
    length: z.enum(["short", "medium", "long"]).default("medium"),
    keywords: optional(200)
  })
  .strict()

export const businessIdeasSchema = z
  .object({
    interests: text(2, 300),
    budget: optional(100),
    location: optional(100),
    skills: optional(300)
  })
  .strict()

export const websitePlannerSchema = z
  .object({
    businessType: text(2, 200),
    goals: text(3, 500),
    audience: optional(300),
    features: optional(300)
  })
  .strict()

export const emailSchema = z
  .object({
    emailType: z.enum([
      "professional",
      "proposal",
      "followUp",
      "clientMessage",
      "thankYou",
      "apology"
    ]),
    context: text(5, 2000),
    recipient: optional(100),
    tone
  })
  .strict()

export const promptSchema = z
  .object({
    task: text(5, 1000),
    targetModel: optional(50),
    outputFormat: optional(100)
  })
  .strict()

export const codeSchema = z
  .object({
    mode: z.enum(["explain", "debug", "improve", "generate"]),
    language: optional(30),
    code: z.string().max(6000).optional(),
    request: optional(1000)
  })
  .strict()
  .refine((d) => (d.code && d.code.trim()) || d.request, {
    message: "Provide code or a request",
    path: ["code"]
  })

export const marketingSchema = z
  .object({
    deliverable: z.enum(["strategy", "adIdeas", "contentCalendar"]),
    product: text(3, 300),
    audience: text(3, 300),
    goal: optional(200),
    channels: optional(200),
    budget: optional(100)
  })
  .strict()

export const historyQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(1000).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
  tool: z.enum(TOOL_KEYS).optional()
})

export const idParamSchema = z.object({
  id: z.string().regex(/^[a-f\d]{24}$/i, "Invalid id")
})
