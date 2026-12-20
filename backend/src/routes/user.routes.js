import { Router } from "express"
import { getProfile, updateProfile } from "../controllers/user.controller.js"
import { protect } from "../middlewares/auth.middleware.js"
import { validate } from "../middlewares/validate.middleware.js"
import { updateProfileSchema } from "../validators/user.validator.js"

const router = Router()

router.use(protect)
router.get("/profile", getProfile)
router.patch("/profile", validate(updateProfileSchema), updateProfile)

export default router
