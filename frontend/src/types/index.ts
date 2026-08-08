export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  preferences?: string[];
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  productCount?: number;
}

export interface ProductSpecs {
  ram?: string;
  storage?: string;
  cpu?: string;
  gpu?: string;
  display?: string;
  battery?: string;
  weight?: string;
  connectivity?: string;
  color?: string;
  [key: string]: string | undefined;
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: string; // category slug or name
  categoryId?: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  images: string[];
  description: string;
  purpose: string[]; // e.g. ['coding', 'gaming', 'video editing']
  specs: ProductSpecs;
  features: string[];
  tags: string[];
  matchScore?: number; // 0 - 100 for search / recommendation matching
  matchExplanation?: {
    primaryReason: string;
    matchFactors: string[];
    budgetFit: 'UNDER_BUDGET' | 'EXACT' | 'SLIGHTLY_OVER' | 'OVER_BUDGET';
    purposeFit: string;
  };
  createdAt?: string;
}

export type ActivityType = 
  | 'SEARCH'
  | 'PRODUCT_VIEW'
  | 'PRODUCT_CLICK'
  | 'CATEGORY_VIEW'
  | 'WISHLIST_ADD'
  | 'CART_ADD'
  | 'CART_REMOVE'
  | 'PURCHASE'
  | 'TIME_SPENT';

export interface UserActivity {
  id: string;
  userId: string;
  activityType: ActivityType;
  productId?: string;
  categoryId?: string;
  productTitle?: string;
  timeSpentSeconds?: number;
  metadata?: Record<string, any>;
  createdAt: string;
}

export interface StructuredIntent {
  category?: string;
  purpose?: string[];
  budget?: {
    min?: number;
    max?: number;
    currency?: string;
  };
  brandPreference?: string[];
  specs?: Record<string, string>;
  features?: string[];
  rawQuery: string;
  intentConfidence: number;
}

export interface CategoryAffinity {
  categoryId: string;
  categoryName: string;
  score: number; // 0 - 100
  interactionCount: number;
}

export interface UserInterestProfile {
  userId: string;
  categoryAffinities: CategoryAffinity[];
  brandPreferences: { brand: string; score: number }[];
  preferredBudgetRange: { min: number; max: number };
  topPurposes: string[];
  lastUpdated: string;
}

export type IntentLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export interface PurchaseIntentData {
  userId: string;
  intentScore: number; // 0.0 - 1.0
  intentLevel: IntentLevel;
  features: {
    searchCount: number;
    viewCount: number;
    avgDurationSecs: number;
    wishlistCount: number;
    cartCount: number;
    purchaseCount: number;
    repeatSearchCount: number;
    categoryInteractions: number;
  };
  calculatedAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  addedAt: string;
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export interface OrderItem {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  createdAt: string;
}

export interface AIInsight {
  id: string;
  title: string;
  category: 'TREND' | 'OPPORTUNITY' | 'PERFORMANCE' | 'BEHAVIOR';
  description: string;
  metric: string;
  impact: 'HIGH' | 'MEDIUM' | 'POSITIVE';
  confidence: number;
  suggestedAction: string;
}
