import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  plan: { type: String, enum: ['FREE', 'PRO', 'BUSINESS'], default: 'FREE' },
  status: { type: String, enum: ['active', 'cancelled'], default: 'active' },
  assignedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }
}, { timestamps: true });
export default mongoose.model('Subscription', schema);
