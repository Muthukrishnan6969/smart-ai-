import React from 'react';
import { PurchaseIntentData } from '../../types';
import { Target, TrendingUp, Search, Eye, ShoppingCart, Heart, RefreshCw } from 'lucide-react';

interface PurchaseIntentIndicatorProps {
  intentData: PurchaseIntentData;
}

export const PurchaseIntentIndicator: React.FC<PurchaseIntentIndicatorProps> = ({ intentData }) => {
  const getLevelStyle = (level: string) => {
    switch (level) {
      case 'HIGH':
        return {
          bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
          gauge: 'bg-emerald-500',
          text: 'text-emerald-700',
          label: 'High Purchase Intent'
        };
      case 'MEDIUM':
        return {
          bg: 'bg-amber-50 text-amber-800 border-amber-200',
          gauge: 'bg-amber-500',
          text: 'text-amber-700',
          label: 'Moderate Consideration'
        };
      default:
        return {
          bg: 'bg-slate-50 text-slate-800 border-slate-200',
          gauge: 'bg-slate-400',
          text: 'text-slate-600',
          label: 'Casual Exploration'
        };
    }
  };

  const style = getLevelStyle(intentData.intentLevel);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base">Purchase Intent Predictor</h3>
            <p className="text-xs text-slate-500">
              Scikit-learn ML Behavioral Probability Model
            </p>
          </div>
        </div>

        <div className={`px-3 py-1 rounded-full text-xs font-bold border ${style.bg}`}>
          {style.label}
        </div>
      </div>

      {/* Probability Gauge */}
      <div className="mb-6">
        <div className="flex justify-between items-baseline mb-2">
          <span className="text-xs font-semibold text-slate-600">Calculated Buying Propensity:</span>
          <span className={`text-2xl font-extrabold ${style.text}`}>
            {Math.round(intentData.intentScore * 100)}%
          </span>
        </div>
        <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
          <div
            className={`h-full ${style.gauge} rounded-full transition-all duration-1000`}
            style={{ width: `${intentData.intentScore * 100}%` }}
          />
        </div>
      </div>

      {/* Behavioral Input Features */}
      <div>
        <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-3">
          Model Input Vector Metrics:
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <div className="flex items-center justify-center text-slate-400 mb-1">
              <Search className="w-3.5 h-3.5" />
            </div>
            <div className="text-sm font-bold text-slate-900">{intentData.features.searchCount}</div>
            <div className="text-[10px] text-slate-500 font-medium">Searches</div>
          </div>

          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <div className="flex items-center justify-center text-slate-400 mb-1">
              <Eye className="w-3.5 h-3.5" />
            </div>
            <div className="text-sm font-bold text-slate-900">{intentData.features.viewCount}</div>
            <div className="text-[10px] text-slate-500 font-medium">Product Views</div>
          </div>

          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <div className="flex items-center justify-center text-slate-400 mb-1">
              <Heart className="w-3.5 h-3.5" />
            </div>
            <div className="text-sm font-bold text-slate-900">{intentData.features.wishlistCount}</div>
            <div className="text-[10px] text-slate-500 font-medium">Wishlisted</div>
          </div>

          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <div className="flex items-center justify-center text-slate-400 mb-1">
              <ShoppingCart className="w-3.5 h-3.5" />
            </div>
            <div className="text-sm font-bold text-slate-900">{intentData.features.cartCount}</div>
            <div className="text-[10px] text-slate-500 font-medium">Cart Adds</div>
          </div>
        </div>
      </div>
    </div>
  );
};
