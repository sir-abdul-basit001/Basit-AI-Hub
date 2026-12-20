import { Router } from "express"
import {
  runTool,
  listHistory,
  getHistoryItem,
  deleteHistoryItem
} from "../controllers/ai.controller.js"
import { protect } from "../middlewares/auth.middleware.js"
import { validate } from "../middlewares/validate.middleware.js"
import { aiLimiter } from "../middlewares/rateLimit.middleware.js"
import { AI_TOOLS } from "../services/aiTools.js"
import { historyQuerySchema, idParamSchema } from "../validators/ai.validator.js"

const router = Router()

router.use(protect)

router.get("/history", validate(historyQuerySchema, "query"), listHistory)
router.get("/history/:id", validate(idParamSchema, "params"), getHistoryItem)
router.delete("/history/:id", validate(idParamSchema, "params"), deleteHistoryItem)

for (const tool of AI_TOOLS) {
  router.post(`/${tool.path}`, aiLimiter, validate(tool.schema), runTool(tool))
}

export default router
