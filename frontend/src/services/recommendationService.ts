import { Product } from '../types';
import { MOCK_PRODUCTS } from './mockData';
import { apiClient } from './api';

// Re-use the same normalization shape as productService
const normalizeProduct = (p: any): Product => ({
  id: p._id || p.id,
  title: p.title,
  brand: p.brand,
  category: p.category,
  categoryId: p.categoryId,
  price: p.price,
  originalPrice: p.originalPrice,
  rating: p.rating ?? 0,
  reviewCount: p.reviewCount ?? 0,
  stock: p.stock ?? 0,
  images:
    Array.isArray(p.images) && p.images.length > 0
      ? p.images
      : ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80'],
  description: p.description ?? '',
  purpose: Array.isArray(p.purpose) ? p.purpose : [],
  specs: p.specs ?? {},
  features: Array.isArray(p.features) ? p.features : [],
  tags: Array.isArray(p.tags) ? p.tags : [],
  matchScore: p.matchScore,
  matchExplanation: p.matchExplanation,
  createdAt: p.createdAt,
});

const MOCK_PERSONALIZED: Product[] = [
  {
    ...MOCK_PRODUCTS[0],
    matchScore: 98,
    matchExplanation: {
      primaryReason: 'High affinity with developer workflows and 16GB+ RAM criteria',
      matchFactors: [
        'User frequently views Developer Laptops',
        'Matches preferred Apple ecosystem',
        'Within high-end productivity budget',
      ],
      budgetFit: 'EXACT',
      purposeFit: 'Coding & Machine Learning',
    },
  },
  {
    ...MOCK_PRODUCTS[3],
    matchScore: 94,
    matchExplanation: {
      primaryReason: 'Frequently paired with laptops for focused workspace',
      matchFactors: [
        'Active Noise Cancelling for productivity',
        'Matches Audio category interest (65%)',
      ],
      budgetFit: 'UNDER_BUDGET',
      purposeFit: 'Deep Focus & Calls',
    },
  },
  {
    ...MOCK_PRODUCTS[7],
    matchScore: 91,
    matchExplanation: {
      primaryReason: 'Portable AI-capable laptop with dedicated OLED screen',
      matchFactors: ['High RAM & Ryzen AI capability', 'Lightweight 1.5kg chassis'],
      budgetFit: 'UNDER_BUDGET',
      purposeFit: 'Portability & Coding',
    },
  },
  {
    ...MOCK_PRODUCTS[5],
    matchScore: 89,
    matchExplanation: {
      primaryReason: 'Recommended monitor upgrade for dual-display coding',
      matchFactors: ['180Hz smooth refresh rate', 'Crisp 1440p resolution for code editor'],
      budgetFit: 'UNDER_BUDGET',
      purposeFit: 'Ergonomic Desk Setup',
    },
  },
];

export const recommendationService = {
  async getPersonalizedRecommendations(): Promise<Product[]> {
    try {
      const res = await apiClient.get('/recommendations/personalized');
      const data: any[] = Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
      if (data.length === 0) return MOCK_PERSONALIZED;
      return data.map(normalizeProduct);
    } catch {
      return MOCK_PERSONALIZED;
    }
  },

  async getTrendingProducts(): Promise<Product[]> {
    try {
      const res = await apiClient.get('/recommendations/trending');
      const data: any[] = Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
      if (data.length === 0) return [MOCK_PRODUCTS[1], MOCK_PRODUCTS[2], MOCK_PRODUCTS[4], MOCK_PRODUCTS[6]];
      return data.map(normalizeProduct);
    } catch {
      return [MOCK_PRODUCTS[1], MOCK_PRODUCTS[2], MOCK_PRODUCTS[4], MOCK_PRODUCTS[6]];
    }
  },

  async getRecentlyViewed(): Promise<Product[]> {
    try {
      const res = await apiClient.get('/recommendations/recently-viewed');
      const data: any[] = Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
      if (data.length === 0) return [MOCK_PRODUCTS[0], MOCK_PRODUCTS[3], MOCK_PRODUCTS[1]];
      return data.map(normalizeProduct);
    } catch {
      return [MOCK_PRODUCTS[0], MOCK_PRODUCTS[3], MOCK_PRODUCTS[1]];
    }
  },
};
