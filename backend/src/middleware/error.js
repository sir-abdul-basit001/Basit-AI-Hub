import { env } from '../config/env.js';
export function notFound(req, res) { res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Route not found' }, requestId: req.id }); }
export function errorHandler(err, req, res, next) {
  const status = err.status || (err.name === 'CastError' ? 400 : 500);
  if (status >= 500) console.error({ requestId: req.id, message: err.message });
  res.status(status).json({ error: { code: err.code || 'INTERNAL_ERROR', message: status >= 500 && env.NODE_ENV === 'production' ? 'Something went wrong' : err.message }, requestId: req.id });
}
