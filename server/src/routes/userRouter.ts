import { Router } from 'express';
import { getAllUsers, getUserById, updateUserRole, updateUserStatus, deleteUser } from '../controllers/userController';
import { protect, restrictTo } from '../middleware/auth';
const router = Router();
router.use(protect, restrictTo('admin'));
router.get('/', getAllUsers); router.get('/:id', getUserById); router.patch('/:id/role', updateUserRole); router.patch('/:id/status', updateUserStatus); router.delete('/:id', deleteUser);
export default router;
