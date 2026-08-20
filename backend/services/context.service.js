/**
 * services/context.service.js
 *
 * Assembles the full payment context object from all sub-services.
 * This is the single entry-point for context collection that the
 * payment controller calls before invoking the risk engine.
 */

import { collectDeviceContext } from './device.service.js';
import logger from '../utils/logger.js';

const TAG = 'ContextService';

/**
 * Collect the complete transaction context.
 *
 * @param {import('express').Request} req          - Express request
 * @param {{ userId, upiId, amount }} paymentData  - Validated payment payload
 * @param {Object} clientHints                     - Optional browser-sent hints { timezone, platform }
 * @returns {Object} fullContext
 */
export const collectFullContext = (req, paymentData, clientHints = {}) => {
  const { userId, upiId, amount } = paymentData;

  // ── Device & environment context ─────────────────────────────────────
  const deviceContext = collectDeviceContext(req, clientHints);

  // ── Transaction meta ─────────────────────────────────────────────────
  const transactionMeta = {
    userId,
    upiId,
    amount,
    timestamp: new Date().toISOString(),
  };

  const fullContext = {
    transaction: transactionMeta,
    device:      deviceContext,
    location: {
      timezone: deviceContext.timezone,
    },
  };

  logger.debug(TAG, 'Full context collected', { userId, upiId, amount });
  return fullContext;
};

export default { collectFullContext };
