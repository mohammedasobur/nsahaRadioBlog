import { connectDB } from './config/db';
import User from './models/User';
import { env } from './config/env';
connectDB().then(async () => {
  try {
    await User.create({ name: 'Admin', email: env.ADMIN_SEED_EMAIL, password: env.ADMIN_SEED_PASSWORD, role: 'admin' });
    console.log('Admin seeded');
  } catch (err) { console.error('Admin already exists'); }
  process.exit(0);
});
