import { Router } from 'express';
import { listPrompts, createPrompt, deletePrompt } from '../controllers/prompt.controller.js';
import { validate } from '../middleware/validate.js';
import { promptSchema } from '../validators/schemas.js';
const router = Router();
router.get('/', listPrompts);
router.post('/', validate(promptSchema), createPrompt);
router.delete('/:id', deletePrompt);
export default router;
