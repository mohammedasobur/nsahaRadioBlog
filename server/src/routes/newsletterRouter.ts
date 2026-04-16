import { Router } from 'express';
import { subscribe, unsubscribe, getSubscribers, createCampaign, sendCampaign } from '../controllers/newsletterController';
import { protect, restrictTo } from '../middleware/auth';
const router = Router();
router.post('/subscribe', subscribe); router.get('/unsubscribe/:token', unsubscribe);
router.use(protect, restrictTo('admin')); router.get('/subscribers', getSubscribers); router.post('/campaigns', createCampaign); router.post('/campaigns/:id/send', sendCampaign);
export default router;
