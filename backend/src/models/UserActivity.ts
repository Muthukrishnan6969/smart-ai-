import mongoose, { Schema, Document } from 'mongoose';

export type ActivityType =
  | 'SEARCH'
  | 'PRODUCT_VIEW'
  | 'PRODUCT_CLICK'
  | 'CATEGORY_VIEW'
  | 'WISHLIST_ADD'
  | 'CART_ADD'
  | 'CART_REMOVE'
  | 'PURCHASE'
  | 'TIME_SPENT';

export interface IUserActivity extends Document {
  userId: string;
  activityType: ActivityType;
  productId?: mongoose.Types.ObjectId | string;
  categoryId?: mongoose.Types.ObjectId | string;
  productTitle?: string;
  timeSpentSeconds: number;
  metadata?: Record<string, any>;
  createdAt: Date;
}

const UserActivitySchema: Schema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    activityType: {
      type: String,
      enum: [
        'SEARCH',
        'PRODUCT_VIEW',
        'PRODUCT_CLICK',
        'CATEGORY_VIEW',
        'WISHLIST_ADD',
        'CART_ADD',
        'CART_REMOVE',
        'PURCHASE',
        'TIME_SPENT',
      ],
      required: true,
      index: true,
    },
    productId: {
      type: Schema.Types.Mixed,
      index: true,
    },
    categoryId: {
      type: Schema.Types.Mixed,
    },
    productTitle: {
      type: String,
    },
    timeSpentSeconds: {
      type: Number,
      default: 0,
    },
    metadata: {
      type: Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

export const UserActivity = mongoose.model<IUserActivity>('UserActivity', UserActivitySchema);
