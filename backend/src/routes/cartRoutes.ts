import { Router } from 'express';
import { cartController } from '../controllers/cartController';

const router = Router();

router.get('/', cartController.getCart);
router.post('/add', cartController.addToCart);
router.put('/update', cartController.updateQuantity);
router.delete('/remove', cartController.removeFromCart);
router.post('/clear', cartController.clearCart);

export default router;
