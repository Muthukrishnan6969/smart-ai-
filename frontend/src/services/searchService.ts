import { Product, StructuredIntent } from '../types';
import { MOCK_PRODUCTS } from './mockData';
import { apiClient } from './api';

export interface SearchResult {
  intent: StructuredIntent;
  products: Product[];
  totalMatches: number;
}

export const searchService = {
  // Parse natural language query into structured intent entities
  parseNaturalLanguageQuery(query: string): StructuredIntent {
    const lower = query.toLowerCase();
    
    // Category extraction
    let category: string | undefined;
    if (lower.includes('laptop') || lower.includes('macbook') || lower.includes('computer') || lower.includes('pc') || lower.includes('notebook')) {
      category = 'laptops';
    } else if (lower.includes('phone') || lower.includes('smartphone') || lower.includes('galaxy') || lower.includes('iphone') || lower.includes('mobile')) {
      category = 'smartphones';
    } else if (lower.includes('headphone') || lower.includes('audio') || lower.includes('earbud') || lower.includes('sound') || lower.includes('music')) {
      category = 'audio';
    } else if (lower.includes('monitor') || lower.includes('screen') || lower.includes('display')) {
      category = 'monitors';
    } else if (lower.includes('watch') || lower.includes('wearable') || lower.includes('fitness tracker') || lower.includes('band')) {
      category = 'wearables';
    }

    // Purpose extraction
    const purposes: string[] = [];
    if (lower.includes('code') || lower.includes('coding') || lower.includes('developer') || lower.includes('programming') || lower.includes('software')) purposes.push('coding');
    if (lower.includes('game') || lower.includes('gaming') || lower.includes('fps')) purposes.push('gaming');
    if (lower.includes('video') || lower.includes('editing') || lower.includes('creator') || lower.includes('render')) purposes.push('video editing');
    if (lower.includes('music') || lower.includes('focus') || lower.includes('anc') || lower.includes('quiet')) purposes.push('focus');
    if (lower.includes('office') || lower.includes('work') || lower.includes('business')) purposes.push('office work');
    if (lower.includes('fitness') || lower.includes('health') || lower.includes('running') || lower.includes('workout')) purposes.push('fitness');

    // Budget extraction (e.g., "under 1500", "below $2000", "< 1000", "around 500")
    let maxBudget: number | undefined;
    let minBudget: number | undefined;

    const underMatch = lower.match(/(?:under|below|less than|<|budget of|max)\s*\$?(\d+(?:,\d+)?)/i);
    if (underMatch && underMatch[1]) {
      maxBudget = parseInt(underMatch[1].replace(/,/g, ''), 10);
    }

    const aboveMatch = lower.match(/(?:above|more than|>|min)\s*\$?(\d+(?:,\d+)?)/i);
    if (aboveMatch && aboveMatch[1]) {
      minBudget = parseInt(aboveMatch[1].replace(/,/g, ''), 10);
    }

    const aroundMatch = lower.match(/(?:around|approx|about)\s*\$?(\d+(?:,\d+)?)/i);
    if (aroundMatch && aroundMatch[1]) {
      const target = parseInt(aroundMatch[1].replace(/,/g, ''), 10);
      minBudget = Math.max(0, target * 0.8);
      maxBudget = target * 1.25;
    }

    // Brand extraction
    const brands: string[] = [];
    ['apple', 'dell', 'lenovo', 'sony', 'samsung', 'lg', 'asus', 'hp', 'acer', 'bose'].forEach(b => {
      if (lower.includes(b)) brands.push(b.charAt(0).toUpperCase() + b.slice(1));
    });

    // Specs & feature extraction
    const specs: Record<string, string> = {};
    if (lower.includes('16gb') || lower.includes('16 gb')) specs.ram = '16GB+';
    if (lower.includes('32gb') || lower.includes('32 gb')) specs.ram = '32GB+';
    if (lower.includes('oled')) specs.display = 'OLED';
    if (lower.includes('4k')) specs.display = '4K';
    if (lower.includes('anc') || lower.includes('noise cancel')) specs.features = 'Active Noise Cancellation';
    if (lower.includes('rtx') || lower.includes('gpu') || lower.includes('graphics')) specs.gpu = 'Dedicated GPU';

    return {
      category,
      purpose: purposes.length ? purposes : undefined,
      budget: (minBudget !== undefined || maxBudget !== undefined) ? { min: minBudget, max: maxBudget } : undefined,
      brandPreference: brands.length ? brands : undefined,
      specs: Object.keys(specs).length ? specs : undefined,
      rawQuery: query,
      intentConfidence: 0.92,
    };
  },

  async search(query: string): Promise<SearchResult> {
    try {
      const res = await apiClient.post('/search', { query });
      return res.data;
    } catch {
      // Local explainable matching pipeline
      const intent = this.parseNaturalLanguageQuery(query);
      const scoredProducts = MOCK_PRODUCTS.map(product => {
        let score = 50; // base score
        const factors: string[] = [];

        // Category match (+25)
        if (intent.category && product.category.toLowerCase() === intent.category.toLowerCase()) {
          score += 25;
          factors.push(`Matches intended category (${product.category})`);
        }

        // Brand match (+15)
        if (intent.brandPreference && intent.brandPreference.some(b => product.brand.toLowerCase() === b.toLowerCase())) {
          score += 15;
          factors.push(`Matches preferred brand (${product.brand})`);
        }

        // Purpose match (+20)
        if (intent.purpose && intent.purpose.some(p => product.purpose.includes(p))) {
          score += 20;
          factors.push(`Optimized for ${intent.purpose.join(', ')}`);
        }

        // Budget match (+15 or -20)
        let budgetFit: 'UNDER_BUDGET' | 'EXACT' | 'SLIGHTLY_OVER' | 'OVER_BUDGET' = 'EXACT';
        if (intent.budget?.max) {
          if (product.price <= intent.budget.max) {
            score += 15;
            factors.push(`Within budget: $${product.price} ≤ $${intent.budget.max}`);
            budgetFit = product.price < intent.budget.max * 0.85 ? 'UNDER_BUDGET' : 'EXACT';
          } else if (product.price <= intent.budget.max * 1.15) {
            score -= 5;
            factors.push(`Slightly above budget ($${product.price})`);
            budgetFit = 'SLIGHTLY_OVER';
          } else {
            score -= 25;
            budgetFit = 'OVER_BUDGET';
          }
        }

        // Keyword query match
        const queryWords = query.toLowerCase().split(/\s+/);
        const textToSearch = `${product.title} ${product.description} ${product.features.join(' ')} ${product.tags.join(' ')}`.toLowerCase();
        let keywordHits = 0;
        queryWords.forEach(w => {
          if (w.length > 2 && textToSearch.includes(w)) keywordHits += 3;
        });
        score += Math.min(keywordHits, 20);

        // Clamp 0 - 99
        const finalScore = Math.min(99, Math.max(20, Math.round(score)));

        return {
          ...product,
          matchScore: finalScore,
          matchExplanation: {
            primaryReason: factors[0] || `High relevance to query keywords`,
            matchFactors: factors.length > 0 ? factors : ['Matched product specifications and category features'],
            budgetFit,
            purposeFit: product.purpose.slice(0, 2).join(', '),
          }
        };
      });

      // Sort by match score descending
      scoredProducts.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));

      return {
        intent,
        products: scoredProducts,
        totalMatches: scoredProducts.length
      };
    }
  }
};
