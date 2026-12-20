import crypto from 'node:crypto';
import { AppError } from '../utils/errors.js';
import { env } from '../config/env.js';
const SAFE = new Set(['GET', 'HEAD', 'OPTIONS']);
export function csrfToken(req, res) {
  let token = req.cookies?.csrf_token;
  if (!token) {
    token = crypto.randomBytes(32).toString('hex');
    res.cookie('csrf_token', token, { httpOnly: false, secure: env.COOKIE_SECURE, sameSite: env.COOKIE_SAMESITE, path: '/', ...(env.COOKIE_DOMAIN ? { domain: env.COOKIE_DOMAIN } : {}) });
  }
  return token;
}
export function requireCsrf(req, res, next) {
  if (SAFE.has(req.method)) return next();
  const cookie = req.cookies?.csrf_token;
  const header = req.get('x-csrf-token');
  if (!cookie || !header || cookie.length !== header.length || !crypto.timingSafeEqual(Buffer.from(cookie), Buffer.from(header))) {
    return next(new AppError('Invalid CSRF token', 403, 'CSRF_INVALID'));
  }
  next();
}
