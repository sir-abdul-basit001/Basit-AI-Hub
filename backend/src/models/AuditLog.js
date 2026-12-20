import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  actor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  action: { type: String, required: true },
  target: String,
  metadata: mongoose.Schema.Types.Mixed,
  requestId: String
}, { timestamps: true });
export default mongoose.model('AuditLog', schema);
