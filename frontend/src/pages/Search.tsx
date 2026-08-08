import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { NaturalLanguageSearch } from '../components/search/NaturalLanguageSearch';
import { InterpretedIntentBanner } from '../components/search/InterpretedIntentBanner';
import { FilterBar } from '../components/search/FilterBar';
import { ProductGrid } from '../components/product/ProductGrid';
import { Loader } from '../components/common/Loader';
import { searchService, SearchResult } from '../services/searchService';
import { productService } from '../services/productService';
import { activityService } from '../services/activityService';
import { Category, Product } from '../types';

export const Search: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawQuery = searchParams.get('q') || '16GB coding laptop under $1600';

  const [loading, setLoading] = useState(true);
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  
  // Local filter states
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('match');
  const [maxPrice, setMaxPrice] = useState(2500);

  useEffect(() => {
    productService.getCategories().then(setCategories);
  }, []);

  useEffect(() => {
    const executeSearch = async () => {
      setLoading(true);
      try {
        const result = await searchService.search(rawQuery);
        setSearchResult(result);

        // Log search activity event
        activityService.logActivity('SEARCH', {
          metadata: { query: rawQuery, intent: result.intent },
        });
      } catch (err) {
        console.error('Search failed:', err);
      } finally {
        setLoading(false);
      }
    };

    if (rawQuery) {
      executeSearch();
    }
  }, [rawQuery]);

  const handleQueryChange = (newQuery: string) => {
    setSearchParams({ q: newQuery });
  };

  // Filter & sort results
  const filteredProducts: Product[] = (searchResult?.products || []).filter((p) => {
    if (selectedCategory !== 'all' && p.category.toLowerCase() !== selectedCategory.toLowerCase()) {
      return false;
    }
    if (p.price > maxPrice) {
      return false;
    }
    return true;
  });

  if (sortBy === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  } else {
    // Default AI match score
    filteredProducts.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Search Input Bar */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <NaturalLanguageSearch
          initialQuery={rawQuery}
          onSearch={handleQueryChange}
          size="compact"
        />
      </div>

      {loading ? (
        <Loader message="AI NLP Service is analyzing your natural language query..." size="lg" />
      ) : searchResult ? (
        <>
          {/* Interpreted Requirements & Entity Breakdown */}
          <InterpretedIntentBanner
            intent={searchResult.intent}
            matchCount={filteredProducts.length}
          />

          {/* Filtering and Sort Controls */}
          <FilterBar
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
            priceRange={maxPrice}
            onPriceChange={setMaxPrice}
            totalResults={filteredProducts.length}
          />

          {/* AI Scored Product Grid */}
          <ProductGrid products={filteredProducts} showExplanation={true} />
        </>
      ) : null}
    </div>
  );
};
