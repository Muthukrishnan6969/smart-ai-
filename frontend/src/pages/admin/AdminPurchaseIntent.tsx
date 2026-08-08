import React, { useState, useEffect } from 'react';
import { Target, TrendingUp, Cpu, Sliders, CheckCircle2, ShieldCheck, ShoppingCart, Heart, Search } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { IntentDistributionChart } from '../../components/admin/IntentDistributionChart';
import { Loader } from '../../components/common/Loader';

export const AdminPurchaseIntent: React.FC = () => {
  const [intentData, setIntentData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getPurchaseIntentAnalytics().then((data) => {
      setIntentData(data);
      setLoading(false);
    });
  }, []);

  if (loading || !intentData) {
    return <Loader message="Compiling machine learning purchase intent models..." />;
  }

  const modelWeights = [
    { feature: 'Cart Additions (CART_ADD)', weight: 35, impact: 'High Impact', icon: ShoppingCart },
    { feature: 'Product Clicks & Detail Views', weight: 20, impact: 'Moderate Impact', icon: Target },
    { feature: 'Wishlist Saves (WISHLIST_ADD)', weight: 20, impact: 'Moderate Impact', icon: Heart },
    { feature: 'Natural Language Search Specificity', weight: 15, impact: 'Moderate Impact', icon: Search },
    { feature: 'Session Dwell & Spec Review Time', weight: 10, impact: 'Supporting Metric', icon: TrendingUp },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Purchase Intent Classification Engine
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Scikit-learn probability model predicting shopper buying readiness
        </p>
      </div>

      {/* Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <IntentDistributionChart data={intentData.distribution} />

        {/* Feature Weights */}
        <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-base">Feature Weight Vectors</h3>
              <p className="text-xs text-slate-400">Scikit-learn model input coefficients</p>
            </div>
            <span className="bg-purple-950 text-purple-400 border border-purple-800/60 text-[10px] font-bold px-2 py-0.5 rounded-full">
              RandomForestClassifier
            </span>
          </div>

          <div className="space-y-3.5">
            {modelWeights.map((w, idx) => {
              const Icon = w.icon;
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <div className="flex items-center gap-1.5 text-slate-300">
                      <Icon className="w-3.5 h-3.5 text-purple-400" />
                      <span>{w.feature}</span>
                    </div>
                    <span className="text-purple-400 font-bold">{w.weight}% Weight</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"
                      style={{ width: `${w.weight * 2.5}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* High-Intent Shoppers Table */}
      <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex justify-between items-center">
          <h3 className="font-bold text-sm text-white flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>High-Propensity Active Shoppers</span>
          </h3>
          <span className="text-xs text-emerald-400 font-semibold">Score &ge; 70%</span>
        </div>
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-900/80 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
            <tr>
              <th className="py-3 px-4">User</th>
              <th className="py-3 px-4">Calculated Score</th>
              <th className="py-3 px-4">Target Category</th>
              <th className="py-3 px-4">Trigger Signals</th>
              <th className="py-3 px-4">Action Recommendation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-300">
            {intentData.highIntentShoppers.map((shopper: any, idx: number) => (
              <tr key={idx} className="hover:bg-slate-900/40">
                <td className="py-3 px-4">
                  <div className="font-bold text-white">{shopper.name}</div>
                  <div className="text-[10px] text-slate-500">{shopper.email}</div>
                </td>
                <td className="py-3 px-4 font-extrabold text-emerald-400">
                  {shopper.score}% Propensity
                </td>
                <td className="py-3 px-4 font-semibold text-purple-400">{shopper.category}</td>
                <td className="py-3 px-4 text-slate-400">{shopper.signals}</td>
                <td className="py-3 px-4">
                  <span className="bg-purple-950 text-purple-300 border border-purple-800/60 text-[10px] font-bold px-2 py-0.5 rounded-lg">
                    {shopper.recommendedAction}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
