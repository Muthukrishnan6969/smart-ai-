import mongoose, { Schema, Document } from 'mongoose';

export interface ICategoryAffinity {
  categoryId: string;
  categoryName: string;
  score: number;
  interactionCount: number;
}

export interface IUserInterest extends Document {
  userId: string;
  categoryAffinities: ICategoryAffinity[];
  brandPreferences: { brand: string; score: number }[];
  preferredBudgetRange: { min: number; max: number };
  topPurposes: string[];
  lastUpdated: Date;
}

const UserInterestSchema: Schema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    categoryAffinities: [
      {
        categoryId: { type: String, required: true },
        categoryName: { type: String, required: true },
        score: { type: Number, default: 0 },
        interactionCount: { type: Number, default: 0 },
      },
    ],
    brandPreferences: [
      {
        brand: { type: String, required: true },
        score: { type: Number, default: 0 },
      },
    ],
    preferredBudgetRange: {
      min: { type: Number, default: 0 },
      max: { type: Number, default: 2000 },
    },
    topPurposes: {
      type: [String],
      default: [],
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export const UserInterest = mongoose.model<IUserInterest>('UserInterest', UserInterestSchema);
