/**
 * services/risk.service.js
 *
 * Phase 1: Rule-Based Risk Scoring Engine.
 *
 * Architecture note:
 *   This service is intentionally isolated behind a clean interface.
 *   In Phase 2, replace the `calculateRisk` function with an AI/ML
 *   scoring call — the API contract (input/output shape) stays identical.
 *
 * Scoring weights:
 *   New Beneficiary          +25
 *   Rarely Transacted        +10
 *   Untrusted Beneficiary    + 5
 *   First Transaction        +15
 *   Extremely Large (5× avg) +30
 *   Large Amount (3× avg)    +20
 *   Above Average (2× avg)   +10
 *   High Abs Amount (>1L)    +15
 *   High Abs Amount (>50k)   +10
 *   Late-Night High Value    +10
 *   New Device Fingerprint   +20
 *
 * Decision thresholds:
 *   < 30  → ALLOW
 *   30–70 → VERIFY
 *   > 70  → HOLD
 */

import logger from '../utils/logger.js';

const TAG = 'RiskService';

// ─── Known device fingerprints per user (in-memory, Phase 1 only) ─────────
const knownDeviceFingerprints = new Map(); // key: userId → Set<fingerprint>

const THRESHOLDS = { ALLOW: 30, HOLD: 70 };

/**
 * Derive decision label from numeric score.
 */
const scoreToDecision = (score) => {
  if (score < THRESHOLDS.ALLOW) return 'ALLOW';
  if (score > THRESHOLDS.HOLD)  return 'HOLD';
  return 'VERIFY';
};

/**
 * Check if this device fingerprint is new for the given user.
 */
const isNewDevice = (userId, fingerprint) => {
  const key = String(userId);
  if (!knownDeviceFingerprints.has(key)) {
    knownDeviceFingerprints.set(key, new Set());
  }
  const knownSet = knownDeviceFingerprints.get(key);
  if (fingerprint && fingerprint !== 'Unknown' && !knownSet.has(fingerprint)) {
    return true;
  }
  return false;
};

/**
 * Register the device fingerprint as known after a successful assessment.
 */
const registerDevice = (userId, fingerprint) => {
  const key = String(userId);
  if (!knownDeviceFingerprints.has(key)) {
    knownDeviceFingerprints.set(key, new Set());
  }
  if (fingerprint && fingerprint !== 'Unknown') {
    knownDeviceFingerprints.get(key).add(fingerprint);
  }
};

/**
 * Core risk calculation.
 *
 * @param {{
 *   beneficiaryRisk: { risks: string[], penalty: number },
 *   behaviourRisk:   { risks: string[], penalty: number, context: Object },
 *   deviceContext:   { fingerprint: string, browser: string, os: string, timezone: string, ip: string },
 *   userId:          string,
 * }} input
 *
 * @returns {{
 *   riskScore: number,
 *   decision:  'ALLOW'|'VERIFY'|'HOLD',
 *   reasons:   string[],
 * }}
 */
export const calculateRisk = (input) => {
  const { beneficiaryRisk, behaviourRisk, deviceContext, userId } = input;

  let   totalPenalty = 0;
  const allReasons   = [];

  // ── Aggregate beneficiary penalties ──────────────────────────────────
  totalPenalty += beneficiaryRisk.penalty;
  allReasons.push(...beneficiaryRisk.risks);

  // ── Aggregate behaviour penalties ─────────────────────────────────────
  totalPenalty += behaviourRisk.penalty;
  allReasons.push(...behaviourRisk.risks);

  // ── Device risk ───────────────────────────────────────────────────────
  if (isNewDevice(userId, deviceContext?.fingerprint)) {
    totalPenalty += 20;
    allReasons.push('New Device Detected');
  }

  // ── Cap score at 100 ─────────────────────────────────────────────────
  const riskScore = Math.min(Math.max(Math.round(totalPenalty), 0), 100);
  const decision  = scoreToDecision(riskScore);

  logger.info(TAG, `Risk assessment complete`, { userId, riskScore, decision, reasons: allReasons });

  return { riskScore, decision, reasons: allReasons };
};

/**
 * Call after a payment is logged to mark the device as known.
 */
export const finalizeRisk = (userId, fingerprint) => {
  registerDevice(userId, fingerprint);
};

export default { calculateRisk, finalizeRisk };
