import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import User from '../../models/User.js';
import { env } from '../../config/env.js';
import { AppError } from '../../utils/errors.js';

export async function register({ name, email, password }) {
  const normalized = email.toLowerCase();
  if (await User.exists({ email: normalized })) throw new AppError('Email already registered', 409, 'EMAIL_EXISTS');
  const admins = env.ADMIN_EMAILS.split(',').map(x => x.trim().toLowerCase()).filter(Boolean);
  const user = await User.create({ name, email: normalized, passwordHash: await argon2.hash(password), role: admins.includes(normalized) ? 'admin' : 'user' });
  return user;
}
export async function authenticate(email, password) {
  const user = await User.findOne({ email: email.toLowerCase() }).select('+passwordHash');
  if (!user || !(await argon2.verify(user.passwordHash, password))) throw new AppError('Invalid email or password', 401, 'INVALID_CREDENTIALS');
  if (!user.isActive) throw new AppError('Account suspended', 403, 'ACCOUNT_SUSPENDED');
  const token = jwt.sign({ sub: user.id }, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
  return { user, token };
}
export async function changePassword(user, currentPassword, newPassword) {
  const full = await User.findById(user.id).select('+passwordHash');
  if (!(await argon2.verify(full.passwordHash, currentPassword))) throw new AppError('Current password is incorrect', 400, 'PASSWORD_MISMATCH');
  full.passwordHash = await argon2.hash(newPassword);
  full.passwordChangedAt = new Date();
  await full.save();
}
