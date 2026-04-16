import mongoose, { Schema } from "mongoose";
import slugify from "../utils/slugify";
const postSchema = new Schema({
  title: { type: String, required: true },
  slug: { type: String, unique: true },
  content: { type: String, required: true },
  excerpt: String,
  featuredImage: String,
  category: { type: Schema.Types.ObjectId, ref: "Category", required: true },
  tags: [{ type: Schema.Types.ObjectId, ref: "Tag" }],
  author: { type: Schema.Types.ObjectId, ref: "User", required: true },
  status: { type: String, default: "draft" },
  publishedAt: Date,
  featured: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
  readTime: String,
  createdAt: { type: Date, default: Date.now },
});
postSchema.pre("validate", function (next) {
  if (!this.slug) this.slug = slugify(this.title);
  next();
});
export default mongoose.models.Post || mongoose.model("Post", postSchema);
