import { env } from "./config/env.js"
import { connectDB, disconnectDB } from "./db/index.js"
import app from "./app.js"

let server

const start = async () => {
  await connectDB()
  server = app.listen(env.PORT, () => {
    console.log(`Server running on port ${env.PORT} (${env.NODE_ENV})`)
  })
}

const shutdown = async (signal) => {
  console.log(`${signal} received. Shutting down.`)
  if (server) server.close()
  await disconnectDB()
  process.exit(0)
}

process.on("SIGINT", () => shutdown("SIGINT"))
process.on("SIGTERM", () => shutdown("SIGTERM"))
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled rejection:", reason?.message || reason)
  shutdown("unhandledRejection")
})

start().catch((err) => {
  console.error(`Startup failed: ${err.message}`)
  process.exit(1)
})
