/**
 * controllers/transaction.controller.js
 *
 * CRUD endpoints for transaction records.
 * All writes happen in payment.controller — this is read-only.
 */

import Transaction from '../models/Transaction.js';
import logger      from '../utils/logger.js';

const TAG = 'TransactionController';

/**
 * GET /api/transactions
 * Returns latest 50 transactions, newest first.
 * Accepts optional query: ?userId=&limit=&decision=
 */
export const getTransactions = async (req, res, next) => {
  try {
    const { userId, decision, limit = 50 } = req.query;
    const filter = {};
    if (userId)   filter.userId   = userId;
    if (decision) filter.decision = decision.toUpperCase();

    const transactions = await Transaction.find(filter)
      .sort({ createdAt: -1 })
      .limit(Math.min(Number(limit), 200))
      .lean();

    res.json({ success: true, count: transactions.length, transactions });
  } catch (err) {
    logger.error(TAG, 'getTransactions failed', { error: err.message });
    next(err);
  }
};

/**
 * GET /api/transactions/:id
 */
export const getTransactionById = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id).lean();
    if (!transaction) {
      return res.status(404).json({ success: false, error: 'Transaction not found' });
    }
    res.json({ success: true, transaction });
  } catch (err) {
    logger.error(TAG, 'getTransactionById failed', { error: err.message });
    next(err);
  }
};

/**
 * GET /api/transactions/stats
 * Summary counts per decision type.
 */
export const getTransactionStats = async (req, res, next) => {
  try {
    const stats = await Transaction.aggregate([
      {
        $group: {
          _id:          '$decision',
          count:        { $sum: 1 },
          totalAmount:  { $sum: '$amount' },
          avgRiskScore: { $avg: '$riskScore' },
        },
      },
    ]);
    res.json({ success: true, stats });
  } catch (err) {
    logger.error(TAG, 'getTransactionStats failed', { error: err.message });
    next(err);
  }
};

export default { getTransactions, getTransactionById, getTransactionStats };
