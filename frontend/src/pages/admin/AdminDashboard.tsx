import React, { useState, useEffect } from 'react';
import {
  Search,
  Users,
  Package,
  Target,
  Sparkles,
  TrendingUp,
  Cpu,
  ArrowUpRight,
  Activity
} from 'lucide-react';
import { MetricCard } from '../../components/admin/MetricCard';
import { IntentDistributionChart } from '../../components/admin/IntentDistributionChart';
import { CategoryAffinityChart } from '../../components/admin/CategoryAffinityChart';
import { SearchVolumeChart } from '../../components/admin/SearchVolumeChart';
import { adminService } from '../../services/adminService';
import { Loader } from '../../components/common/Loader';

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getDashboardStats().then((data) => {
      setStats(data);
      setLoading(false);
    });
  }, []);

  if (loading || !stats) {
    return <Loader message="Compiling platform intelligence telemetry..." size="lg" />;
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Intelligence Overview
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time telemetry across NLP intent parsing, ML affinities, and behavioral scoring
          </p>
        </div>

        {/* AI System Badge */}
        <div className="bg-slate-800/80 border border-slate-700 px-4 py-2 rounded-2xl flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <div className="text-xs">
            <span className="font-bold text-white block">FastAPI ML Engine</span>
            <span className="text-[11px] text-slate-400">P99 Latency: 18ms</span>
          </div>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <MetricCard
          title="Total Searches"
          value={stats.totalSearches.toLocaleString()}
          change="+18.4%"
          icon={Search}
          iconColor="text-indigo-400"
          iconBg="bg-indigo-950/60 border border-indigo-800/50"
        />
        <MetricCard
          title="High-Intent Users"
          value={stats.highIntentUsers}
          change="+24.1%"
          icon={Target}
          iconColor="text-emerald-400"
          iconBg="bg-emerald-950/60 border border-emerald-800/50"
        />
        <MetricCard
          title="Products Indexed"
          value={stats.totalProducts}
          change="+12 items"
          icon={Package}
          iconColor="text-purple-400"
          iconBg="bg-purple-950/60 border border-purple-800/50"
        />
        <MetricCard
          title="Catalog Interactions"
          value={stats.totalInteractions.toLocaleString()}
          change="+31.2%"
          icon={Activity}
          iconColor="text-pink-400"
          iconBg="bg-pink-950/60 border border-pink-800/50"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SearchVolumeChart data={stats.searchTrends} />
        <IntentDistributionChart data={stats.intentDistribution} />
      </div>

      {/* Category Affinity & Top Search Queries */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <CategoryAffinityChart data={stats.categoryBreakdown} />
        </div>

        {/* Top Natural Language Search Queries */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-slate-900">
          <h3 className="font-bold text-base mb-1">Top NLP Queries</h3>
          <p className="text-xs text-slate-500 mb-4">Most frequent shopper prompts</p>

          <div className="space-y-3">
            {stats.topSearchQueries.map((item: any, idx: number) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100 transition-colors text-xs"
              >
                <div className="font-medium text-slate-800 truncate max-w-[200px]">
                  "{item.query}"
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-brand-600 bg-brand-50 px-2 py-0.5 rounded">
                    {item.count} searches
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
