import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
  customerName: String,
  phone: String,
  email: String,
  serviceType: String,
  urgency: String,
  budget: String,
  source: String,
  notes: String,
  status: String,
  nextFollowUpDate: String
}, { timestamps: true });

export default mongoose.models.Lead || mongoose.model('Lead', leadSchema);
