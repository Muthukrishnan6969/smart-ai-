import mongoose, { Schema, Document } from 'mongoose';

export type IntentLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export interface IPurchaseIntent extends Document {
  userId: string;
  intentScore: number;
  intentLevel: IntentLevel;
  features: {
    searchCount: number;
    viewCount: number;
    avgDurationSecs: number;
    wishlistCount: number;
    cartCount: number;
    purchaseCount: number;
    repeatSearchCount: number;
    categoryInteractions: number;
  };
  calculatedAt: Date;
}

const PurchaseIntentSchema: Schema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    intentScore: {
      type: Number,
      required: true,
      min: 0,
      max: 1,
    },
    intentLevel: {
      type: String,
      enum: ['LOW', 'MEDIUM', 'HIGH'],
      required: true,
    },
    features: {
      searchCount: { type: Number, default: 0 },
      viewCount: { type: Number, default: 0 },
      avgDurationSecs: { type: Number, default: 0 },
      wishlistCount: { type: Number, default: 0 },
      cartCount: { type: Number, default: 0 },
      purchaseCount: { type: Number, default: 0 },
      repeatSearchCount: { type: Number, default: 0 },
      categoryInteractions: { type: Number, default: 0 },
    },
    calculatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export const PurchaseIntent = mongoose.model<IPurchaseIntent>('PurchaseIntent', PurchaseIntentSchema);
