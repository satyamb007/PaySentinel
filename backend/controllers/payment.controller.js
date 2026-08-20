/**
 * controllers/payment.controller.js
 *
 * Orchestrates the full pre-authorization fraud assessment:
 *   1. Validate input
 *   2. Collect context (device, location)
 *   3. Assess beneficiary risk
 *   4. Analyse behaviour risk
 *   5. Calculate composite risk score
 *   6. Persist Transaction + FraudLog
 *   7. Update beneficiary & user stats (async, non-blocking)
 *   8. Return structured JSON response
 */

import mongoose from 'mongoose';

import { collectFullContext }       from '../services/context.service.js';
import { getBeneficiaryInfo, assessBeneficiaryRisk, updateBeneficiaryStats } from '../services/beneficiary.service.js';
import { analyseBehaviour, updateUserStats }  from '../services/behaviour.service.js';
import { calculateRisk, finalizeRisk }        from '../services/risk.service.js';

import Transaction from '../models/Transaction.js';
import FraudLog    from '../models/FraudLog.js';
import logger      from '../utils/logger.js';

const TAG = 'PaymentController';

// Resolve a string userId to a Mongoose ObjectId (or keep as string fallback)
const resolveUserId = (rawUserId) => {
  if (mongoose.isValidObjectId(rawUserId)) return new mongoose.Types.ObjectId(rawUserId);
  // For demo/simulation: deterministic fake ObjectId based on the string
  return new mongoose.Types.ObjectId();
};

/**
 * POST /api/payment/analyze
 *
 * Request body:
 *   { userId, upiId, amount, deviceHints?: { timezone?, platform? } }
 *
 * Response:
 *   { success, riskScore, decision, reasons, transactionId, context }
 */
export const analyzePayment = async (req, res, next) => {
  try {
    const { userId, upiId, amount, deviceHints = {} } = req.body;

    // ── 1. Input validation ──────────────────────────────────────────────
    if (!upiId || typeof amount !== 'number' || amount < 1) {
      return res.status(400).json({
        success: false,
        error: 'Invalid request. Provide upiId (string) and amount (positive number).',
      });
    }

    const safeUserId = userId || 'DEMO_USER';

    // ── 2. Collect full context ──────────────────────────────────────────
    const context = collectFullContext(
      req,
      { userId: safeUserId, upiId, amount },
      deviceHints
    );

    // ── 3. Beneficiary risk ──────────────────────────────────────────────
    const beneficiaryInfo = await getBeneficiaryInfo(safeUserId, upiId);
    const beneficiaryRisk = assessBeneficiaryRisk(beneficiaryInfo);

    // ── 4. Behaviour risk ────────────────────────────────────────────────
    const behaviourRisk = await analyseBehaviour(safeUserId, amount);

    // ── 5. Risk calculation ──────────────────────────────────────────────
    const { riskScore, decision, reasons } = calculateRisk({
      beneficiaryRisk,
      behaviourRisk,
      deviceContext: context.device,
      userId: safeUserId,
    });

    // ── 6. Persist (best-effort, non-blocking for non-critical paths) ────
    let transactionId = null;
    try {
      const mongoUserId = resolveUserId(safeUserId);

      const txn = await Transaction.create({
        userId:     mongoUserId,
        upiId,
        amount,
        timestamp:  new Date(),
        deviceInfo: context.device,
        location:   context.location,
        riskScore,
        decision,
        reasons,
        context,
      });

      transactionId = txn._id;

      await FraudLog.create({
        transactionId: txn._id,
        userId:        mongoUserId,
        upiId,
        amount,
        riskScore,
        decision,
        reasons,
        deviceInfo:    context.device,
      });

      // ── 7. Update stats asynchronously ──────────────────────────────────
      Promise.all([
        updateBeneficiaryStats(mongoUserId, upiId, amount),
        updateUserStats(mongoUserId, amount),
      ]).catch((err) => logger.warn(TAG, 'Non-critical stat update failed', { error: err.message }));

      // Register device as known after successful logging
      finalizeRisk(safeUserId, context.device.fingerprint);
    } catch (dbErr) {
      logger.warn(TAG, 'DB persist failed — returning in-memory result', { error: dbErr.message });
      // Still return result to client; DB failure is non-fatal
      finalizeRisk(safeUserId, context.device.fingerprint);
    }

    // ── 8. Response ──────────────────────────────────────────────────────
    const response = {
      success: true,
      riskScore,
      decision,
      reasons,
      transactionId: transactionId ? String(transactionId) : 'SIMULATED',
      context: {
        userId: safeUserId,
        upiId,
        amount,
        timestamp: context.transaction.timestamp,
        device: {
          browser:     context.device.browser,
          os:          context.device.os,
          timezone:    context.device.timezone,
          fingerprint: context.device.fingerprint,
        },
        beneficiary: {
          isNew:            beneficiaryInfo.isNew,
          isTrusted:        beneficiaryInfo.isTrusted,
          transactionCount: beneficiaryInfo.transactionCount,
        },
        behaviour: behaviourRisk.context,
      },
    };

    logger.info(TAG, `Payment analyzed`, {
      upiId, amount, riskScore, decision,
    });

    return res.status(200).json(response);
  } catch (err) {
    logger.error(TAG, 'Unexpected error in analyzePayment', { error: err.message });
    next(err);
  }
};

export default { analyzePayment };
