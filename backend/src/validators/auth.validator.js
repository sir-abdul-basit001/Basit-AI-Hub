import { z } from "zod"

const password = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(72, "Password must be at most 72 characters")
  .regex(/[A-Za-z]/, "Password must contain a letter")
  .regex(/\d/, "Password must contain a number")

const name = z.string().trim().min(2).max(50)
const email = z.string().trim().toLowerCase().email().max(254)

export const registerSchema = z.object({ name, email, password }).strict()

export const loginSchema = z
  .object({ email, password: z.string().min(1).max(72) })
  .strict()

export const changePasswordSchema = z
  .object({ currentPassword: z.string().min(1).max(72), newPassword: password })
  .strict()
  .refine((d) => d.currentPassword !== d.newPassword, {
    message: "New password must be different from the current one",
    path: ["newPassword"]
  })
