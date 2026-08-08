import { Router } from 'express';
import { activityController } from '../controllers/activityController';

const router = Router();

router.post('/log', activityController.logActivity);
router.get('/user-activities', activityController.getUserActivities);
router.get('/user-profile', activityController.getUserInterestProfile);
router.post('/clear', activityController.clearActivities);

export default router;
