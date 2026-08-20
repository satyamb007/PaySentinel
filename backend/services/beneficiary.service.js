/**
 * services/beneficiary.service.js
 *
 * Handles all beneficiary-related checks:
 * - Lookup existing beneficiary record for a userId + upiId pair.
 * - Determine if the beneficiary is new, trusted, or recurring.
 * - Update beneficiary stats after a transaction completes.
 */

import Beneficiary from '../models/Beneficiary.js';
import logger      from '../utils/logger.js';

const TAG = 'BeneficiaryService';

// ─── In-memory fallback when MongoDB is unavailable ─────────────────────────
const inMemoryBeneficiaries = new Map(); // key: `${userId}:${upiId}`

const memKey = (userId, upiId) => `${userId}:${upiId}`;

/**
 * Look up a beneficiary for a given user + UPI ID.
 * Falls back to an in-memory store if MongoDB is disconnected.
 *
 * @returns {{ isNew, isTrusted, transactionCount, lastTransaction, beneficiary }}
 */
export const getBeneficiaryInfo = async (userId, upiId) => {
  try {
    const beneficiary = await Beneficiary.findOne({ userId, upiId });

    if (!beneficiary) {
      return {
        isNew:            true,
        isTrusted:        false,
        transactionCount: 0,
        lastTransaction:  null,
        beneficiary:      null,
      };
    }

    return {
      isNew:            beneficiary.transactionCount === 0,
      isTrusted:        beneficiary.isTrusted,
      transactionCount: beneficiary.transactionCount,
      lastTransaction:  beneficiary.lastTransaction,
      beneficiary,
    };
  } catch (err) {
    logger.warn(TAG, 'MongoDB unavailable — using in-memory fallback', { error: err.message });

    const key    = memKey(userId, upiId);
    const record = inMemoryBeneficiaries.get(key);

    if (!record) {
      return { isNew: true, isTrusted: false, transactionCount: 0, lastTransaction: null, beneficiary: null };
    }

    return {
      isNew:            record.transactionCount === 0,
      isTrusted:        record.isTrusted || false,
      transactionCount: record.transactionCount,
      lastTransaction:  record.lastTransaction,
      beneficiary:      record,
    };
  }
};

/**
 * Build a human-readable risk summary based on beneficiary info.
 */
export const assessBeneficiaryRisk = (beneficiaryInfo) => {
  const risks   = [];
  let   penalty = 0;

  if (beneficiaryInfo.isNew) {
    risks.push('New Beneficiary');
    penalty += 25;
  } else if (beneficiaryInfo.transactionCount < 3) {
    risks.push('Rarely Transacted Beneficiary');
    penalty += 10;
  }

  if (!beneficiaryInfo.isTrusted) {
    penalty += 5;
  }

  return { risks, penalty };
};

/**
 * Upsert beneficiary record after a completed transaction.
 * Safe-fails if MongoDB is unavailable.
 */
export const updateBeneficiaryStats = async (userId, upiId, amount) => {
  try {
    await Beneficiary.findOneAndUpdate(
      { userId, upiId },
      {
        $inc: { transactionCount: 1, totalAmountTransferred: amount },
        $set: { lastTransaction: new Date() },
        $setOnInsert: { beneficiaryName: 'Unknown', isTrusted: false },
      },
      { upsert: true, new: true }
    );
  } catch (err) {
    logger.warn(TAG, 'Failed to update beneficiary in MongoDB — updating in-memory store', { error: err.message });
    const key    = memKey(userId, upiId);
    const record = inMemoryBeneficiaries.get(key) || { transactionCount: 0, totalAmountTransferred: 0, isTrusted: false };
    inMemoryBeneficiaries.set(key, {
      ...record,
      transactionCount:        record.transactionCount + 1,
      totalAmountTransferred:  record.totalAmountTransferred + amount,
      lastTransaction:         new Date(),
    });
  }
};

export default { getBeneficiaryInfo, assessBeneficiaryRisk, updateBeneficiaryStats };
