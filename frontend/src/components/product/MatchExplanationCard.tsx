import React from 'react';
import { Sparkles, CheckCircle2, ShieldCheck, HelpCircle, TrendingUp } from 'lucide-react';
import { Product } from '../../types';

interface MatchExplanationCardProps {
  product: Product;
}

export const MatchExplanationCard: React.FC<MatchExplanationCardProps> = ({ product }) => {
  const matchScore = product.matchScore || 92;
  const explanation = product.matchExplanation || {
    primaryReason: 'High affinity with developer workflows and 16GB+ RAM criteria.',
    matchFactors: [
      'Matches your preferred performance category',
      'Within target budget threshold',
      'Optimized for software development & multitasking'
    ],
    budgetFit: 'EXACT',
    purposeFit: 'Coding & High Compute'
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50/70 via-purple-50/50 to-pink-50/40 border border-indigo-100 rounded-2xl p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-indigo-100/80 pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-600 text-white flex items-center justify-center shadow-md shadow-brand-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              Explainable AI Match Breakdown
            </h3>
            <p className="text-xs text-slate-500">
              Why this product was recommended for your profile and search intent
            </p>
          </div>
        </div>

        {/* Big Match Score Pill */}
        <div className="flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-xl border border-indigo-100 shadow-sm self-start sm:self-auto">
          <TrendingUp className="w-4 h-4 text-brand-600" />
          <span className="text-xs font-semibold text-slate-600">Relevance Score:</span>
          <span className="text-base font-extrabold text-brand-600">
            {matchScore}%
          </span>
        </div>
      </div>

      {/* Primary Reason */}
      <div className="bg-white/80 rounded-xl p-4 border border-indigo-50 mb-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-brand-700 mb-1 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-brand-600" />
          <span>Core Recommendation Rationale</span>
        </div>
        <p className="text-sm text-slate-800 font-medium leading-relaxed">
          {explanation.primaryReason}
        </p>
      </div>

      {/* Positive Alignment Factors */}
      <div>
        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          Scoring Factors:
        </h4>
        <div className="space-y-2">
          {explanation.matchFactors.map((factor, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{factor}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Transparent Disclaimer */}
      <div className="mt-5 pt-3 border-t border-indigo-100/60 flex items-center gap-1.5 text-[11px] text-slate-500">
        <ShieldCheck className="w-3.5 h-3.5 text-brand-500" />
        <span>Scored using only your inside-app activity and search intent. No external ad tracking.</span>
      </div>
    </div>
  );
};
