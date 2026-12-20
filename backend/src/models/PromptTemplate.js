import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: { type: String, index: true },
  prompt: { type: String, required: true },
  isPublic: { type: Boolean, default: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }
}, { timestamps: true });
export default mongoose.model('PromptTemplate', schema);
