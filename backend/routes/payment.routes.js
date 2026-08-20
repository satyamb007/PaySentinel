import { Router } from 'express';
import { analyzePayment } from '../controllers/payment.controller.js';

const router = Router();

/**
 * POST /api/payment/analyze
 * Body: { userId?, upiId, amount, deviceHints? }
 */
router.post('/analyze', analyzePayment);

export default router;
