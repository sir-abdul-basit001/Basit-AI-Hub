import mongoose from "mongoose"
import { env } from "../config/env.js"
import { DB_NAME } from "../constants.js"

export const connectDB = async () => {
  mongoose.set("strictQuery", true)

  try {
    const conn = await mongoose.connect(env.MONGO_URI, {
      dbName: DB_NAME,
      serverSelectionTimeoutMS: 10000,
    })

    console.log("")
    console.log("========================================")
    console.log("          BASIT AI HUB DATABASE")
    console.log("========================================")
    console.log("Status      : Connected successfully")
    console.log("Database    :", conn.connection.name)
    console.log("Host        :", conn.connection.host)
    console.log("Ready State :", conn.connection.readyState)
    console.log("========================================")
    console.log("")

    return conn
  } catch (error) {
    console.error("")
    console.error("========================================")
    console.error("       DATABASE CONNECTION FAILED")
    console.error("========================================")
    console.error("Error:", error.message)
    console.error("========================================")
    console.error("")

    throw error
  }
}

export const disconnectDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close()
    console.log("MongoDB disconnected successfully")
  }
}
