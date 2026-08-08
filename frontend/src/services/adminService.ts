import { AIInsight, User, Product } from '../types';
import { MOCK_AI_INSIGHTS, MOCK_USER, MOCK_ADMIN_USER, MOCK_PRODUCTS } from './mockData';
import { apiClient } from './api';

export interface AdminMetrics {
  totalUsers: number;
  activeUsers: number;
  totalProducts: number;
  totalSearches: number;
  highIntentUsersCount: number;
  totalOrders: number;
  totalRevenue: number;
}

// Normalize backend /admin/overview response into the shape AdminDashboard expects
const buildDashboardStats = (overview: any, searchData: any) => {
  const d = overview?.data ?? overview ?? {};
  const s = searchData?.data ?? searchData ?? {};

  return {
    // KPI cards
    totalSearches: d.totalSearches ?? s.totalQueries ?? 8940,
    highIntentUsers: d.highIntentUsers ?? 342,
    totalProducts: d.totalProducts ?? 52,
    totalInteractions: d.activeRecommendations ?? 12450,

    // Search Volume chart  (7-day daily data)
    searchTrends: (d.dailyMetrics ?? [
      { date: 'Mon', searches: 340, recommendations: 1200, conversions: 24, revenue: 3840 },
      { date: 'Tue', searches: 420, recommendations: 1450, conversions: 31, revenue: 4960 },
      { date: 'Wed', searches: 510, recommendations: 1780, conversions: 38, revenue: 6080 },
      { date: 'Thu', searches: 480, recommendations: 1620, conversions: 35, revenue: 5600 },
      { date: 'Fri', searches: 620, recommendations: 2100, conversions: 48, revenue: 7680 },
      { date: 'Sat', searches: 780, recommendations: 2650, conversions: 62, revenue: 9920 },
      { date: 'Sun', searches: 710, recommendations: 2400, conversions: 55, revenue: 8800 },
    ]),

    // Intent donut chart
    intentDistribution: [
      { name: 'High Intent', count: 342, percentage: 27, color: '#10b981' },
      { name: 'Medium Intent', count: 580, percentage: 45, color: '#f59e0b' },
      { name: 'Low Intent', count: 362, percentage: 28, color: '#94a3b8' },
    ],

    // Category bar chart
    categoryBreakdown: [
      { name: 'Laptops',     value: 44, color: '#6366f1' },
      { name: 'Audio',       value: 24, color: '#06b6d4' },
      { name: 'Monitors',    value: 16, color: '#10b981' },
      { name: 'Smartphones', value: 10, color: '#f59e0b' },
      { name: 'Wearables',   value: 6,  color: '#ec4899' },
    ],

    // Top NLP queries panel
    topSearchQueries: (s.topQueries ?? [
      { query: 'macbook pro 16gb for video editing under $2000', count: 412, category: 'Laptops' },
      { query: 'noise cancelling headphones for travel',         count: 328, category: 'Audio'   },
      { query: '4k oled gaming monitor 144hz under $800',        count: 285, category: 'Monitors' },
      { query: 'lightweight laptop for cs student under $1200',  count: 242, category: 'Laptops' },
      { query: 'smartwatch with gps for running',                count: 189, category: 'Wearables'},
    ]),
  };
};

