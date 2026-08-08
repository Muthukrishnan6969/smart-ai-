import React from 'react';
import { StructuredIntent } from '../../types';
import { Brain, DollarSign, Tag, Laptop, Cpu, CheckCircle2 } from 'lucide-react';
import { Badge } from '../common/Badge';

interface InterpretedIntentBannerProps {
  intent: StructuredIntent;
  matchCount: number;
}

export const InterpretedIntentBanner: React.FC<InterpretedIntentBannerProps> = ({
  intent,
  matchCount,
}) => {
  return (
    <div className="bg-gradient-to-br from-indigo-900/5 via-purple-900/5 to-pink-900/5 border border-indigo-100 rounded-2xl p-5 mb-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-indigo-100/80 pb-4 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-sm">
            <Brain className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                Interpreted Search Intent
              </h3>
              <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                {Math.round(intent.intentConfidence * 100)}% Confidence
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Query: <span className="font-medium text-slate-700 italic">"{intent.rawQuery}"</span>
            </p>
          </div>
        </div>

        <div className="text-xs text-slate-600 font-medium">
          Found <span className="font-bold text-brand-600 text-sm">{matchCount}</span> AI-scored products
        </div>
      </div>

      {/* Extracted Entity Badges */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold text-slate-500 mr-1">Extracted Entities:</span>

        {intent.category && (
          <Badge variant="primary" size="md">
            <Laptop className="w-3 h-3 text-brand-600" />
            <span>Category: <strong className="capitalize">{intent.category}</strong></span>
          </Badge>
        )}

        {intent.budget?.max && (
          <Badge variant="success" size="md">
            <DollarSign className="w-3 h-3 text-emerald-600" />
            <span>Max Budget: <strong>${intent.budget.max}</strong></span>
          </Badge>
        )}

        {intent.purpose && intent.purpose.map((p, idx) => (
          <Badge key={idx} variant="purple" size="md">
            <Tag className="w-3 h-3 text-purple-600" />
            <span>Purpose: <strong className="capitalize">{p}</strong></span>
          </Badge>
        ))}

        {intent.brandPreference && intent.brandPreference.map((b, idx) => (
          <Badge key={idx} variant="neutral" size="md">
            <span>Brand: <strong>{b}</strong></span>
          </Badge>
        ))}

        {intent.specs && Object.entries(intent.specs).map(([key, val], idx) => (
          <Badge key={idx} variant="warning" size="md">
            <Cpu className="w-3 h-3 text-amber-600" />
            <span>{key.toUpperCase()}: <strong>{val}</strong></span>
          </Badge>
        ))}
      </div>
    </div>
  );
};
