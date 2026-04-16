import { Router } from 'express';
import { getAllPosts, getPostBySlug, getRelatedPosts, getBreakingNews, createPost, updatePost, updatePostStatus, toggleFeatured, deletePost } from '../controllers/postController';
import { protect, restrictTo } from '../middleware/auth';
const router = Router();
router.get('/breaking', getBreakingNews); router.get('/related/:slug', getRelatedPosts); router.get('/', getAllPosts); router.get('/:slug', getPostBySlug);
router.use(protect); router.post('/', restrictTo('admin', 'editor', 'author'), createPost); router.put('/:id', restrictTo('admin', 'editor', 'author'), updatePost); router.patch('/:id/status', restrictTo('admin', 'editor'), updatePostStatus); router.patch('/:id/featured', restrictTo('admin'), toggleFeatured); router.delete('/:id', restrictTo('admin', 'editor'), deletePost);
export default router;
