import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 140 },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  excerpt: { type: String, required: true, trim: true, maxlength: 320 },
  content: { type: String, required: true, maxlength: 100000 },
  category: { type: String, required: true, trim: true, maxlength: 80 },
  featuredImage: {
    url: { type: String, trim: true, maxlength: 1000 },
    alt: { type: String, trim: true, maxlength: 180 },
    width: { type: Number, min: 1, max: 12000 },
    height: { type: Number, min: 1, max: 12000 }
  },
  seo: {
    title: { type: String, trim: true, maxlength: 60 },
    description: { type: String, trim: true, maxlength: 160 },
    focusKeyword: { type: String, trim: true, maxlength: 100 },
    keywords: [{ type: String, trim: true, maxlength: 80 }]
  },
  status: { type: String, enum: ['draft', 'published'], default: 'draft', index: true },
  publishedAt: Date,
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'AdminUser', required: true }
}, { timestamps: true });

schema.index({ status: 1, publishedAt: -1 });
schema.index({ title: 'text', excerpt: 'text', category: 'text' });

export default mongoose.model('BlogPost', schema);
