import { Router } from 'express';
import { getAllTags, createTag, deleteTag } from '../controllers/tagController';
import { protect, restrictTo } from '../middleware/auth';
const router = Router();
router.get('/', getAllTags);
router.use(protect); router.post('/', restrictTo('admin', 'editor', 'author'), createTag); router.delete('/:id', restrictTo('admin'), deleteTag);
export default router;
