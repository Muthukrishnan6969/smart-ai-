import { Request, Response } from 'express';
import { Wishlist } from '../models/Wishlist';
import { Product } from '../models/Product';

export const wishlistController = {
  /**
   * Get user wishlist
   */
  async getWishlist(req: Request, res: Response): Promise<void> {
    try {
      const { userId = 'anonymous_user' } = req.query;
      const wishlist = await Wishlist.findOne({ userId: String(userId) }).populate('items.productId');

      if (!wishlist) {
        res.json({ success: true, data: [] });
        return;
      }

      const products = wishlist.items
        .filter((item) => item.productId != null)
        .map((item: any) => ({
          id: item.productId._id.toString(),
          title: item.productId.title,
          brand: item.productId.brand,
          category: item.productId.category,
          price: item.productId.price,
          originalPrice: item.productId.originalPrice,
          rating: item.productId.rating,
          reviewCount: item.productId.reviewCount,
          stock: item.productId.stock,
          images: item.productId.images,
          description: item.productId.description,
          purpose: item.productId.purpose,
          specs: item.productId.specs instanceof Map ? Object.fromEntries(item.productId.specs) : item.productId.specs,
          features: item.productId.features,
          tags: item.productId.tags,
        }));

      res.json({ success: true, data: products });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /**
   * Add to wishlist
   */
  async addToWishlist(req: Request, res: Response): Promise<void> {
    try {
      const { userId = 'anonymous_user', productId } = req.body;

      if (!productId) {
        res.status(400).json({ success: false, message: 'productId is required' });
        return;
      }

      let wishlist = await Wishlist.findOne({ userId: String(userId) });
      if (!wishlist) {
        wishlist = new Wishlist({ userId: String(userId), items: [] });
      }

      const exists = wishlist.items.some((item) => item.productId.toString() === productId);
      if (!exists) {
        wishlist.items.push({ productId, addedAt: new Date() });
        await wishlist.save();
      }

      res.json({ success: true, message: 'Product added to wishlist' });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /**
   * Remove from wishlist
   */
  async removeFromWishlist(req: Request, res: Response): Promise<void> {
    try {
      const { userId = 'anonymous_user', productId } = req.body;

      const wishlist = await Wishlist.findOne({ userId: String(userId) });
      if (wishlist) {
        wishlist.items = wishlist.items.filter((item) => item.productId.toString() !== productId);
        await wishlist.save();
      }

      res.json({ success: true, message: 'Product removed from wishlist' });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};
