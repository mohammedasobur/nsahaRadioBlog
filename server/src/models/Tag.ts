import mongoose, { Schema } from 'mongoose';
const tagSchema = new Schema({ name: { type: String, required: true, unique: true }, slug: { type: String, unique: true }, postCount: { type: Number, default: 0 } });
export default mongoose.models.Tag || mongoose.model('Tag', tagSchema);
