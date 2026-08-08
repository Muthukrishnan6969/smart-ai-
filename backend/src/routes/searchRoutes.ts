import { Router } from 'express';
import { searchController } from '../controllers/searchController';

const router = Router();

router.post('/ai', searchController.searchWithAI);
router.get('/suggestions', searchController.getSuggestions);

export default router;
