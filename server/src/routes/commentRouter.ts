import { Router } from 'express';
import { getCommentsByPost, createComment, updateCommentStatus, toggleLike, deleteComment, getAllComments } from '../controllers/commentController';
import { protect, restrictTo } from '../middleware/auth';
const router = Router();
router.get('/post/:postId', getCommentsByPost); router.post('/post/:postId', createComment);
router.use(protect); router.patch('/:id/like', toggleLike); router.patch('/:id/status', restrictTo('admin', 'editor'), updateCommentStatus); router.delete('/:id', deleteComment); router.get('/', restrictTo('admin'), getAllComments);
export default router;
