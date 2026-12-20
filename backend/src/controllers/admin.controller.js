import User from '../models/User.js';
import Usage from '../models/Usage.js';
import AIHistory from '../models/AIHistory.js';
import AuditLog from '../models/AuditLog.js';
import { asyncHandler, AppError } from '../utils/errors.js';
import { PLANS } from '../constants/plans.js';
export const stats = asyncHandler(async (req, res) => {
  const [users, active, requests, tokens] = await Promise.all([
    User.countDocuments(), User.countDocuments({ isActive: true }),
    AIHistory.countDocuments(), Usage.aggregate([{ $group: { _id: null, total: { $sum: '$tokens' } } }])
  ]);
  res.json({ users, active, requests, tokens: tokens[0]?.total || 0 });
});
export const searchUsers = asyncHandler(async (req, res) => {
  const q = String(req.query.q || '').slice(0, 100).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const users = await User.find(q ? { $or: [{ email: { $regex: q, $options: 'i' } }, { name: { $regex: q, $options: 'i' } }] } : {}).select('name email role plan isActive createdAt').limit(50).sort({ createdAt: -1 });
  res.json({ users });
});
export const updateUser = asyncHandler(async (req, res) => {
  const { plan, isActive } = req.body;
  if (plan && !PLANS[plan]) throw new AppError('Invalid plan', 400);
  if (String(req.params.id) === String(req.user._id)) throw new AppError('You cannot modify your own admin account here', 400);
  const user = await User.findById(req.params.id);
  if (!user) throw new AppError('User not found', 404);
  if (plan) user.plan = plan;
  if (typeof isActive === 'boolean') user.isActive = isActive;
  await user.save();
  await AuditLog.create({ actor: req.user._id, action: 'USER_UPDATED', target: user.id, metadata: { plan, isActive }, requestId: req.id });
  res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role, plan: user.plan, isActive: user.isActive } });
});
export const auditLogs = asyncHandler(async (req, res) => {
  const logs = await AuditLog.find().sort({ createdAt: -1 }).limit(100).populate('actor', 'email name');
  res.json({ logs });
});
