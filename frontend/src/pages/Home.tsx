import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Compass, TrendingUp, Clock, Shield, Zap, Laptop, Headphones, Monitor } from 'lucide-react';
import { NaturalLanguageSearch } from '../components/search/NaturalLanguageSearch';
import { ProductGrid } from '../components/product/ProductGrid';
import { Product, Category } from '../types';
import { productService } from '../services/productService';
import { recommendationService } from '../services/recommendationService';

export const Home: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [personalized, setPersonalized] = useState<Product[]>([]);
  const [trending, setTrending] = useState<Product[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [cats, reco, trend, recent] = await Promise.all([
          productService.getCategories(),
          recommendationService.getPersonalizedRecommendations(),
          recommendationService.getTrendingProducts(),
          recommendationService.getRecentlyViewed(),
        ]);
        setCategories(cats);
        setPersonalized(reco);
        setTrending(trend);
        setRecentlyViewed(recent);
      } catch (err) {
        console.error('Error loading home data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadHomeData();
  }, []);

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative pt-6 sm:pt-12 pb-8 text-center max-w-4xl mx-auto">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-brand-300/30 via-purple-300/30 to-pink-300/30 rounded-full blur-3xl -z-10 pointer-events-none" />

        {/* AI Tag */}
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200/80 px-3.5 py-1.5 rounded-full text-xs font-bold text-indigo-700 mb-6 shadow-xs animate-fade-in">
          <Sparkles className="w-4 h-4 text-brand-600 animate-pulse" />
          <span>Next-Generation AI Recommendation Engine</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight sm:leading-none mb-6">
          Find exactly what you need with <br />
          <span className="ai-gradient-text">Natural Language AI</span>
        </h1>

        {/* Subtitle */}
        <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Skip manual filters and dropdowns. Describe your budget, workflow, and specifications — our explainable AI matches and explains the best products for you.
        </p>

        {/* Natural Language Hero Search Bar */}
        <div className="mb-8">
          <NaturalLanguageSearch size="large" autoFocus />
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-500 pt-4">
          <div className="flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-amber-500" />
            <span>Instant Intent Extraction</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-brand-500" />
            <span>Explainable Match Scores</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-emerald-500" />
            <span>First-Party In-App Privacy</span>
          </div>
        </div>
      </section>

      {/* Category Quick Rails */}
      <section className="border-y border-slate-200/80 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">Explore by Category</h2>
            <p className="text-xs text-slate-500">Discover smart matched catalogs</p>
          </div>
          <Link to="/products" className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1">
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.slug}`}
              className="bg-white p-4 rounded-xl border border-slate-200 hover:border-brand-300 hover:shadow-md transition-all group flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                {cat.slug === 'laptops' && <Laptop className="w-6 h-6" />}
                {cat.slug === 'audio' && <Headphones className="w-6 h-6" />}
                {cat.slug === 'monitors' && <Monitor className="w-6 h-6" />}
                {cat.slug === 'smartphones' && <Sparkles className="w-6 h-6" />}
                {cat.slug === 'wearables' && <Compass className="w-6 h-6" />}
              </div>
              <h3 className="font-bold text-xs sm:text-sm text-slate-800 group-hover:text-brand-600 transition-colors">
                {cat.name}
              </h3>
              <span className="text-[11px] text-slate-400 mt-0.5">{cat.productCount || 10}+ items</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Personalized Recommendations Feed */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
                Personalized Recommendations
                <span className="bg-purple-100 text-purple-700 text-[11px] font-extrabold px-2 py-0.5 rounded-full">
                  AI Tailored
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                Ranked by your coding & developer profile interests
              </p>
            </div>
          </div>

          <Link
            to="/recommendations"
            className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
          >
            <span>More For You</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <ProductGrid products={personalized} showExplanation={true} />
      </section>

      {/* Popular / Trending Products */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Trending on SmartReco
              </h2>
              <p className="text-xs text-slate-500">Most engaged products across all shoppers</p>
            </div>
          </div>

          <Link
            to="/products"
            className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
          >
            <span>Browse All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <ProductGrid products={trending} showExplanation={false} />
      </section>

      {/* Recently Viewed Products */}
      {recentlyViewed.length > 0 && (
        <section className="bg-slate-100/70 p-6 rounded-2xl border border-slate-200">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-8 h-8 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Recently Viewed by You
              </h2>
              <p className="text-xs text-slate-500">Resume your browsing journey</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {recentlyViewed.map((product) => (
              <div
                key={product.id}
                className="bg-white p-4 rounded-xl border border-slate-200 flex gap-4 items-center shadow-xs"
              >
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-16 h-16 object-cover rounded-lg bg-slate-100 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold text-brand-600 uppercase">
                    {product.brand}
                  </span>
                  <Link
                    to={`/products/${product.id}`}
                    className="font-bold text-xs sm:text-sm text-slate-900 block truncate hover:text-brand-600"
                  >
                    {product.title}
                  </Link>
                  <span className="font-extrabold text-sm text-slate-900 block mt-1">
                    ${product.price}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
