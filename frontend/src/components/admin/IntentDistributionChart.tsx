import React from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from 'recharts';

interface IntentDistributionChartProps {
  data: { name: string; count: number; percentage: number; color: string }[];
}

export const IntentDistributionChart: React.FC<IntentDistributionChartProps> = ({ data }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <h3 className="font-bold text-slate-900 text-base mb-1">Purchase Intent Distribution</h3>
      <p className="text-xs text-slate-500 mb-4">ML Classified User Buying Readiness Cohorts</p>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
              dataKey="count"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const d = payload[0].payload;
                  return (
                    <div className="bg-slate-900 text-white p-2.5 rounded-lg text-xs shadow-lg">
                      <div className="font-bold">{d.name}</div>
                      <div>Users: <span className="text-brand-300 font-semibold">{d.count}</span> ({d.percentage}%)</div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Legend
              formatter={(value, entry: any) => (
                <span className="text-xs text-slate-600 font-medium">
                  {value} ({entry.payload.percentage}%)
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
