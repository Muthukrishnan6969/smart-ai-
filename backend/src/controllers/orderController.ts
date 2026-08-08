import { Request, Response } from 'express';
import { Order } from '../models/Order';
import { Cart } from '../models/Cart';
import { UserActivity } from '../models/UserActivity';

export const orderController = {
  /**
   * Create a new order (Checkout)
   */
  async createOrder(req: Request, res: Response): Promise<void> {
    try {
      const {
        userId = 'anonymous_user',
        items,
        totalAmount,
        shippingAddress,
      } = req.body;

      if (!items || items.length === 0 || !totalAmount) {
        res.status(400).json({ success: false, message: 'Invalid order payload' });
        return;
      }

      const order = await Order.create({
        userId: String(userId),
        items,
        totalAmount: Number(totalAmount),
        shippingAddress: shippingAddress || {
          fullName: 'Sanjay Developer',
          address: '100 Silicon Way',
          city: 'San Francisco',
          postalCode: '94107',
          country: 'United States',
        },
        status: 'PROCESSING',
      });

      // Clear user cart upon successful purchase
      await Cart.findOneAndUpdate({ userId: String(userId) }, { items: [] });

      // Log PURCHASE activity event for ML purchase intent feedback loop
      await UserActivity.create({
        userId: String(userId),
        activityType: 'PURCHASE',
        timeSpentSeconds: 45,
        metadata: {
          orderId: order._id.toString(),
          totalAmount: order.totalAmount,
          itemCount: items.length,
        },
      });

      res.status(201).json({
        success: true,
        data: {
          id: order._id.toString(),
          userId: order.userId,
          items: order.items,
          totalAmount: order.totalAmount,
          status: order.status,
          shippingAddress: order.shippingAddress,
          createdAt: order.createdAt.toISOString(),
        },
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /**
   * Get user orders
   */
  async getUserOrders(req: Request, res: Response): Promise<void> {
    try {
      const { userId = 'anonymous_user' } = req.query;
      const orders = await Order.find({ userId: String(userId) }).sort({ createdAt: -1 });

      res.json({
        success: true,
        data: orders.map((o) => ({
          id: o._id.toString(),
          userId: o.userId,
          items: o.items,
          totalAmount: o.totalAmount,
          status: o.status,
          shippingAddress: o.shippingAddress,
          createdAt: o.createdAt.toISOString(),
        })),
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};
