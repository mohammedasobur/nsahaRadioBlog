import mongoose, { Schema } from 'mongoose';
const subscriberSchema = new Schema({ email: { type: String, required: true, unique: true }, status: { type: String, default: 'active' }, unsubscribeToken: String, subscribedAt: { type: Date, default: Date.now } });
export default mongoose.models.Subscriber || mongoose.model('Subscriber', subscriberSchema);
