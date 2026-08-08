import { Router } from 'express';
import { authController } from '../controllers/authController';
import { protect } from '../middleware/authMiddleware';

const router = Router();

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/profile', protect, authController.getProfile);
router.put('/preferences', protect, authController.updatePreferences);

export default router;
