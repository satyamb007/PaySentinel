import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    beneficiaryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Beneficiary',
      default: null,
    },
    upiId: {
      type: String,
      required: true,
      trim: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 1,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
    deviceInfo: {
      browser:   { type: String, default: 'Unknown' },
      os:        { type: String, default: 'Unknown' },
      platform:  { type: String, default: 'Unknown' },
      timezone:  { type: String, default: 'Unknown' },
      fingerprint: { type: String, default: 'Unknown' },
      ip:        { type: String, default: '0.0.0.0' },
    },
    location: {
      timezone: { type: String, default: 'Unknown' },
    },
    riskScore: {
      type: Number,
      default: 0,
    },
    decision: {
      type: String,
      enum: ['ALLOW', 'VERIFY', 'HOLD'],
      default: 'ALLOW',
    },
    reasons: {
      type: [String],
      default: [],
    },
    context: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

export default mongoose.model('Transaction', transactionSchema);
