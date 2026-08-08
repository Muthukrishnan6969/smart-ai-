import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  title: string;
  brand: string;
  category: string;
  categoryId?: mongoose.Types.ObjectId;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  images: string[];
  description: string;
  purpose: string[];
  specs: Record<string, string>;
  features: string[];
  tags: string[];
  matchScore?: number;
  matchExplanation?: {
    primaryReason: string;
    matchFactors: string[];
    budgetFit: 'UNDER_BUDGET' | 'EXACT' | 'SLIGHTLY_OVER' | 'OVER_BUDGET';
    purposeFit: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    brand: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    category: {
      type: String,
      required: true,
      index: true,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      index: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
      index: true,
    },
    originalPrice: {
      type: Number,
      min: 0,
    },
    rating: {
      type: Number,
      default: 4.5,
      min: 0,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    stock: {
      type: Number,
      default: 25,
    },
    images: {
      type: [String],
      default: [],
    },
    description: {
      type: String,
      required: true,
    },
    purpose: {
      type: [String],
      default: [],
      index: true,
    },
    specs: {
      type: Map,
      of: String,
      default: {},
    },
    features: {
      type: [String],
      default: [],
    },
    tags: {
      type: [String],
      default: [],
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound text index for fast keyword search fallback
ProductSchema.index({
  title: 'text',
  brand: 'text',
  description: 'text',
  purpose: 'text',
  tags: 'text',
});

export const Product = mongoose.model<IProduct>('Product', ProductSchema);
