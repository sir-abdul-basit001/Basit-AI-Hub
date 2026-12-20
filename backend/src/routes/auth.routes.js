import { Router } from "express"
import {
  getCsrfToken,
  register,
  login,
  googleLogin,
  logout,
  getMe,
  changePassword,
} from "../controllers/auth.controller.js"
import { protect } from "../middlewares/auth.middleware.js"
import { validate } from "../middlewares/validate.middleware.js"
import {
  authLimiter,
  registerLimiter,
} from "../middlewares/rateLimit.middleware.js"
import {
  registerSchema,
  loginSchema,
  changePasswordSchema,
} from "../validators/auth.validator.js"

const router = Router()

router.get("/csrf", getCsrfToken)

router.post("/register", registerLimiter, validate(registerSchema), register)

router.post("/login", authLimiter, validate(loginSchema), login)

router.post("/google", authLimiter, googleLogin)

router.post("/logout", logout)

router.get("/me", protect, getMe)

router.patch(
  "/change-password",
  protect,
  authLimiter,
  validate(changePasswordSchema),
  changePassword,
)

export default router
