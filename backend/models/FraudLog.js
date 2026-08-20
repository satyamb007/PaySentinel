import mongoose from 'mongoose';

const fraudLogSchema = new mongoose.Schema(
  {
    transactionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Transaction',
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    upiId: {
      type: String,
      default: '',
    },
    amount: {
      type: Number,
      default: 0,
    },
    riskScore: {
      type: Number,
      required: true,
    },
    decision: {
      type: String,
      enum: ['ALLOW', 'VERIFY', 'HOLD'],
      required: true,
    },
    reasons: {
      type: [String],
      default: [],
    },
    deviceInfo: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,  // createdAt is automatically added
  }
);

export default mongoose.model('FraudLog', fraudLogSchema);
