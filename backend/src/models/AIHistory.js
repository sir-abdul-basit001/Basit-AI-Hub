import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  tool: { type: String, required: true, index: true },
  title: { type: String, maxlength: 160, default: 'AI generation' },
  input: { type: mongoose.Schema.Types.Mixed, required: true },
  output: { type: String, required: true },
  model: String,
  inputTokens: { type: Number, default: 0 },
  outputTokens: { type: Number, default: 0 }
}, { timestamps: true });
schema.index({ user: 1, createdAt: -1 });
export default mongoose.model('AIHistory', schema);
