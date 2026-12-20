import mongoose from "mongoose"
import { TOOL_KEYS } from "../constants.js"

const generationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    toolName: {
      type: String,
      enum: TOOL_KEYS,
      required: true,
    },
    input: {
      type: String,
      required: true,
      maxlength: 9000,
    },
    output: {
      type: String,
      required: true,
      maxlength: 60000,
    },
    truncated: {
      type: Boolean,
      default: false,
    },
    provider: {
      type: String,
      maxlength: 30,
    },
    tokenUsage: {
      inputTokens: {
        type: Number,
        default: 0,
      },
      outputTokens: {
        type: Number,
        default: 0,
      },
      totalTokens: {
        type: Number,
        default: 0,
      },
    },
  },
  { timestamps: true },
)

generationSchema.index({ userId: 1, createdAt: -1 })
generationSchema.index({ userId: 1, toolName: 1, createdAt: -1 })

generationSchema.set("toJSON", {
  transform: (_doc, ret) => {
    ret.id = ret._id.toString()
    delete ret._id
    delete ret.__v
    delete ret.userId
    return ret
  },
})

export const Generation = mongoose.model("Generation", generationSchema)
