import React, { useState, useEffect } from 'react';
import { Sparkles, Compass, Filter, RefreshCw } from 'lucide-react';
import { ProductGrid } from '../components/product/ProductGrid';
import { Loader } from '../components/common/Loader';
import { recommendationService } from '../services/recommendationService';
import { activityService } from '../services/activityService';
import { Product, UserInterestProfile } from '../types';

export const Recommendations: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [profile, setProfile] = useState<UserInterestProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPurpose, setSelectedPurpose] = useState('all');

  const loadRecommendations = async () => {
    setLoading(true);
    try {
      const [recos, userProfile] = await Promise.all([
        recommendationService.getPersonalizedRecommendations(),
        activityService.getUserInterestProfile(),
      ]);
      setProducts(recos);
      setProfile(userProfile);
    } catch (err) {
      console.error('Failed to load recommendations:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecommendations();
  }, []);

  const purposes = ['all', 'coding', 'gaming', 'audio', 'design', 'productivity'];

  const filteredProducts = products.filter((p) => {
    if (selectedPurpose === 'all') return true;
    return p.purpose.map(x => x.toLowerCase()).includes(selectedPurpose.toLowerCase());
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-purple-600 bg-purple-50 px-3 py-1 rounded-full mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Neural Collaborative & Content-Based Filtering</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Personalized For You
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Dynamic recommendations synthesized from your in-app queries, views, and cart interactions
          </p>
        </div>

        <button
          onClick={loadRecommendations}
          className="self-start sm:self-auto px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 shadow-xs transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh AI Feed</span>
        </button>
      </div>

      {/* Purpose Quick Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs font-bold text-slate-500 mr-2 flex items-center gap-1">
          <Filter className="w-3.5 h-3.5" />
          <span>Workflow Focus:</span>
        </span>
        {purposes.map((purpose) => (
          <button
            key={purpose}
            onClick={() => setSelectedPurpose(purpose)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize whitespace-nowrap transition-all ${
              selectedPurpose === purpose
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            {purpose}
          </button>
        ))}
      </div>

      {/* Grid */}
      {loading ? (
        <Loader message="Running Scikit-learn similarity matching across catalog..." />
      ) : (
        <ProductGrid products={filteredProducts} showExplanation={true} />
      )}
    </div>
  );
};
