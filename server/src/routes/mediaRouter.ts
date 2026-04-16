import { Router } from 'express';
import { uploadMedia, getAllMedia, updateMedia, deleteMedia } from '../controllers/mediaController';
import { protect, restrictTo } from '../middleware/auth';
import { uploadSingleFile } from '../middleware/upload';
const router = Router();
router.use(protect); router.post('/upload', restrictTo('admin', 'editor', 'author'), uploadSingleFile, uploadMedia); router.get('/', restrictTo('admin', 'editor', 'author'), getAllMedia); router.patch('/:id', restrictTo('admin', 'editor', 'author'), updateMedia); router.delete('/:id', restrictTo('admin', 'editor'), deleteMedia);
export default router;
