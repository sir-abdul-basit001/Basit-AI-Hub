import express from "express"
import helmet from "helmet"
import cors from "cors"
import cookieParser from "cookie-parser"
import mongoose from "mongoose"
import mongoSanitize from "express-mongo-sanitize"
import morgan from "morgan"
import { env } from "./config/env.js"
import { connectDB } from "./db/index.js"
import { API_PREFIX, BODY_LIMIT } from "./constants.js"
import { globalLimiter } from "./middlewares/rateLimit.middleware.js"
import { verifyCsrf } from "./middlewares/csrf.middleware.js"
import { notFound, errorHandler } from "./middlewares/error.middleware.js"
import authRoutes from "./routes/auth.routes.js"
import userRoutes from "./routes/user.routes.js"
import aiRoutes from "./routes/ai.routes.js"
import usageRoutes from "./routes/usage.routes.js"
import { ApiResponse } from "./utils/ApiResponse.js"
import { ApiError } from "./utils/ApiError.js"

const app = express()

let dbPromise = null

// Reuses one connection attempt across requests on Vercel
const ensureDB = async (_req, _res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      dbPromise ||= connectDB().finally(() => {
        dbPromise = null
      })
      await dbPromise
    }
    next()
  } catch (error) {
    next(error)
  }
}

app.disable("x-powered-by")
if (env.isProd) app.set("trust proxy", env.TRUST_PROXY_HOPS)

app.use(helmet())

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser clients with no Origin header, block unknown browser origins
      if (!origin || env.clientOrigins.includes(origin))
        return callback(null, true)
      return callback(new ApiError(403, "Origin not allowed by CORS"))
    },
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "X-CSRF-Token"],
  }),
)

if (env.NODE_ENV !== "test") {
  app.use(morgan(env.isProd ? "combined" : "dev"))
}

app.use(globalLimiter)
app.use(express.json({ limit: BODY_LIMIT }))
app.use(express.urlencoded({ extended: false, limit: BODY_LIMIT }))
app.use(cookieParser())
app.use(mongoSanitize())
app.use(express.static("public"))

app.get(`${API_PREFIX}/health`, (_req, res) => {
  res.status(200).json(new ApiResponse(200, { uptime: process.uptime() }, "OK"))
})

app.use(API_PREFIX, verifyCsrf, ensureDB)
app.use(`${API_PREFIX}/auth`, authRoutes)
app.use(`${API_PREFIX}/users`, userRoutes)
app.use(`${API_PREFIX}/ai`, aiRoutes)
app.use(`${API_PREFIX}/usage`, usageRoutes)

app.use(notFound)
app.use(errorHandler)

export default app
