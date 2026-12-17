import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    college: { type: String, required: true, trim: true, maxlength: 180 },
    course: { type: String, required: true, trim: true, maxlength: 80 },
    branch: { type: String, required: true, trim: true, maxlength: 80 },
    semester: { type: String, required: true, trim: true, maxlength: 60 },
    track: { type: String, required: true, trim: true, maxlength: 150 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 150 },
    mobile: { type: String, required: true, trim: true, maxlength: 20 },
    notes: { type: String, default: '', trim: true, maxlength: 2000 },
    status: { type: String, enum: ['pending', 'approved', 'enrolled'], default: 'pending', index: true },
    ipAddress: { type: String, default: 'unknown' },
  },
  { timestamps: true }
);

export default mongoose.model('TrainingRegistration', registrationSchema);
