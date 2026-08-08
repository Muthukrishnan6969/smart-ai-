import { Product, Category } from '../types';
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from './mockData';
import { apiClient } from './api';

// Normalize a category from the backend (which uses _id instead of id)
const normalizeCategory = (cat: any): Category => ({
  id: cat._id || cat.id,
  name: cat.name,
  slug: cat.slug,
  description: cat.description,
  icon: cat.icon,
  productCount: cat.productCount,
});

// Normalize a product from the backend to match frontend types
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

export const productService = {
  async getCategories(): Promise<Category[]> {
    try {
      const res = await apiClient.get('/products/categories');
      const data: any[] = Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
      return data.map(normalizeCategory);
    } catch {
      return MOCK_CATEGORIES;
    }
  },

  async getProducts(categorySlug?: string): Promise<Product[]> {
    try {
      const res = await apiClient.get('/products', {
        params: { category: categorySlug, limit: 50 },
      });
      const data: any[] = Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
      return data.map(normalizeProduct);
    } catch {
      if (categorySlug && categorySlug !== 'all') {
        return MOCK_PRODUCTS.filter(
          (p) => p.category.toLowerCase() === categorySlug.toLowerCase()
        );
      }
      return MOCK_PRODUCTS;
    }
  },

  async getProductById(id: string): Promise<Product | undefined> {
    try {
      const res = await apiClient.get(`/products/${id}`);
      const raw = res.data?.data ?? res.data;
      return normalizeProduct(raw);
    } catch {
      return MOCK_PRODUCTS.find((p) => p.id === id);
    }
  },

  async getSimilarProducts(productId: string): Promise<Product[]> {
    try {
      const res = await apiClient.get(`/products/${productId}/similar`);
      const data: any[] = Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
      return data.map(normalizeProduct);
    } catch {
      const target = MOCK_PRODUCTS.find((p) => p.id === productId);
      if (!target) return MOCK_PRODUCTS.slice(0, 4);
      return MOCK_PRODUCTS.filter(
        (p) =>
          p.id !== productId &&
          (p.category === target.category || p.brand === target.brand)
      ).slice(0, 4);
    }
  },
};
