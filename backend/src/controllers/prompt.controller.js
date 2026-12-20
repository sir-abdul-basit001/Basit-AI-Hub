import PromptTemplate from '../models/PromptTemplate.js';
import { asyncHandler, AppError } from '../utils/errors.js';
export const listPrompts = asyncHandler(async (req, res) => {
  const items = await PromptTemplate.find({ $or: [{ isPublic: true }, { createdBy: req.user._id }] }).sort({ category: 1, title: 1 }).limit(100).lean();
  res.json({ items });
});
export const createPrompt = asyncHandler(async (req, res) => {
  const item = await PromptTemplate.create({ ...req.body, isPublic: false, createdBy: req.user._id });
  res.status(201).json({ item });
});
export const deletePrompt = asyncHandler(async (req, res) => {
  const item = await PromptTemplate.findOneAndDelete({ _id: req.params.id, createdBy: req.user._id, isPublic: false });
  if (!item) throw new AppError('Prompt not found', 404);
  res.json({ message: 'Prompt deleted' });
});
