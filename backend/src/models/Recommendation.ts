import mongoose, { Schema, Document } from 'mongoose';

export interface IRecommendation extends Document {
  userId: string;
  productId: mongoose.Types.ObjectId;
  recommendationScore: number;
  explanation: {
    primaryReason: string;
    matchFactors: string[];
    budgetFit: string;
    purposeFit: string;
  };
  generatedAt: Date;
}

const RecommendationSchema: Schema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    productId: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    recommendationScore: {
      type: Number,
      required: true,
    },
    explanation: {
      primaryReason: { type: String, required: true },
      matchFactors: { type: [String], default: [] },
      budgetFit: { type: String, default: 'EXACT' },
      purposeFit: { type: String, default: 'High Alignment' },
    },
    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export const Recommendation = mongoose.model<IRecommendation>('Recommendation', RecommendationSchema);
