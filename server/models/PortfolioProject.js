import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, enum: ['web', 'software', 'enterprise', 'marketing'], default: 'web', index: true },
    categoryLabel: { type: String, required: true, trim: true },
    clientName: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    tags: { type: [String], default: [] },
    bannerVariant: { type: String, enum: ['', 'alt-1', 'alt-2', 'alt-3'], default: '' },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('PortfolioProject', portfolioSchema);
