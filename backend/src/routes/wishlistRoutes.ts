import { Router } from 'express';
import { wishlistController } from '../controllers/wishlistController';

const router = Router();

router.get('/', wishlistController.getWishlist);
router.post('/add', wishlistController.addToWishlist);
router.delete('/remove', wishlistController.removeFromWishlist);

export default router;
