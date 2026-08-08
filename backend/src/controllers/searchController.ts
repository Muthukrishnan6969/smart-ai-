import { Request, Response } from 'express';
import { Product } from '../models/Product';
import { SearchHistory } from '../models/SearchHistory';
import { aiBridgeService } from '../services/aiBridgeService';

export const searchController = {
  /**
   * Natural Language AI Search
   */
  async searchWithAI(req: Request, res: Response): Promise<void> {
    try {
      const { query, userId = 'anonymous_user' } = req.body;

      if (!query || !query.trim()) {
        res.status(400).json({ success: false, message: 'Query string is required' });
        return;
      }

      // Step 1: Extract Structured Intent via AI NLP Service / Local Fallback
      const intent = await aiBridgeService.extractSearchIntent(query);

      // Step 2: Query candidate products from MongoDB
      const candidateQuery: any = {};

      if (intent.category) {
        candidateQuery.category = { $regex: new RegExp(`^${intent.category}$`, 'i') };
      }

      const allCandidates = await Product.find(candidateQuery);

      // Step 3: Multi-criteria Explainable Scoring Engine
      const scoredResults = allCandidates.map((product) => {
        let score = 50; // Baseline score
        const matchFactors: string[] = [];
        let budgetFit: 'UNDER_BUDGET' | 'EXACT' | 'SLIGHTLY_OVER' | 'OVER_BUDGET' = 'EXACT';

        // Budget scoring
        if (intent.budget?.max) {
          const max = intent.budget.max;
          if (product.price <= max * 0.85) {
            score += 25;
            budgetFit = 'UNDER_BUDGET';
            matchFactors.push(`$${product.price} is well under your $${max} budget`);
          } else if (product.price <= max) {
            score += 20;
            budgetFit = 'EXACT';
            matchFactors.push(`$${product.price} fits your $${max} budget target`);
          } else if (product.price <= max * 1.15) {
            score += 8;
            budgetFit = 'SLIGHTLY_OVER';
            matchFactors.push(`Slightly above $${max} budget but offers premium value`);
          } else {
            score -= 15;
            budgetFit = 'OVER_BUDGET';
          }
        }

        // Purpose matching
        if (intent.purpose && intent.purpose.length > 0) {
          const matchedPurposes = intent.purpose.filter((p) =>
            product.purpose.map((item) => item.toLowerCase()).includes(p.toLowerCase())
          );
          if (matchedPurposes.length > 0) {
            score += matchedPurposes.length * 15;
            matchFactors.push(`Tailored for ${matchedPurposes.join(' and ')}`);
          }
        }

        // Brand matching
        if (intent.brandPreference && intent.brandPreference.length > 0) {
          const brandMatch = intent.brandPreference.some(
            (b) => b.toLowerCase() === product.brand.toLowerCase()
          );
          if (brandMatch) {
            score += 15;
            matchFactors.push(`Matches requested brand: ${product.brand}`);
          }
        }

        // Spec keywords matching (e.g. RAM, GPU, 4K, OLED)
        const productText = `${product.title} ${product.description} ${JSON.stringify(
          product.specs || {}
        )} ${product.tags.join(' ')}`.toLowerCase();

        if (intent.specs) {
          Object.entries(intent.specs).forEach(([key, val]) => {
            if (productText.includes(String(val).toLowerCase())) {
              score += 10;
              matchFactors.push(`Equipped with ${val} ${key}`);
            }
          });
        }

        // Add rating boost
        score += (product.rating - 4.0) * 10;

        // Normalize score between 60 and 99
        const finalScore = Math.min(99, Math.max(62, Math.round(score)));

        const primaryReason =
          matchFactors.length > 0
            ? matchFactors[0]
            : `High overall relevance for "${query}" with ${product.rating}★ rating`;

        return {
          id: product._id.toString(),
          title: product.title,
          brand: product.brand,
          category: product.category,
          price: product.price,
          originalPrice: product.originalPrice,
          rating: product.rating,
          reviewCount: product.reviewCount,
          stock: product.stock,
          images: product.images,
          description: product.description,
          purpose: product.purpose,
          specs: product.specs instanceof Map ? Object.fromEntries(product.specs) : product.specs,
          features: product.features,
          tags: product.tags,
          matchScore: finalScore,
          matchExplanation: {
            primaryReason,
            matchFactors: matchFactors.slice(0, 3),
            budgetFit,
            purposeFit:
              intent.purpose && intent.purpose.length > 0
                ? `Optimized for ${intent.purpose.join(', ')}`
                : 'General All-Around Compatibility',
          },
        };
      });

      // Sort descending by match score
      scoredResults.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));

      // Save search log to SearchHistory collection
      await SearchHistory.create({
        userId,
        query,
        structuredIntent: intent,
        resultCount: scoredResults.length,
      }).catch((e) => console.warn('Could not save search history:', e.message));

      res.json({
        success: true,
        query,
        interpretedRequirements: {
          category: intent.category,
          purpose: intent.purpose,
          budget: intent.budget
            ? { max: intent.budget.max, currency: intent.budget.currency || 'USD' }
            : undefined,
          brandPreference: intent.brandPreference,
          specs: intent.specs,
        },
        data: scoredResults,
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /**
   * Search suggestions autocomplete
   */
  async getSuggestions(req: Request, res: Response): Promise<void> {
    try {
      const { q = '' } = req.query;
      const queryStr = String(q).trim();

      if (!queryStr) {
        res.json({ success: true, data: [] });
        return;
      }

      const products = await Product.find({
        $or: [
          { title: { $regex: queryStr, $options: 'i' } },
          { brand: { $regex: queryStr, $options: 'i' } },
          { category: { $regex: queryStr, $options: 'i' } },
        ],
      })
        .limit(6)
        .select('title brand category');

      const suggestions = products.map((p) => ({
        id: p._id.toString(),
        title: p.title,
        brand: p.brand,
        category: p.category,
      }));

      res.json({ success: true, data: suggestions });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};
