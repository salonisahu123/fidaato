import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 150 },
    mobile: { type: String, required: true, trim: true, maxlength: 20 },
    service: { type: String, default: '', trim: true, maxlength: 120 },
    subject: { type: String, required: true, trim: true, maxlength: 200 },
    message: { type: String, required: true, trim: true, maxlength: 3000 },
    status: { type: String, enum: ['new', 'in_progress', 'resolved'], default: 'new', index: true },
    ipAddress: { type: String, default: 'unknown' },
  },
  { timestamps: true }
);

export default mongoose.model('Contact', contactSchema);
