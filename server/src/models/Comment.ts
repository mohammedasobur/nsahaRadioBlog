import mongoose, { Schema } from 'mongoose';
const commentSchema = new Schema({ post: { type: Schema.Types.ObjectId, ref: 'Post', required: true }, author: { type: Schema.Types.ObjectId, ref: 'User' }, guestName: String, guestEmail: String, content: { type: String, required: true }, status: { type: String, default: 'pending' }, likes: { type: Number, default: 0 }, likedBy: [{ type: Schema.Types.ObjectId, ref: 'User' }], createdAt: { type: Date, default: Date.now } });
export default mongoose.models.Comment || mongoose.model('Comment', commentSchema);
