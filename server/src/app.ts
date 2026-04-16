import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { globalErrorHandler } from './middleware/errorHandler';
import authRouter from './routes/authRouter';
import userRouter from './routes/userRouter';
import postRouter from './routes/postRouter';
import categoryRouter from './routes/categoryRouter';
import tagRouter from './routes/tagRouter';
import mediaRouter from './routes/mediaRouter';
import commentRouter from './routes/commentRouter';
import newsletterRouter from './routes/newsletterRouter';
import adRouter from './routes/adRouter';
import settingsRouter from './routes/settingsRouter';
import analyticsRouter from './routes/analyticsRouter';

const app = express();
const allowedOrigins = [env.CLIENT_URL, 'http://localhost:5173', 'http://localhost:8080'];
const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    // Allow server-to-server calls and tools that do not send Origin.
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error(`CORS origin not allowed: ${origin}`));
  },
  credentials: true,
};
app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
app.use(express.json());
app.get('/api/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime(), timestamp: new Date().toISOString() }));
app.use('/api/auth', authRouter);
app.use('/api/users', userRouter);
app.use('/api/posts', postRouter);
app.use('/api/categories', categoryRouter);
app.use('/api/tags', tagRouter);
app.use('/api/media', mediaRouter);
app.use('/api/comments', commentRouter);
app.use('/api/newsletter', newsletterRouter);
app.use('/api/ads', adRouter);
app.use('/api/settings', settingsRouter);
app.use('/api/analytics', analyticsRouter);
app.all('/api/*', (req, res) => res.status(404).json({ status: 'fail', message: `Route ${req.originalUrl} not found` }));
app.use(globalErrorHandler);
export default app;
