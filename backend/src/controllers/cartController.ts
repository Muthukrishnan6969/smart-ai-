import { Request, Response } from 'express';
import { Cart } from '../models/Cart';
import { Product } from '../models/Product';

export const cartController = {
  /**
   * Get user cart
   */
  async getCart(req: Request, res: Response): Promise<void> {
    try {
      const { userId = 'anonymous_user' } = req.query;
      const cart = await Cart.findOne({ userId: String(userId) }).populate('items.productId');

      if (!cart) {
        res.json({ success: true, data: { items: [], total: 0 } });
        return;
      }

      const formattedItems = cart.items
        .filter((item) => item.productId != null)
        .map((item: any) => ({
          product: {
            id: item.productId._id.toString(),
            title: item.productId.title,
            brand: item.productId.brand,
            category: item.productId.category,
            price: item.productId.price,
            images: item.productId.images,
            stock: item.productId.stock,
          },
          quantity: item.quantity,
        }));

      const total = formattedItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );

      res.json({
        success: true,
        data: {
          items: formattedItems,
          total,
        },
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /**
   * Add item to cart
   */
  async addToCart(req: Request, res: Response): Promise<void> {
    try {
      const { userId = 'anonymous_user', productId, quantity = 1 } = req.body;

      if (!productId) {
        res.status(400).json({ success: false, message: 'productId is required' });
        return;
      }

      let cart = await Cart.findOne({ userId: String(userId) });
      if (!cart) {
        cart = new Cart({ userId: String(userId), items: [] });
      }

      const existingIndex = cart.items.findIndex(
        (item) => item.productId.toString() === productId
      );

      if (existingIndex > -1) {
        cart.items[existingIndex].quantity += Number(quantity);
      } else {
        cart.items.push({ productId, quantity: Number(quantity), addedAt: new Date() });
      }

      await cart.save();

      res.json({
        success: true,
        message: 'Product added to cart',
        itemCount: cart.items.length,
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /**
   * Update item quantity
   */
  async updateQuantity(req: Request, res: Response): Promise<void> {
    try {
      const { userId = 'anonymous_user', productId, quantity } = req.body;

      const cart = await Cart.findOne({ userId: String(userId) });
      if (!cart) {
        res.status(404).json({ success: false, message: 'Cart not found' });
        return;
      }

      if (quantity <= 0) {
        cart.items = cart.items.filter((item) => item.productId.toString() !== productId);
      } else {
        const item = cart.items.find((i) => i.productId.toString() === productId);
        if (item) item.quantity = Number(quantity);
      }

      await cart.save();
      res.json({ success: true, message: 'Cart updated' });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /**
   * Remove item from cart
   */
  async removeFromCart(req: Request, res: Response): Promise<void> {
    try {
      const { userId = 'anonymous_user', productId } = req.body;

      const cart = await Cart.findOne({ userId: String(userId) });
      if (!cart) {
        res.status(404).json({ success: false, message: 'Cart not found' });
        return;
      }

      cart.items = cart.items.filter((item) => item.productId.toString() !== productId);
      await cart.save();

      res.json({ success: true, message: 'Product removed from cart' });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /**
   * Clear cart
   */
  async clearCart(req: Request, res: Response): Promise<void> {
    try {
      const { userId = 'anonymous_user' } = req.body;
      await Cart.findOneAndUpdate({ userId: String(userId) }, { items: [] });
      res.json({ success: true, message: 'Cart cleared' });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};
