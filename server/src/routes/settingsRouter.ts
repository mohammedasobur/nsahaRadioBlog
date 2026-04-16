import { Router } from 'express';
import { getPublicSettings, getAdminSettings, updateSettings } from '../controllers/settingsController';
import { protect, restrictTo } from '../middleware/auth';
const router = Router();
router.get('/', getPublicSettings);
router.use(protect, restrictTo('admin')); router.get('/admin', getAdminSettings); router.patch('/', updateSettings);
export default router;
