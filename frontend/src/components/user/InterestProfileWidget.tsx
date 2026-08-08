import React from 'react';
import { UserInterestProfile } from '../../types';
import { Sparkles, Compass, Tag, Layers, RefreshCw } from 'lucide-react';

interface InterestProfileWidgetProps {
  profile: UserInterestProfile;
}

export const InterestProfileWidget: React.FC<InterestProfileWidgetProps> = ({ profile }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base">User Interest Profile</h3>
            <p className="text-xs text-slate-500">
              Dynamically derived from your in-app browsing, views, and searches
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 text-[11px] text-slate-400">
          <RefreshCw className="w-3 h-3" />
          <span>Real-time Active</span>
        </div>
      </div>

      {/* Category Affinity Progress Bars */}
      <div className="space-y-4 mb-6">
        <div className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-brand-600" />
          <span>Category Affinities</span>
        </div>

        {profile.categoryAffinities.map((cat) => (
          <div key={cat.categoryId} className="space-y-1">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>{cat.categoryName}</span>
              <span className="text-brand-600">{cat.score}% ({cat.interactionCount} interactions)</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-brand-500 to-purple-600 rounded-full transition-all duration-700"
                style={{ width: `${cat.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Brand Preferences & Top Purposes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
        <div>
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
            Top Preferred Brands
          </span>
          <div className="flex flex-wrap gap-1.5">
            {profile.brandPreferences.map((bp, idx) => (
              <span
                key={idx}
                className="text-xs bg-slate-100 text-slate-800 font-medium px-2.5 py-1 rounded-lg flex items-center gap-1"
              >
                <span>{bp.brand}</span>
                <span className="text-[10px] text-brand-600 font-bold">({bp.score}%)</span>
              </span>
            ))}
          </div>
        </div>

        <div>
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
            Identified Use Cases
          </span>
          <div className="flex flex-wrap gap-1.5">
            {profile.topPurposes.map((purpose, idx) => (
              <span
                key={idx}
                className="text-xs bg-purple-50 text-purple-700 border border-purple-100 font-medium px-2.5 py-1 rounded-lg flex items-center gap-1 capitalize"
              >
                <Tag className="w-3 h-3 text-purple-500" />
                <span>{purpose}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
