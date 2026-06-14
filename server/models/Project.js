import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, sparse: true },
    category: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    images: [{ type: String }],
    videos: [{ type: String }],
    material: { type: String, default: '' },
    finish: { type: String, default: '' },
    designStyle: { type: String, default: '' },
    customerRequirements: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    beforeImage: { type: String, default: '' },
    afterImage: { type: String, default: '' },
    location: { type: String, default: '' },
    completionYear: { type: Number },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

projectSchema.pre('save', function (next) {
  if (!this.slug && this.title) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  next();
});

export default mongoose.model('Project', projectSchema);
