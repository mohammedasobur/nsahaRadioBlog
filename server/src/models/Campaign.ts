import mongoose, { Schema } from 'mongoose';
const campaignSchema = new Schema({ subject: String, htmlContent: String, status: { type: String, default: 'draft' }, sentAt: Date, recipientCount: { type: Number, default: 0 }, createdBy: { type: Schema.Types.ObjectId, ref: 'User' }, createdAt: { type: Date, default: Date.now } });
export default mongoose.models.Campaign || mongoose.model('Campaign', campaignSchema);
