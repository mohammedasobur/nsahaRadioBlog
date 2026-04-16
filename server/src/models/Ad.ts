import mongoose, { Schema } from 'mongoose';
const adSchema = new Schema({ name: String, code: String, position: String, status: { type: String, default: 'active' }, startDate: Date, endDate: Date, impressions: { type: Number, default: 0 }, clicks: { type: Number, default: 0 } });
export default mongoose.models.Ad || mongoose.model('Ad', adSchema);
