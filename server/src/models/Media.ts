import mongoose, { Schema } from 'mongoose';
const mediaSchema = new Schema({ filename: String, url: String, publicId: String, type: String, size: Number, uploadedBy: { type: Schema.Types.ObjectId, ref: 'User' }, createdAt: { type: Date, default: Date.now } });
export default mongoose.models.Media || mongoose.model('Media', mediaSchema);
