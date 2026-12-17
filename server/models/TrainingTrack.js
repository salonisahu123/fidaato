import mongoose from 'mongoose';

const trainingTrackSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    quote: { type: String, required: true, trim: true },
    icon: { type: String, default: 'graduation', trim: true },
    duration: { type: String, required: true, trim: true },
    eligibility: { type: String, required: true, trim: true },
    paragraphs: { type: [String], default: [] },
    modules: { type: [String], default: [] },
    sortOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export default mongoose.model('TrainingTrack', trainingTrackSchema);
