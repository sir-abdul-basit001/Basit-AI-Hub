import { Router } from 'express';
import { stats, searchUsers, updateUser, auditLogs } from '../controllers/admin.controller.js';
const router = Router();
router.get('/stats', stats);
router.get('/users', searchUsers);
router.patch('/users/:id', updateUser);
router.get('/audit-logs', auditLogs);
export default router;
