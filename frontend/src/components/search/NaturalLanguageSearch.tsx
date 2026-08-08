import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles, ArrowRight, CornerDownLeft, Zap } from 'lucide-react';

interface NaturalLanguageSearchProps {
  initialQuery?: string;
  onSearch?: (query: string) => void;
  size?: 'large' | 'compact';
  autoFocus?: boolean;
}

const SAMPLE_QUERIES = [
  '💻 Fast 16GB coding laptop under $1600 with long battery',
  '🎧 Noise cancelling headphones for work focus under $400',
  '🎮 High refresh gaming laptop with RTX graphics around $1400',
  '🖥️ 27-inch 144Hz+ monitor for programming and multitasking',
  '📱 Premium smartphone with top tier camera and AI tools',
];

export const NaturalLanguageSearch: React.FC<NaturalLanguageSearchProps> = ({
  initialQuery = '',
  onSearch,
  size = 'large',
  autoFocus = false,
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [isFocused, setIsFocused] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    if (onSearch) {
      onSearch(query.trim());
    } else {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleSampleClick = (sample: string) => {
    // strip out leading emoji for clean search
    const cleanSample = sample.replace(/^[^\w]+/, '').trim();
    setQuery(cleanSample);
    if (onSearch) {
      onSearch(cleanSample);
    } else {
      navigate(`/search?q=${encodeURIComponent(cleanSample)}`);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form
        onSubmit={handleSearchSubmit}
        className={`relative transition-all duration-300 rounded-2xl ${
          isFocused ? 'ai-glow scale-[1.01]' : 'shadow-lg shadow-slate-200/60'
        }`}
      >
        {/* Glow border gradient backdrop */}
        <div
          className={`absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-brand-500 via-purple-500 to-pink-500 opacity-0 blur-sm transition duration-300 ${
            isFocused ? 'opacity-70' : 'group-hover:opacity-40'
          }`}
        />

        <div className="relative flex items-center bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
          {/* Sparkle AI Icon */}
          <div className="pl-4 sm:pl-5 text-brand-600">
            <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-brand-600 animate-pulse-slow" />
            </div>
          </div>

          {/* Input field */}
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            autoFocus={autoFocus}
            placeholder={
              size === 'large'
                ? "Describe what you need in plain English (e.g. 16GB coding laptop under $1500)..."
                : "Search with natural language..."
            }
            className={`w-full bg-transparent px-4 font-medium text-slate-800 placeholder-slate-400 focus:outline-none ${
              size === 'large' ? 'py-4 sm:py-5 text-base sm:text-lg' : 'py-3 text-sm'
            }`}
          />

          {/* Action button */}
          <div className="pr-2 sm:pr-3 flex items-center gap-2">
            <button
              type="submit"
              disabled={!query.trim()}
              className={`flex items-center gap-1.5 font-semibold text-white rounded-xl transition-all shadow-md ${
                query.trim()
                  ? 'bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-700 hover:to-purple-700 shadow-brand-500/25 active:scale-95'
                  : 'bg-slate-300 cursor-not-allowed opacity-60'
              } ${size === 'large' ? 'px-4 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base' : 'px-3 py-1.5 text-xs'}`}
            >
              <span>Match</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </form>

      {/* Suggested prompts rail */}
      {size === 'large' && (
        <div className="mt-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-2">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span>Try these natural language prompts:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_QUERIES.map((sample, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSampleClick(sample)}
                className="text-xs bg-white hover:bg-brand-50 text-slate-700 hover:text-brand-700 border border-slate-200 hover:border-brand-200 px-3 py-1.5 rounded-full shadow-sm transition-all hover:scale-[1.02] text-left"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
