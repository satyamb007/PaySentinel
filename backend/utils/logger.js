/**
 * utils/logger.js
 * Simple structured logger. Swap for winston/pino in production.
 */

const LEVELS = { ERROR: 0, WARN: 1, INFO: 2, DEBUG: 3 };
const currentLevel = process.env.LOG_LEVEL
  ? LEVELS[process.env.LOG_LEVEL.toUpperCase()] ?? LEVELS.INFO
  : LEVELS.INFO;

const timestamp = () => new Date().toISOString();

const format = (level, tag, message, meta) => {
  const base = `[${timestamp()}] [${level}] [${tag}] ${message}`;
  return meta ? `${base} ${JSON.stringify(meta)}` : base;
};

export const logger = {
  error: (tag, message, meta) => {
    if (currentLevel >= LEVELS.ERROR) console.error(format('ERROR', tag, message, meta));
  },
  warn: (tag, message, meta) => {
    if (currentLevel >= LEVELS.WARN) console.warn(format('WARN', tag, message, meta));
  },
  info: (tag, message, meta) => {
    if (currentLevel >= LEVELS.INFO) console.log(format('INFO', tag, message, meta));
  },
  debug: (tag, message, meta) => {
    if (currentLevel >= LEVELS.DEBUG) console.log(format('DEBUG', tag, message, meta));
  },
};

export default logger;
