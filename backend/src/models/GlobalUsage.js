import mongoose from "mongoose"

const globalUsageSchema = new mongoose.Schema(
  {
    day: {
      type: String,
      required: true,
      unique: true,
    },
    tokens: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true },
)

globalUsageSchema.index({ day: 1 }, { unique: true })

export default mongoose.model("GlobalUsage", globalUsageSchema)
