import { Router } from 'express';
import { getActiveAds, createAd, getAllAds, updateAd, deleteAd, trackImpression, trackClick } from '../controllers/adController';
import { protect, restrictTo } from '../middleware/auth';
const router = Router();
router.get('/active', getActiveAds); router.patch('/:id/impression', trackImpression); router.patch('/:id/click', trackClick);
router.use(protect, restrictTo('admin')); router.get('/', getAllAds); router.post('/', createAd); router.put('/:id', updateAd); router.delete('/:id', deleteAd);
export default router;
