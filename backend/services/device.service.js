/**
 * services/device.service.js
 *
 * Collects and normalizes device context from the incoming HTTP request
 * and optional client-supplied hints.
 * No external deps — pure string parsing.
 */

/**
 * Parse a user-agent string into basic browser + OS info.
 */
const parseUserAgent = (ua = '') => {
  let browser = 'Unknown';
  let os      = 'Unknown';

  if (!ua) return { browser, os };

  // Browser detection (order matters — Edge/OPR before Chrome)
  if (/Edg\//.test(ua))        browser = 'Edge';
  else if (/OPR\//.test(ua))   browser = 'Opera';
  else if (/Chrome\//.test(ua)) browser = 'Chrome';
  else if (/Firefox\//.test(ua)) browser = 'Firefox';
  else if (/Safari\//.test(ua)) browser = 'Safari';
  else if (/MSIE|Trident/.test(ua)) browser = 'Internet Explorer';

  // OS detection
  if (/Windows NT/.test(ua))        os = 'Windows';
  else if (/Mac OS X/.test(ua))     os = 'macOS';
  else if (/Android/.test(ua))      os = 'Android';
  else if (/iPhone|iPad/.test(ua))  os = 'iOS';
  else if (/Linux/.test(ua))        os = 'Linux';

  return { browser, os };
};

/**
 * Extract the real client IP, respecting common proxy headers.
 */
const extractIP = (req) => {
  const forwarded = req.headers['x-forwarded-for'];
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || '0.0.0.0';
};

/**
 * Generate a lightweight device fingerprint from headers.
 * In production, use a proper fingerprinting library (FingerprintJS etc.).
 */
const generateFingerprint = (req) => {
  const ua       = req.headers['user-agent']      || '';
  const lang     = req.headers['accept-language'] || '';
  const encoding = req.headers['accept-encoding'] || '';
  const raw      = `${ua}|${lang}|${encoding}`;

  // Simple djb2-style hash (no crypto dependency needed)
  let hash = 5381;
  for (let i = 0; i < raw.length; i++) {
    hash = ((hash << 5) + hash) + raw.charCodeAt(i);
    hash |= 0; // 32-bit int
  }
  return Math.abs(hash).toString(16);
};

/**
 * Build the full DeviceContext object.
 *
 * @param {import('express').Request} req  - Express request object
 * @param {Object} clientHints            - Optional hints sent from the browser
 *   { timezone?, platform? }
 * @returns {Object} deviceContext
 */
export const collectDeviceContext = (req, clientHints = {}) => {
  const ua            = req.headers['user-agent'] || '';
  const { browser, os } = parseUserAgent(ua);
  const ip            = extractIP(req);
  const fingerprint   = generateFingerprint(req);
  const timezone      = clientHints.timezone || req.headers['x-timezone'] || 'Unknown';
  const platform      = clientHints.platform || os;

  const deviceContext = {
    browser,
    os,
    platform,
    timezone,
    fingerprint,
    ip,
    userAgent: ua,
  };

  return deviceContext;
};

export default { collectDeviceContext };
