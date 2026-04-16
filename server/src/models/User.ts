import mongoose, { Document, Schema } from "mongoose";
import bcrypt from "bcryptjs";
import crypto from "crypto";
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: string;
  avatar: string;
  bio: string;
  status: string;
  postsCount: number;
  lastActive?: Date;
  passwordChangedAt?: Date;
  passwordResetToken?: string;
  passwordResetExpires?: Date;
  refreshToken?: string;
  createdAt: Date;
  comparePassword(p: string): Promise<boolean>;
  createPasswordResetToken(): string;
}
const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false },
    role: { type: String, default: "subscriber" },
    avatar: { type: String, default: "" },
    bio: { type: String, default: "" },
    status: { type: String, default: "active" },
    postsCount: { type: Number, default: 0 },
    lastActive: Date,
    passwordChangedAt: Date,
    passwordResetToken: String,
    passwordResetExpires: Date,
    refreshToken: { type: String, select: false },
    createdAt: { type: Date, default: Date.now },
  },
  { toJSON: { virtuals: true }, toObject: { virtuals: true } },
);
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});
userSchema.methods.comparePassword = function (p: string) {
  return bcrypt.compare(p, this.password);
};
userSchema.methods.createPasswordResetToken = function () {
  const t = crypto.randomBytes(32).toString("hex");
  this.passwordResetToken = crypto.createHash("sha256").update(t).digest("hex");
  this.passwordResetExpires = new Date(Date.now() + 10 * 60 * 1000);
  return t;
};
export default mongoose.models.User ||
  mongoose.model<IUser>("User", userSchema);
