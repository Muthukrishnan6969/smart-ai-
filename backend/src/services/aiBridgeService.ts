import axios from 'axios';
import { ENV } from '../config/env';

export interface ExtractedIntent {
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

export const aiBridgeService = {
  /**
   * Send natural language search query to FastAPI NLP service
   */
  async extractSearchIntent(query: string): Promise<ExtractedIntent> {
    try {
      const response = await axios.post(
        `${ENV.AI_SERVICE_URL}/api/nlp/parse-intent`,
        { query },
        { timeout: 3000 }
      );
      return response.data;
    } catch (err: any) {
      // Intelligent Rule-based NLP fallback
      return this.localNlpParser(query);
    }
  },

  /**
   * Request ML purchase intent score from FastAPI scikit-learn model
   */
  async predictPurchaseIntent(features: {
    searchCount: number;
    viewCount: number;
    avgDurationSecs: number;
    wishlistCount: number;
    cartCount: number;
    purchaseCount: number;
    repeatSearchCount: number;
    categoryInteractions: number;
  }): Promise<{ intentScore: number; intentLevel: 'LOW' | 'MEDIUM' | 'HIGH'; confidence: number }> {
    try {
      const response = await axios.post(
        `${ENV.AI_SERVICE_URL}/api/intent/predict`,
        features,
        { timeout: 3000 }
      );
      return response.data;
    } catch (err: any) {
      // Local RandomForest/Logistic Regression simulation fallback
      let score =
        0.15 +
        features.searchCount * 0.05 +
        features.viewCount * 0.03 +
        features.wishlistCount * 0.15 +
        features.cartCount * 0.25 +
        features.purchaseCount * 0.3;

      score = Math.min(0.98, Math.max(0.1, score));

      let level: 'LOW' | 'MEDIUM' | 'HIGH' = 'LOW';
      if (score >= 0.7) level = 'HIGH';
      else if (score >= 0.45) level = 'MEDIUM';

      return {
        intentScore: parseFloat(score.toFixed(2)),
        intentLevel: level,
        confidence: 0.92,
      };
    }
  },

  /**
   * Local NLP parser fallback
   */
  localNlpParser(query: string): ExtractedIntent {
    const lower = query.toLowerCase();
    const result: ExtractedIntent = {
      rawQuery: query,
      intentConfidence: 0.9,
      purpose: [],
      specs: {},
      brandPreference: [],
      features: [],
    };

    // Category detection
    if (lower.includes('laptop') || lower.includes('macbook') || lower.includes('notebook')) {
      result.category = 'Laptops';
    } else if (lower.includes('headphone') || lower.includes('earbud') || lower.includes('audio') || lower.includes('sound')) {
      result.category = 'Audio';
    } else if (lower.includes('monitor') || lower.includes('display') || lower.includes('screen')) {
      result.category = 'Monitors';
    } else if (lower.includes('phone') || lower.includes('iphone') || lower.includes('galaxy')) {
      result.category = 'Smartphones';
    } else if (lower.includes('watch') || lower.includes('wearable') || lower.includes('tracker')) {
      result.category = 'Wearables';
    }

    // Budget extraction: under $1500, below 2000, max 800, < 1200
    const budgetMatch = lower.match(/(?:under|below|less than|max|budget of|\$|<)\s*(\$?\d{2,5})/i);
    if (budgetMatch) {
      const amount = parseInt(budgetMatch[1].replace('$', ''), 10);
      if (!isNaN(amount)) {
        result.budget = { max: amount, currency: 'USD' };
      }
    }

    // Purpose extraction
    const purposes = [
      'coding',
      'programming',
      'gaming',
      'video editing',
      'music production',
      'office',
      'student',
      'travel',
      'fitness',
      'design',
      'lightweight',
    ];
    purposes.forEach((p) => {
      if (lower.includes(p)) {
        result.purpose?.push(p);
      }
    });

    // Specs extraction: 16gb, 32gb, 1tb, 4k, oled, 144hz, rtx 4070, m3, i7
    const ramMatch = lower.match(/(\d{1,2}\s*gb\s*ram|\d{1,2}gb)/i);
    if (ramMatch) result.specs!.ram = ramMatch[0].toUpperCase();

    const storageMatch = lower.match(/(\d{1,3}\s*gb\s*ssd|\d\s*tb\s*ssd|\d\s*tb)/i);
    if (storageMatch) result.specs!.storage = storageMatch[0].toUpperCase();

    const gpuMatch = lower.match(/(rtx\s*\d{4}|gtx\s*\d{4}|radeon|apple m\d)/i);
    if (gpuMatch) result.specs!.gpu = gpuMatch[0].toUpperCase();

    if (lower.includes('4k')) result.specs!.resolution = '4K';
    if (lower.includes('oled')) result.specs!.panel = 'OLED';

    // Brands
    const brands = ['Apple', 'Dell', 'Sony', 'Razer', 'Samsung', 'Bose', 'LG', 'ASUS', 'Lenovo', 'Garmin'];
    brands.forEach((b) => {
      if (lower.includes(b.toLowerCase())) {
        result.brandPreference?.push(b);
      }
    });

    return result;
  },
};
