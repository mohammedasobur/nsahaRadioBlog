import { Router } from 'express';
import { getDashboardStats, getTrafficData } from '../controllers/analyticsController';
import { protect, restrictTo } from '../middleware/auth';
const router = Router();
router.use(protect, restrictTo('admin')); router.get('/dashboard', getDashboardStats); router.get('/traffic', getTrafficData);
export default router;
