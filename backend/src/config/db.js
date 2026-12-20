import mongoose from "mongoose"
import { env } from "./env.js"

export async function connectDB() {
  try {
    await mongoose.connect(env.MONGO_URI, {
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 15000,
    })

    console.log("")
    console.log("====================================")
    console.log("       BASIT AI HUB DATABASE")
    console.log("====================================")
    console.log("Status       : Connected successfully")
    console.log("Database     :", mongoose.connection.name)
    console.log("Host         :", mongoose.connection.host)
    console.log("Ready State  :", mongoose.connection.readyState)
    console.log("====================================")
    console.log("")
  } catch (error) {
    console.error("")
    console.error("====================================")
    console.error("       DATABASE CONNECTION FAILED")
    console.error("====================================")
    console.error("Error        :", error.message)
    console.error("Database     : MongoDB Atlas")
    console.error("====================================")
    console.error("")

    throw error
  }
}
