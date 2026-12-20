import mongoose from "mongoose"
import { TOOL_KEYS } from "../constants.js"

const counter = { type: Number, default: 0, min: 0 }

const toolStats = Object.fromEntries(
  TOOL_KEYS.map((key) => [key, { requestCount: counter, tokenUsage: counter }])
)

// One document per user per UTC day. Per-tool counters sit inside it, which lets
// the daily limit be checked and incremented in one atomic update.
const usageSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
    requestCount: counter,
    tokenUsage: counter,
    inputTokens: counter,
    outputTokens: counter,
    tools: toolStats
  },
  { timestamps: true }
)

usageSchema.index({ userId: 1, date: 1 }, { unique: true })
usageSchema.index({ date: 1 })

export const Usage = mongoose.model("Usage", usageSchema)
