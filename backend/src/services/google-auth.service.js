import { OAuth2Client } from "google-auth-library"
import { User } from "../models/user.model.js"
import { ApiError } from "../utils/ApiError.js"

const googleClient = new OAuth2Client()

const logMatchedUser = (source, user) => {
  console.log(`[Google Auth] User matched by ${source}:`, {
    id: String(user._id),
    email: user.email,
    isActive: user.isActive,
    googleId: user.googleId || null,
    authProvider: user.authProvider || null,
  })
}

export const googleAuthService = {
  async authenticate(credential) {
    if (!credential || typeof credential !== "string") {
      throw new ApiError(400, "Google credential is required")
    }

    const clientId = process.env.GOOGLE_CLIENT_ID

    if (!clientId) {
      throw new ApiError(503, "Google authentication is not configured")
    }

    let payload

    try {
      const ticket = await googleClient.verifyIdToken({
        idToken: credential,
        audience: clientId,
      })

      payload = ticket.getPayload()
    } catch (error) {
      console.error(
        "[Google Auth] Credential verification failed:",
        error.message,
      )
      throw new ApiError(401, "Invalid or expired Google credential")
    }

    if (!payload?.sub || !payload?.email || payload.email_verified !== true) {
      throw new ApiError(401, "Google account verification failed")
    }

    const googleId = payload.sub
    const email = payload.email.toLowerCase().trim()

    console.log("[Google Auth] Verified Google account:", {
      email,
      googleId,
    })

    let user = await User.findOne({ googleId }).select(
      "+password +tokenVersion",
    )

    if (user) {
      logMatchedUser("Google ID", user)

      if (user.isActive === false) {
        throw new ApiError(403, "Your account has been disabled")
      }

      return user
    }

    user = await User.findOne({ email }).select("+password +tokenVersion")

    if (user) {
      logMatchedUser("email", user)

      if (user.isActive === false) {
        throw new ApiError(403, "Your account has been disabled")
      }

      if (user.googleId && user.googleId !== googleId) {
        throw new ApiError(
          409,
          "Another Google account is already connected to this email",
        )
      }

      user.googleId = googleId
      user.authProvider = user.password ? "both" : "google"
      user.emailVerifiedAt = user.emailVerifiedAt || new Date()

      if (!user.avatar && payload.picture) {
        user.avatar = payload.picture
      }

      await user.save()

      return user
    }

    try {
      user = await User.create({
        name: payload.name || email.split("@")[0],
        email,
        googleId,
        avatar: payload.picture || "",
        authProvider: "google",
        emailVerifiedAt: new Date(),
        role: "user",
        subscriptionPlan: "free",
        isActive: true,
      })

      logMatchedUser("new account", user)

      return user
    } catch (error) {
      if (error.code !== 11000) {
        throw error
      }

      const existingUser = await User.findOne({
        $or: [{ googleId }, { email }],
      }).select("+password +tokenVersion")

      if (!existingUser) {
        throw error
      }

      logMatchedUser("duplicate recovery", existingUser)

      if (existingUser.isActive === false) {
        throw new ApiError(403, "Your account has been disabled")
      }

      if (existingUser.googleId && existingUser.googleId !== googleId) {
        throw new ApiError(
          409,
          "This Google account is connected to another user",
        )
      }

      existingUser.googleId = googleId
      existingUser.authProvider = existingUser.password ? "both" : "google"
      existingUser.emailVerifiedAt = existingUser.emailVerifiedAt || new Date()

      if (!existingUser.avatar && payload.picture) {
        existingUser.avatar = payload.picture
      }

      await existingUser.save()

      return existingUser
    }
  },
}
