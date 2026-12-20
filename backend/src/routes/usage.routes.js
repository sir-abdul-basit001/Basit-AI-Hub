import { Router } from "express"
import { getUsage } from "../controllers/usage.controller.js"
import { protect } from "../middlewares/auth.middleware.js"

const router = Router()

router.get("/", protect, getUsage)

export default router
