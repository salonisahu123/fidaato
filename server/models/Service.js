import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    quote: { type: String, required: true, trim: true },
    icon: { type: String, default: 'code', trim: true },
    category: { type: String, required: true, trim: true },
    short: { type: String, required: true, trim: true },
    paragraphs: { type: [String], default: [] },
    highlightsTitle: { type: String, default: 'Key Highlights', trim: true },
    highlights: { type: [String], default: [] },
    deliverables: { type: [String], default: [] },
    sortOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export default mongoose.model('Service', serviceSchema);
