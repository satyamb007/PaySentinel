/**
 * controllers/beneficiary.controller.js
 *
 * Manage beneficiary records.
 */

import Beneficiary from '../models/Beneficiary.js';
import logger      from '../utils/logger.js';

const TAG = 'BeneficiaryController';

/**
 * GET /api/beneficiaries?userId=
 */
export const getBeneficiaries = async (req, res, next) => {
  try {
    const { userId } = req.query;
    const filter = userId ? { userId } : {};
    const beneficiaries = await Beneficiary.find(filter).sort({ transactionCount: -1 }).lean();
    res.json({ success: true, count: beneficiaries.length, beneficiaries });
  } catch (err) {
    logger.error(TAG, 'getBeneficiaries failed', { error: err.message });
    next(err);
  }
};

/**
 * POST /api/beneficiaries/trust
 * Body: { userId, upiId }
 * Marks a beneficiary as trusted.
 */
export const trustBeneficiary = async (req, res, next) => {
  try {
    const { userId, upiId } = req.body;
    if (!userId || !upiId) {
      return res.status(400).json({ success: false, error: 'userId and upiId are required.' });
    }

    const result = await Beneficiary.findOneAndUpdate(
      { userId, upiId },
      { $set: { isTrusted: true } },
      { new: true, upsert: true }
    );

    res.json({ success: true, beneficiary: result });
  } catch (err) {
    logger.error(TAG, 'trustBeneficiary failed', { error: err.message });
    next(err);
  }
};

export default { getBeneficiaries, trustBeneficiary };
