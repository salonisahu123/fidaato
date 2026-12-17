import mongoose from 'mongoose';

const siteSettingSchema = new mongoose.Schema(
  {
    sectionKey: { type: String, required: true, unique: true, trim: true },
    payload: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('SiteSetting', siteSettingSchema);
