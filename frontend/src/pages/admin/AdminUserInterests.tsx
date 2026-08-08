import React, { useState, useEffect } from 'react';
import { Compass, Layers, Tag, BarChart3, RefreshCw } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { CategoryAffinityChart } from '../../components/admin/CategoryAffinityChart';
import { Loader } from '../../components/common/Loader';

export const AdminUserInterests: React.FC = () => {
  const [interestData, setInterestData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getUserInterestsAnalytics().then((data) => {
      setInterestData(data);
      setLoading(false);
    });
  }, []);

  if (loading || !interestData) {
    return <Loader message="Aggregating user interest matrices..." />;
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          User Interest Clustering & Affinities
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Dynamic interest models derived from clickstream, view duration, and search habits
        </p>
      </div>

      {/* Aggregate Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <CategoryAffinityChart data={interestData.categoryBreakdown} />
        </div>

        {/* Top Keywords / Purposes */}
        <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 text-white">
          <h3 className="font-bold text-base mb-1">Dominant Use Cases</h3>
          <p className="text-xs text-slate-400 mb-4">Platform-wide shopper intent taxonomy</p>

          <div className="space-y-3">
            {interestData.dominantPurposes.map((p: any, idx: number) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="capitalize">{p.name}</span>
                  <span className="text-purple-400 font-bold">{p.percentage}%</span>
                </div>
                <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-purple-500 rounded-full"
                    style={{ width: `${p.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Segment Distribution Table */}
      <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex justify-between items-center">
          <h3 className="font-bold text-sm text-white">User Affinity Cohorts</h3>
          <span className="text-xs text-purple-400 font-semibold">Updated Real-Time</span>
        </div>
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-900/80 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
            <tr>
              <th className="py-3 px-4">Cohort Name</th>
              <th className="py-3 px-4">Primary Interest Category</th>
              <th className="py-3 px-4">Avg Engagement Duration</th>
              <th className="py-3 px-4">Total Users</th>
              <th className="py-3 px-4">Conversion Affinity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-300">
            {interestData.cohorts.map((cohort: any, idx: number) => (
              <tr key={idx} className="hover:bg-slate-900/40">
                <td className="py-3 px-4 font-bold text-white">{cohort.name}</td>
                <td className="py-3 px-4 font-semibold text-purple-400">{cohort.category}</td>
                <td className="py-3 px-4 text-slate-400">{cohort.avgDuration} min</td>
                <td className="py-3 px-4 font-bold">{cohort.userCount}</td>
                <td className="py-3 px-4">
                  <span className="bg-emerald-950 text-emerald-400 border border-emerald-800/60 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {cohort.conversionAffinity}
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
