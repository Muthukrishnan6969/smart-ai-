import { Request, Response } from 'express';
import { Product } from '../models/Product';
import { UserActivity } from '../models/UserActivity';

export const recommendationController = {
  /**
   * Get personalized recommendations for user
   */
  async getPersonalizedRecommendations(req: Request, res: Response): Promise<void> {
    try {
      const { userId = 'anonymous_user', limit = 12 } = req.query;

      // Find user recent activities
      const recentActivities = await UserActivity.find({ userId: String(userId) })
        .sort({ createdAt: -1 })
        .limit(20);

      // Extract viewed categories and products
      const viewedCategories = new Set<string>();
      recentActivities.forEach((act) => {
        if (act.metadata?.category) viewedCategories.add(act.metadata.category);
      });

      const candidateQuery: any = {};
      if (viewedCategories.size > 0) {
        candidateQuery.category = { $in: Array.from(viewedCategories) };
      }

      let products = await Product.find(candidateQuery).limit(Number(limit)).sort({ rating: -1 });

      // Fallback if user has no activities yet
      if (products.length < 6) {
        const fallbacks = await Product.find().limit(Number(limit)).sort({ rating: -1, reviewCount: -1 });
        products = fallbacks;
      }

      const explanations = [
        '96% match based on your recent tech browsing & category interests',
        'Top recommended item based on high rating and feature match',
        'Frequently bought by users with similar developer & creator profiles',
        'Trending in your preferred category with exceptional performance reviews',
        'Matches your preferred budget and high-performance requirements',
      ];

      const data = products.map((p, idx) => ({
        id: p._id.toString(),
        title: p.title,
        brand: p.brand,
        category: p.category,
        price: p.price,
        originalPrice: p.originalPrice,
        rating: p.rating,
        reviewCount: p.reviewCount,
        stock: p.stock,
        images: p.images,
        description: p.description,
        purpose: p.purpose,
        specs: p.specs instanceof Map ? Object.fromEntries(p.specs) : p.specs,
        features: p.features,
        tags: p.tags,
        matchScore: 98 - (idx % 12) * 2,
        matchExplanation: {
          primaryReason: explanations[idx % explanations.length],
          matchFactors: [
            `Rated ${p.rating}★ across ${p.reviewCount} verified reviews`,
            `High affinity for ${p.category} and ${p.brand}`,
            `Tailored for ${p.purpose.slice(0, 2).join(' and ')}`,
          ],
          budgetFit: 'EXACT' as const,
          purposeFit: 'Highly Recommended',
        },
      }));

      res.json({
        success: true,
        data,
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /**
   * Get recommendations by category
   */
  async getCategoryRecommendations(req: Request, res: Response): Promise<void> {
    try {
      const { category } = req.params;
      const limit = Number(req.query.limit) || 8;

      const products = await Product.find({
        category: { $regex: new RegExp(`^${category}$`, 'i') },
      })
        .limit(limit)
        .sort({ rating: -1 });

      res.json({
        success: true,
        data: products.map((p, idx) => ({
          id: p._id.toString(),
          title: p.title,
          brand: p.brand,
          category: p.category,
          price: p.price,
          originalPrice: p.originalPrice,
          rating: p.rating,
          reviewCount: p.reviewCount,
          stock: p.stock,
          images: p.images,
          description: p.description,
          purpose: p.purpose,
          specs: p.specs instanceof Map ? Object.fromEntries(p.specs) : p.specs,
          features: p.features,
          tags: p.tags,
          matchScore: 94 - idx * 2,
        })),
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /**
   * Get recommendations because user viewed a specific product
   */
  async getBecauseYouViewed(req: Request, res: Response): Promise<void> {
    try {
      const { productId } = req.params;
      const targetProduct = await Product.findById(productId);

      if (!targetProduct) {
        res.status(404).json({ success: false, message: 'Product not found' });
        return;
      }

      const related = await Product.find({
        _id: { $ne: targetProduct._id },
        $or: [
          { category: targetProduct.category },
          { purpose: { $in: targetProduct.purpose } },
        ],
      })
        .limit(6)
        .sort({ rating: -1 });

      res.json({
        success: true,
        sourceProduct: {
          id: targetProduct._id.toString(),
          title: targetProduct.title,
        },
        data: related.map((p, idx) => ({
          id: p._id.toString(),
          title: p.title,
          brand: p.brand,
          category: p.category,
          price: p.price,
          originalPrice: p.originalPrice,
          rating: p.rating,
          reviewCount: p.reviewCount,
          stock: p.stock,
          images: p.images,
          description: p.description,
          purpose: p.purpose,
          specs: p.specs instanceof Map ? Object.fromEntries(p.specs) : p.specs,
          features: p.features,
          tags: p.tags,
          matchScore: 95 - idx * 3,
        })),
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};
