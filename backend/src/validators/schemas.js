import { z } from 'zod';
const password = z.string().min(10).max(128).regex(/[a-z]/).regex(/[A-Z]/).regex(/[0-9]/);
export const registerSchema = z.object({ body: z.object({ name: z.string().trim().min(2).max(80), email: z.string().trim().email().max(254), password }) });
export const loginSchema = z.object({ body: z.object({ email: z.string().trim().email().max(254), password: z.string().min(1).max(128) }) });
export const passwordSchema = z.object({ body: z.object({ currentPassword: z.string().min(1).max(128), newPassword: password }) });
export const aiSchema = z.object({ body: z.object({ prompt: z.string().trim().min(3).max(12000), tone: z.string().trim().min(1).max(40).optional(), language: z.string().trim().min(1).max(40).optional(), length: z.enum(['short','medium','long']).optional(), title: z.string().trim().max(160).optional() }).strict() });
export const profileSchema = z.object({ body: z.object({ name: z.string().trim().min(2).max(80) }).strict() });
export const promptSchema = z.object({ body: z.object({ title: z.string().trim().min(2).max(120), description: z.string().trim().max(300).optional(), category: z.string().trim().min(2).max(60), prompt: z.string().trim().min(3).max(12000) }).strict() });
