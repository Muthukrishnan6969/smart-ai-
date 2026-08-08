import mongoose, { Schema, Document } from 'mongoose';

export interface ISearchHistory extends Document {
  userId: string;
  query: string;
  structuredIntent: Record<string, any>;
  resultCount: number;
  createdAt: Date;
}

const SearchHistorySchema: Schema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    query: {
      type: String,
      required: true,
      trim: true,
    },
    structuredIntent: {
      type: Schema.Types.Mixed,
      default: {},
    },
    resultCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

export const SearchHistory = mongoose.model<ISearchHistory>('SearchHistory', SearchHistorySchema);
