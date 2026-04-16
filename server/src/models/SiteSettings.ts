import mongoose, { Schema } from 'mongoose';
const siteSettingsSchema = new Schema({ key: { type: String, default: 'global' }, siteTitle: String, tagline: String, logo: String, primaryColor: String, homepageLayout: String, breakingNewsEnabled: Boolean, breakingNewsItems: [String], seo: Object, social: Object, comments: Object, newsletter: Object });
siteSettingsSchema.statics.getGlobal = function() { return this.findOneAndUpdate({ key: 'global' }, {}, { upsert: true, new: true, setDefaultsOnInsert: true }); };
export default mongoose.models.SiteSettings || mongoose.model('SiteSettings', siteSettingsSchema);
