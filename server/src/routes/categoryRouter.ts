import { Router } from 'express';
import { getAllCategories, getCategoryBySlug, createCategory, updateCategory, deleteCategory } from '../controllers/categoryController';
import { protect, restrictTo } from '../middleware/auth';
const router = Router();
router.get('/', getAllCategories); router.get('/:slug', getCategoryBySlug);
router.use(protect); router.post('/', restrictTo('admin', 'editor'), createCategory); router.put('/:id', restrictTo('admin', 'editor'), updateCategory); router.delete('/:id', restrictTo('admin'), deleteCategory);
export default router;
