import mongoose, { Schema } from 'mongoose';
import slugify from '../utils/slugify';
const categorySchema = new Schema({
  name: { type: String, required: true, unique: true }, slug: { type: String, unique: true }, description: String, image: String, color: { type: String, default: '#E31E24' }, postCount: { type: Number, default: 0 }, createdAt: { type: Date, default: Date.now },
});
categorySchema.pre('validate', function(next) { if (!this.slug) this.slug = slugify(this.name); next(); });
export default mongoose.models.Category || mongoose.model('Category', categorySchema);
