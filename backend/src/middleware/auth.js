import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { env } from '../config/env.js';
import { AppError, asyncHandler } from '../utils/errors.js';

export const requireAuth = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.access_token;
  if (!token) throw new AppError('Authentication required', 401, 'UNAUTHENTICATED');
  let payload;
  try { payload = jwt.verify(token, env.JWT_SECRET); }
  catch { throw new AppError('Session expired or invalid', 401, 'INVALID_SESSION'); }
  const user = await User.findById(payload.sub);
  if (!user || !user.isActive || user.passwordChangedAt.getTime() > payload.iat * 1000) {
    throw new AppError('Session is no longer valid', 401, 'INVALID_SESSION');
  }
  req.user = user;
  next();
});
export const requireAdmin = (req, res, next) => {
  if (req.user?.role !== 'admin') return next(new AppError('Administrator access required', 403, 'FORBIDDEN'));
  next();
};
