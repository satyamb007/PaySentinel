import mongoose from 'mongoose';

const beneficiarySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    upiId: {
      type: String,
      required: true,
      trim: true,
    },
    beneficiaryName: {
      type: String,
      trim: true,
      default: 'Unknown',
    },
    transactionCount: {
      type: Number,
      default: 0,
    },
    totalAmountTransferred: {
      type: Number,
      default: 0,
    },
    lastTransaction: {
      type: Date,
      default: null,
    },
    isTrusted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Compound index: one beneficiary record per user+upiId pair
beneficiarySchema.index({ userId: 1, upiId: 1 }, { unique: true });

export default mongoose.model('Beneficiary', beneficiarySchema);
