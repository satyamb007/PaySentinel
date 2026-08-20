import { Router } from 'express';
import {
  getTransactions,
  getTransactionById,
  getTransactionStats,
} from '../controllers/transaction.controller.js';

const router = Router();

router.get('/stats', getTransactionStats);
router.get('/',      getTransactions);
router.get('/:id',   getTransactionById);

export default router;