export const adminService = {
  async getDashboardStats() {
    try {
      const [overviewRes, searchRes] = await Promise.allSettled([
        apiClient.get('/admin/overview'),
        apiClient.get('/admin/search-analytics'),
      ]);

      const overview = overviewRes.status === 'fulfilled' ? overviewRes.value.data : {};
      const search   = searchRes.status   === 'fulfilled' ? searchRes.value.data   : {};

      return buildDashboardStats(overview, search);
    } catch {
      return buildDashboardStats({}, {});
    }
  },

  async getDashboardMetrics(): Promise<AdminMetrics> {
    try {
      const res = await apiClient.get('/admin/overview');
      const d = res.data?.data ?? res.data ?? {};
      return {
        totalUsers: d.totalUsers ?? 1420,
        activeUsers: Math.floor((d.totalUsers ?? 1420) * 0.27),
        totalProducts: d.totalProducts ?? 48,
        totalSearches: d.totalSearches ?? 5690,
        highIntentUsersCount: d.highIntentUsers ?? 298,
        totalOrders: d.totalOrders ?? 642,
        totalRevenue: d.totalRevenue ?? 284500,
      };
    } catch {
      return {
        totalUsers: 1420,
        activeUsers: 384,
        totalProducts: 48,
        totalSearches: 5690,
        highIntentUsersCount: 298,
        totalOrders: 642,
        totalRevenue: 284500,
      };
    }
  },

  async getSearchAnalytics() {
    try {
      const res = await apiClient.get('/admin/search-analytics');
      const d = res.data?.data ?? res.data ?? {};
      return d.topQueries ?? this._mockSearchAnalytics();
    } catch {
      return this._mockSearchAnalytics();
    }
  },

  _mockSearchAnalytics() {
    return [
      {
        id: 'srch_101',
        rawQuery: 'lightweight laptop with 16GB RAM for programming under $1400',
        userName: 'Alex Chen',
        intentConfidence: 0.96,
        timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
        extractedEntities: { category: 'laptops', budgetMax: 1400, purpose: ['programming'] },
      },
      {
        id: 'srch_102',
        rawQuery: 'noise cancelling headphones for noisy office and flights',
        userName: 'Devon Vance',
        intentConfidence: 0.92,
        timestamp: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
        extractedEntities: { category: 'audio', budgetMax: 400, features: ['ANC'] },
      },
      {
        id: 'srch_103',
        rawQuery: 'gaming laptop with rtx 4070 under 2000',
        userName: 'Maria Garcia',
        intentConfidence: 0.95,
        timestamp: new Date(Date.now() - 1000 * 60 * 55).toISOString(),
        extractedEntities: { category: 'laptops', budgetMax: 2000, specs: { gpu: 'RTX 4070' } },
      },
      {
        id: 'srch_104',
        rawQuery: '4k oled monitor 144hz for color grading',
        userName: 'Liam Patel',
        intentConfidence: 0.89,
        timestamp: new Date(Date.now() - 1000 * 60 * 95).toISOString(),
        extractedEntities: { category: 'monitors', budgetMax: 1500 },
      },
    ];
  },

  async getUserDirectory() {
    try {
      const res = await apiClient.get('/admin/users');
      const data: any[] = Array.isArray(res.data?.data) ? res.data.data : [];
      if (data.length > 0) return data;
    } catch { /* fall through to mock */ }
    return [
      { id: 'usr-101', name: 'Alex Chen (Current Session)', email: 'alex.chen@example.com', role: 'user', topCategory: 'Laptops', affinityScore: 92, purchaseIntentLevel: 'HIGH', purchaseIntentScore: 0.88, interactionCount: 34, createdAt: '2026-01-15T08:00:00Z' },
      { id: 'usr-102', name: 'Devon Vance', email: 'devon@example.com', role: 'user', topCategory: 'Audio', affinityScore: 84, purchaseIntentLevel: 'MEDIUM', purchaseIntentScore: 0.58, interactionCount: 19, createdAt: '2026-01-20T10:00:00Z' },
      { id: 'usr-103', name: 'Maria Garcia', email: 'maria.g@example.com', role: 'user', topCategory: 'Laptops', affinityScore: 95, purchaseIntentLevel: 'HIGH', purchaseIntentScore: 0.94, interactionCount: 42, createdAt: '2026-01-28T12:00:00Z' },
      { id: 'usr-104', name: 'Liam Patel', email: 'liam.p@example.com', role: 'user', topCategory: 'Monitors', affinityScore: 78, purchaseIntentLevel: 'MEDIUM', purchaseIntentScore: 0.62, interactionCount: 15, createdAt: '2026-02-02T15:00:00Z' },
      { id: 'usr-admin-01', name: 'Sarah Connor (Admin)', email: 'admin@smartreco.ai', role: 'admin', topCategory: 'All', affinityScore: 100, purchaseIntentLevel: 'LOW', purchaseIntentScore: 0.20, interactionCount: 128, createdAt: '2026-01-01T00:00:00Z' },
    ];
  },

  async getUserInterestsAnalytics() {
    try {
      const res = await apiClient.get('/admin/user-interests');
      const d = res.data?.data ?? {};
      if (d.categoryDistribution) {
        return {
          categoryBreakdown: d.categoryDistribution.map((c: any) => ({
            name: c.category, value: c.percentage, color: '#6366f1',
          })),
          dominantPurposes: (d.topPurposes ?? []).map((p: any) => ({
            name: p.purpose, percentage: Math.round((p.count / 16) * 10),
          })),
          cohorts: [
            { name: 'Power Engineers & Developers', category: 'Laptops', avgDuration: 6.4, userCount: 412, conversionAffinity: 'High Propensity' },
            { name: 'Audiophiles & Commuters', category: 'Audio', avgDuration: 4.1, userCount: 298, conversionAffinity: 'Moderate Propensity' },
            { name: 'Creative Professionals', category: 'Monitors', avgDuration: 5.2, userCount: 180, conversionAffinity: 'High Propensity' },
          ],
        };
      }
    } catch { /* fall through */ }
    return {
      categoryBreakdown: [
        { name: 'Laptops', value: 44, color: '#6366f1' },
        { name: 'Audio', value: 24, color: '#06b6d4' },
        { name: 'Monitors', value: 16, color: '#10b981' },
        { name: 'Smartphones', value: 10, color: '#f59e0b' },
        { name: 'Wearables', value: 6, color: '#ec4899' },
      ],
      dominantPurposes: [
        { name: 'Software Development & Coding', percentage: 48 },
        { name: 'High-Fidelity Audio & Travel', percentage: 26 },
        { name: 'Esports & PC Gaming', percentage: 14 },
        { name: 'Creative Video / 3D Production', percentage: 12 },
      ],
      cohorts: [
        { name: 'Power Engineers & Developers', category: 'Laptops', avgDuration: 6.4, userCount: 412, conversionAffinity: 'High Propensity' },
        { name: 'Audiophiles & Commuters', category: 'Audio', avgDuration: 4.1, userCount: 298, conversionAffinity: 'Moderate Propensity' },
        { name: 'Creative Professionals', category: 'Monitors', avgDuration: 5.2, userCount: 180, conversionAffinity: 'High Propensity' },
      ],
    };
  },

  async getPurchaseIntentAnalytics() {
    try {
      const res = await apiClient.get('/admin/purchase-intent');
      const d = res.data?.data ?? {};
      if (d.intentDistribution) return d;
    } catch { /* fall through */ }
    return {
      distribution: [
        { name: 'High Intent', count: 298, percentage: 38, color: '#10b981' },
        { name: 'Medium Intent', count: 320, percentage: 41, color: '#f59e0b' },
        { name: 'Low Intent', count: 166, percentage: 21, color: '#94a3b8' },
      ],
      highIntentShoppers: [
        { name: 'Maria Garcia', email: 'maria.g@example.com', score: 94, category: 'Laptops', signals: 'Added Razer Blade to Cart, 4 product views', recommendedAction: 'Trigger Instant Free Shipping Promo' },
        { name: 'Alex Chen', email: 'alex.chen@example.com', score: 88, category: 'Laptops', signals: 'Wishlisted MacBook Pro 16", 6 NL searches', recommendedAction: 'Suggest 16GB RAM Alternative Bundle' },
        { name: 'Elena Rostova', email: 'elena.r@example.com', score: 82, category: 'Audio', signals: 'Added Sony WH-1000XM5 to Cart, 3 reviews read', recommendedAction: 'Cart Abandonment Push Reminder' },
      ],
    };
  },

  async getUserInterestDistribution() {
    return (await this.getUserInterestsAnalytics()).categoryBreakdown;
  },

  async getPurchaseIntentDistribution() {
    return (await this.getPurchaseIntentAnalytics()).distribution;
  },

  async getAIInsights(): Promise<AIInsight[]> {
    try {
      const res = await apiClient.get('/admin/ai-insights');
      const data: any[] = Array.isArray(res.data?.data) ? res.data.data : [];
      if (data.length > 0) return data;
    } catch { /* fall through */ }
    return MOCK_AI_INSIGHTS;
  },

  async getUsers(): Promise<User[]> {
    return [
      MOCK_USER,
      MOCK_ADMIN_USER,
      { id: 'usr-102', name: 'Devon Vance', email: 'devon@example.com', role: 'user', createdAt: '2026-01-20T10:00:00Z' },
      { id: 'usr-103', name: 'Maria Garcia', email: 'maria.g@example.com', role: 'user', createdAt: '2026-01-28T12:00:00Z' },
      { id: 'usr-104', name: 'Liam Patel', email: 'liam.p@example.com', role: 'user', createdAt: '2026-02-02T15:00:00Z' },
    ];
  },

  async getProducts(): Promise<Product[]> {
    return MOCK_PRODUCTS;
  },
};
