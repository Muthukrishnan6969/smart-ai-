import React from 'react';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { Category } from '../../types';

interface FilterBarProps {
  categories: Category[];
  selectedCategory: string;
  onCategoryChange: (slug: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  priceRange: number;
  onPriceChange: (val: number) => void;
  totalResults: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  priceRange,
  onPriceChange,
  totalResults,
}) => {
  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
      {/* Category Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
        <button
          onClick={() => onCategoryChange('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            selectedCategory === 'all'
              ? 'bg-slate-900 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          All Categories
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.slug)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedCategory === cat.slug
                ? 'bg-brand-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Controls: Price slider & Sort dropdown */}
      <div className="flex items-center gap-4 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-slate-500 font-medium whitespace-nowrap">
            Max Price: <strong className="text-slate-900">${priceRange}</strong>
          </span>
          <input
            type="range"
            min="200"
            max="2500"
            step="100"
            value={priceRange}
            onChange={(e) => onPriceChange(Number(e.target.value))}
            className="w-24 sm:w-32 accent-brand-600 cursor-pointer"
          />
        </div>

        <div className="flex items-center gap-1.5 border-l border-slate-200 pl-4">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="bg-slate-100 text-slate-700 font-medium px-2.5 py-1.5 rounded-lg border-0 focus:ring-1 focus:ring-brand-500 text-xs"
          >
            <option value="match">Match Score (AI Rank)</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>
    </div>
  );
};
