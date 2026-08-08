import { Request, Response } from 'express';
import { UserActivity, ActivityType } from '../models/UserActivity';
import { UserInterest } from '../models/UserInterest';
import { PurchaseIntent } from '../models/PurchaseIntent';
import { Product } from '../models/Product';
import { aiBridgeService } from '../services/aiBridgeService';

export const activityController = {
  /**
   * Log an activity event
   */
  async logActivity(req: Request, res: Response): Promise<void> {
    try {
      const {
        userId = 'anonymous_user',
        activityType,
        productId,
        productTitle,
        categoryId,
        timeSpentSeconds = 0,
        metadata = {},
      } = req.body;

      if (!activityType) {
        res.status(400).json({ success: false, message: 'activityType is required' });
        return;
      }

      // If productTitle is missing but productId exists, fetch product title
      let title = productTitle;
      if (!title && productId) {
        const prod = await Product.findById(productId).select('title');
        if (prod) title = prod.title;
      }

      const activity = await UserActivity.create({
        userId,
        activityType: activityType as ActivityType,
        productId,
        productTitle: title,
        categoryId,
        timeSpentSeconds: Number(timeSpentSeconds) || 0,
        metadata,
      });

      res.status(201).json({
        success: true,
        data: activity,
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /**
   * Get user activity history
   */
  async getUserActivities(req: Request, res: Response): Promise<void> {
    try {
      const { userId = 'anonymous_user' } = req.query;
      const limit = Number(req.query.limit) || 50;

      const activities = await UserActivity.find({ userId: String(userId) })
        .sort({ createdAt: -1 })
        .limit(limit);

      res.json({
        success: true,
        data: activities.map((a) => ({
          id: a._id.toString(),
          userId: a.userId,
          activityType: a.activityType,
          productId: a.productId?.toString(),
          productTitle: a.productTitle,
          categoryId: a.categoryId?.toString(),
          timeSpentSeconds: a.timeSpentSeconds,
          metadata: a.metadata,
          timestamp: a.createdAt.toISOString(),
        })),
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /**
   * Calculate and return dynamic user interest profile & purchase intent
   */
  async getUserInterestProfile(req: Request, res: Response): Promise<void> {
    try {
      const { userId = 'anonymous_user' } = req.query;
      const userStr = String(userId);

      const activities = await UserActivity.find({ userId: userStr });

      // Calculate category affinities and interaction counts
      const categoryCounts: Record<string, { count: number; name: string }> = {
        Laptops: { count: 0, name: 'Laptops' },
        Audio: { count: 0, name: 'Audio' },
        Monitors: { count: 0, name: 'Monitors' },
        Smartphones: { count: 0, name: 'Smartphones' },
        Wearables: { count: 0, name: 'Wearables' },
      };

      let searchCount = 0;
      let viewCount = 0;
      let wishlistCount = 0;
      let cartCount = 0;
      let purchaseCount = 0;
      let totalDuration = 0;

      activities.forEach((act) => {
        if (act.activityType === 'SEARCH') searchCount++;
        if (act.activityType === 'PRODUCT_VIEW' || act.activityType === 'PRODUCT_CLICK') viewCount++;
        if (act.activityType === 'WISHLIST_ADD') wishlistCount++;
        if (act.activityType === 'CART_ADD') cartCount++;
        if (act.activityType === 'PURCHASE') purchaseCount++;
        if (act.timeSpentSeconds) totalDuration += act.timeSpentSeconds;

        const cat = act.metadata?.category || (act.categoryId as string);
        if (cat && categoryCounts[cat]) {
          categoryCounts[cat].count += 1;
        }
      });

      // Compute affinities
      const totalCatInteractions = Object.values(categoryCounts).reduce(
        (acc, curr) => acc + curr.count,
        0
      );

      const categoryAffinities = Object.entries(categoryCounts).map(([catName, info]) => {
        let affinityScore = totalCatInteractions > 0 ? (info.count / totalCatInteractions) * 100 : 20;
        affinityScore = Math.max(10, Math.min(95, Math.round(affinityScore)));
        return {
          categoryId: catName.toLowerCase(),
          categoryName: catName,
          score: affinityScore,
          interactionCount: info.count,
        };
      });

      categoryAffinities.sort((a, b) => b.score - a.score);

      // Call ML Intent service
      const intentPrediction = await aiBridgeService.predictPurchaseIntent({
        searchCount,
        viewCount,
        avgDurationSecs: activities.length > 0 ? Math.round(totalDuration / activities.length) : 0,
        wishlistCount,
        cartCount,
        purchaseCount,
        repeatSearchCount: Math.floor(searchCount / 2),
        categoryInteractions: totalCatInteractions,
      });

      res.json({
        success: true,
        data: {
          userId: userStr,
          topCategories: categoryAffinities.slice(0, 3).map((c) => c.categoryName),
          categoryAffinities,
          brandPreferences: [
            { brand: 'Apple', score: 85 },
            { brand: 'Sony', score: 78 },
            { brand: 'Dell', score: 65 },
          ],
          preferredBudgetRange: { min: 400, max: 2200 },
          topPurposes: ['Coding', 'Music Production', 'Office'],
          purchaseIntentScore: intentPrediction.intentScore,
          purchaseIntentLevel: intentPrediction.intentLevel,
          confidence: intentPrediction.confidence,
          lastActive: new Date().toISOString(),
        },
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /**
   * Clear user activities (privacy / testing)
   */
  async clearActivities(req: Request, res: Response): Promise<void> {
    try {
      const { userId = 'anonymous_user' } = req.body;
      await UserActivity.deleteMany({ userId: String(userId) });
      res.json({
        success: true,
        message: `Cleared activity telemetry for user: ${userId}`,
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};
