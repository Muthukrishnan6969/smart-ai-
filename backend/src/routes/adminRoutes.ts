import { Router } from 'express';
import { adminController } from '../controllers/adminController';

const router = Router();

router.get('/overview', adminController.getOverviewStats);
router.get('/users', adminController.getUsers);
router.get('/search-analytics', adminController.getSearchAnalytics);
router.get('/user-interests', adminController.getUserInterests);
router.get('/purchase-intent', adminController.getPurchaseIntent);
router.get('/ai-insights', adminController.getAIInsights);
router.post('/products', adminController.createProduct);
router.delete('/products/:id', adminController.deleteProduct);

export default router;
