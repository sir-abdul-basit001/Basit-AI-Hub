import mongoose from "mongoose"
import bcrypt from "bcrypt"
import { BCRYPT_ROUNDS } from "../constants.js"

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [50, "Name must be at most 50 characters"],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email is invalid"],
    },

    password: {
      type: String,
      required: function () {
        return !this.googleId
      },
      minlength: 8,
      select: false,
    },

    googleId: {
      type: String,
      unique: true,
      sparse: true,
    },

    avatar: {
      type: String,
      default: "",
    },

    authProvider: {
      type: String,
      enum: ["local", "google", "both"],
      default: "local",
    },

    emailVerifiedAt: {
      type: Date,
      default: null,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    subscriptionPlan: {
      type: String,
      enum: ["free", "pro", "business"],
      default: "free",
    },

    tokenVersion: {
      type: Number,
      default: 0,
      select: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    passwordChangedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
)

userSchema.pre("save", async function () {
  if (!this.isModified("password") || !this.password) return

  this.password = await bcrypt.hash(this.password, BCRYPT_ROUNDS)
})

userSchema.methods.comparePassword = function (candidate) {
  if (!this.password) return false
  return bcrypt.compare(candidate, this.password)
}

userSchema.set("toJSON", {
  transform: (_doc, ret) => {
    ret.id = ret._id.toString()

    delete ret._id
    delete ret.__v
    delete ret.password
    delete ret.tokenVersion

    return ret
  },
})

export const User = mongoose.models.User || mongoose.model("User", userSchema)
