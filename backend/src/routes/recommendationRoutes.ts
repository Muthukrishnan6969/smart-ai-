import { Router } from 'express';
import { recommendationController } from '../controllers/recommendationController';

const router = Router();

router.get('/personalized', recommendationController.getPersonalizedRecommendations);
router.get('/category/:category', recommendationController.getCategoryRecommendations);
router.get('/because-you-viewed/:productId', recommendationController.getBecauseYouViewed);

export default router;
