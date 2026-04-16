import app from './app';
import { connectDB } from './config/db';
import { env } from './config/env';
import './jobs';
connectDB().then(() => app.listen(env.PORT || 5000, () => console.log('Server ready')));
