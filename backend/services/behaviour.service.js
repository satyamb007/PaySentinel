/**
 * services/behaviour.service.js
 *
 * Analyses the current transaction against the user's historical behaviour:
 * - Detects unusually large amounts compared to the user's average.
 * - Identifies first-time payments.
 * - Detects late-night high-value transactions.
 */

import User   from '../models/User.js';
import logger from '../utils/logger.js';

const TAG = 'BehaviourService';

// ─── In-memory user store fallback ──────────────────────────────────────────
const inMemoryUsers = new Map(); // key: userId string

/**
 * Load a user's baseline stats from DB (or memory fallback).
 */
const loadUserStats = async (userId) => {
  try {
    const user = await User.findById(userId).select('averageTransactionAmount totalTransactions');
    if (!user) return { averageTransactionAmount: 0, totalTransactions: 0 };
    return {
      averageTransactionAmount: user.averageTransactionAmount || 0,
      totalTransactions:        user.totalTransactions || 0,
    };
  } catch {
    const cached = inMemoryUsers.get(String(userId));
    return cached || { averageTransactionAmount: 0, totalTransactions: 0 };
  }
};

/**
 * Detect whether the hour is considered "late night" (22:00–05:00).
 */
const isLateNight = (date = new Date()) => {
  const hour = date.getHours();
  return hour >= 22 || hour < 5;
};

/**
 * Evaluate the behavioural risk of the current transaction.
 *
 * @param {string|ObjectId} userId
 * @param {number}          amount   - Current transaction amount (INR)
 * @returns {{ risks: string[], penalty: number, context: Object }}
 */
export const analyseBehaviour = async (userId, amount) => {
  const stats   = await loadUserStats(userId);
  const risks   = [];
  let   penalty = 0;
  const now     = new Date();

  // ── First-ever transaction ──────────────────────────────────────────────
  if (stats.totalTransactions === 0) {
    risks.push('First Transaction');
    penalty += 15;
  }

  // ── Amount is significantly above user's average ────────────────────────
  if (stats.averageTransactionAmount > 0) {
    const ratio = amount / stats.averageTransactionAmount;
    if (ratio >= 5) {
      risks.push('Extremely Large Amount (5× avg)');
      penalty += 30;
    } else if (ratio >= 3) {
      risks.push('Large Amount (3× avg)');
      penalty += 20;
    } else if (ratio >= 2) {
      risks.push('Above Average Amount');
      penalty += 10;
    }
  } else if (amount >= 10000) {
    // No history — flag high absolute value
    risks.push('High Absolute Amount (No History)');
    penalty += 20;
  }

  // ── Absolute thresholds ─────────────────────────────────────────────────
  if (amount > 100000) {
    risks.push('Very High Transaction Amount (>1 Lakh)');
    penalty += 15;
  } else if (amount > 50000) {
    risks.push('High Transaction Amount (>50k)');
    penalty += 10;
  }

  // ── Late-night detection ────────────────────────────────────────────────
  if (isLateNight(now) && amount >= 5000) {
    risks.push('Late-Night High-Value Payment');
    penalty += 10;
  }

  const context = {
    userAverage:       stats.averageTransactionAmount,
    totalTransactions: stats.totalTransactions,
    currentAmount:     amount,
    isLateNight:       isLateNight(now),
    timestamp:         now.toISOString(),
  };

  logger.debug(TAG, 'Behaviour analysis complete', { userId, risks, penalty });
  return { risks, penalty, context };
};

/**
 * Update user stats after a transaction is accepted/logged.
 * Recalculates rolling average.
 */
export const updateUserStats = async (userId, amount) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      logger.warn(TAG, 'User not found for stat update', { userId });
      return;
    }

    const newTotal = user.totalTransactions + 1;
    const newAvg   = ((user.averageTransactionAmount * user.totalTransactions) + amount) / newTotal;

    user.totalTransactions        = newTotal;
    user.averageTransactionAmount = Math.round(newAvg);
    await user.save();
  } catch (err) {
    logger.warn(TAG, 'Failed to update user stats in MongoDB — updating in-memory', { error: err.message });
    const key  = String(userId);
    const prev = inMemoryUsers.get(key) || { averageTransactionAmount: 0, totalTransactions: 0 };
    const n    = prev.totalTransactions + 1;
    inMemoryUsers.set(key, {
      totalTransactions:        n,
      averageTransactionAmount: Math.round(((prev.averageTransactionAmount * prev.totalTransactions) + amount) / n),
    });
  }
};

export default { analyseBehaviour, updateUserStats };
