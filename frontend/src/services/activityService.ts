import { ActivityType, UserActivity, UserInterestProfile, PurchaseIntentData } from '../types';
import { MOCK_USER_INTEREST, MOCK_PURCHASE_INTENT } from './mockData';
import { apiClient } from './api';

const LOCAL_ACTIVITIES_KEY = 'smartreco_activities';
const LOCAL_INTEREST_KEY = 'smartreco_user_interest';
const LOCAL_INTENT_KEY = 'smartreco_purchase_intent';

export const activityService = {
  getStoredActivities(): UserActivity[] {
    try {
      const data = localStorage.getItem(LOCAL_ACTIVITIES_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  async getUserActivities(): Promise<UserActivity[]> {
    return this.getStoredActivities();
  },

  getInterestProfile(): UserInterestProfile {
    try {
      const data = localStorage.getItem(LOCAL_INTEREST_KEY);
      return data ? JSON.parse(data) : MOCK_USER_INTEREST;
    } catch {
      return MOCK_USER_INTEREST;
    }
  },

  async getUserInterestProfile(): Promise<UserInterestProfile> {
    return this.getInterestProfile();
  },

  getPurchaseIntent(): PurchaseIntentData {
    try {
      const data = localStorage.getItem(LOCAL_INTENT_KEY);
      return data ? JSON.parse(data) : MOCK_PURCHASE_INTENT;
    } catch {
      return MOCK_PURCHASE_INTENT;
    }
  },

  clearActivities(): void {
    localStorage.removeItem(LOCAL_ACTIVITIES_KEY);
    localStorage.removeItem(LOCAL_INTEREST_KEY);
    localStorage.removeItem(LOCAL_INTENT_KEY);
  },

  async logActivity(
    type: ActivityType,
    details?: {
      productId?: string;
      categoryId?: string;
      productTitle?: string;
      timeSpentSeconds?: number;
      metadata?: Record<string, any>;
    }
  ): Promise<void> {
    const newActivity: UserActivity = {
      id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      userId: 'usr-101',
      activityType: type,
      productId: details?.productId,
      categoryId: details?.categoryId,
      productTitle: details?.productTitle,
      timeSpentSeconds: details?.timeSpentSeconds || 0,
      metadata: details?.metadata,
      createdAt: new Date().toISOString(),
    };

    // Store in local activity log
    const activities = this.getStoredActivities();
    activities.unshift(newActivity);
    if (activities.length > 50) activities.pop(); // keep last 50
    localStorage.setItem(LOCAL_ACTIVITIES_KEY, JSON.stringify(activities));

    // Update real-time purchase intent simulation
    this.recomputeIntent(activities);

    try {
      await apiClient.post('/activity', newActivity);
    } catch {
      // Backend not running, local storage updated
    }
  },

  recomputeIntent(activities: UserActivity[]): PurchaseIntentData {
    const viewCount = activities.filter(a => a.activityType === 'PRODUCT_VIEW').length;
    const searchCount = activities.filter(a => a.activityType === 'SEARCH').length;
    const cartCount = activities.filter(a => a.activityType === 'CART_ADD').length;
    const wishlistCount = activities.filter(a => a.activityType === 'WISHLIST_ADD').length;
    const purchaseCount = activities.filter(a => a.activityType === 'PURCHASE').length;
    
    // Scoring heuristic
    let score = 0.2 + (searchCount * 0.04) + (viewCount * 0.03) + (wishlistCount * 0.08) + (cartCount * 0.15) + (purchaseCount * 0.2);
    score = Math.min(0.98, Math.max(0.15, score));

    let level: 'LOW' | 'MEDIUM' | 'HIGH' = 'LOW';
    if (score >= 0.70) level = 'HIGH';
    else if (score >= 0.45) level = 'MEDIUM';

    const intentData: PurchaseIntentData = {
      userId: 'usr-101',
      intentScore: parseFloat(score.toFixed(2)),
      intentLevel: level,
      features: {
        searchCount: Math.max(1, searchCount),
        viewCount: Math.max(1, viewCount),
        avgDurationSecs: 45,
        wishlistCount,
        cartCount,
        purchaseCount,
        repeatSearchCount: Math.floor(searchCount * 0.4),
        categoryInteractions: viewCount + searchCount,
      },
      calculatedAt: new Date().toISOString(),
    };

    localStorage.setItem(LOCAL_INTENT_KEY, JSON.stringify(intentData));
    return intentData;
  }
};
