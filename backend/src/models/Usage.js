import mongoose from "mongoose"

const usageSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    day: {
      type: String,
      required: true,
    },
    requests: {
      type: Number,
      default: 0,
      min: 0,
    },
    tokens: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true },
)

usageSchema.index({ user: 1, day: 1 }, { unique: true })

export default mongoose.model("Usage", usageSchema)
