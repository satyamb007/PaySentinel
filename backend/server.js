/**
 * server.js — PaySentinel Express API Server
 *
 * Starts the HTTP server.  MongoDB connection is best-effort:
 * the server still runs in pure in-memory mode if MongoDB is unavailable,
 * allowing development without a local DB.
 */

import 'dotenv/config';
import express from 'express';
import cors    from 'cors';

import connectDB from './config/database.js';
import logger    from './utils/logger.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

// ── Routes
import paymentRoutes     from './routes/payment.routes.js';
import transactionRoutes from './routes/transaction.routes.js';
import beneficiaryRoutes from './routes/beneficiary.routes.js';

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ── Health check ─────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    status:    'ok',
    service:   'PaySentinel API',
    version:   '1.0.0-phase1',
    timestamp: new Date().toISOString(),
  });
});

// ── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/payment',      paymentRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/beneficiaries', beneficiaryRoutes);

// ── 404 + Global Error Handler ───────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ── Boot ─────────────────────────────────────────────────────────────────────
const startServer = async () => {
  // Attempt DB connection (non-fatal)
  await connectDB();

  app.listen(PORT, () => {
    logger.info('Server', `PaySentinel API running on http://localhost:${PORT}`);
    logger.info('Server', 'Endpoints available:');
    logger.info('Server', '  POST   /api/payment/analyze');
    logger.info('Server', '  GET    /api/transactions');
    logger.info('Server', '  GET    /api/transactions/stats');
    logger.info('Server', '  GET    /api/beneficiaries');
    logger.info('Server', '  POST   /api/beneficiaries/trust');
    logger.info('Server', '  GET    /api/health');
  });
};

startServer();

export default app;
