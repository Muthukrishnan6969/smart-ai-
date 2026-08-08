import React, { useState } from 'react';
import { Sparkles, Cpu, CheckCircle2, Play, Terminal, ArrowRight, Zap, RefreshCw } from 'lucide-react';
import { searchService } from '../../services/searchService';
import { InterpretedIntentBanner } from '../../components/search/InterpretedIntentBanner';

export const AdminAIInsights: React.FC = () => {
  const [testQuery, setTestQuery] = useState('lightweight laptop with 16GB RAM for programming under $1400');
  const [testResult, setTestResult] = useState<any | null>(null);
  const [testing, setTesting] = useState(false);

  const runModelTest = async (e: React.FormEvent) => {
    e.preventDefault();
    setTesting(true);
    try {
      const res = await searchService.search(testQuery);
      setTestResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setTesting(false);
    }
  };

  const modelMetrics = [
    { title: 'NLP Intent Accuracy', value: '94.8%', status: 'Optimal' },
    { title: 'Cosine Similarity P95', value: '0.88', status: 'High Alignment' },
    { title: 'Vector Vocabulary Size', value: '4,280 Tokens', status: 'Indexed' },
    { title: 'Inference Latency', value: '14ms', status: 'Ultra-Fast' },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          AI & ML Intelligence Workbench
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Monitor recommendation pipelines, model hyperparameters, and run live NLP sandbox tests
        </p>
      </div>

      {/* Model Health Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {modelMetrics.map((m, idx) => (
          <div key={idx} className="bg-slate-950 p-5 rounded-2xl border border-slate-800">
            <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">
              {m.title}
            </span>
            <div className="text-2xl font-extrabold text-white mt-1">{m.value}</div>
            <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-bold mt-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{m.status}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Live NLP Query Sandbox Tester */}
      <div className="bg-slate-950 rounded-3xl border border-slate-800 p-6 sm:p-8 space-y-6 text-white">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center font-bold">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base">Live NLP Sandbox & Entity Matcher</h2>
              <p className="text-xs text-slate-400">
                Execute raw natural language prompt through the entity extraction pipeline
              </p>
            </div>
          </div>

          <span className="text-xs bg-purple-950 text-purple-300 border border-purple-800/60 font-bold px-3 py-1 rounded-full">
            FastAPI Pipeline
          </span>
        </div>

        <form onSubmit={runModelTest} className="flex gap-3">
          <input
            type="text"
            required
            value={testQuery}
            onChange={(e) => setTestQuery(e.target.value)}
            className="flex-1 bg-slate-900 px-4 py-3 rounded-xl border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-purple-500"
            placeholder="Type any shopping prompt..."
          />
          <button
            type="submit"
            disabled={testing}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-purple-600/30 transition-all"
          >
            <Play className="w-4 h-4" />
            <span>{testing ? 'Parsing...' : 'Execute Test'}</span>
          </button>
        </form>

        {testResult && (
          <div className="space-y-4 pt-4 border-t border-slate-800 animate-fade-in">
            <h3 className="font-bold text-xs uppercase tracking-wider text-purple-400">
              Extraction Output & Scoring Result:
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 font-mono text-xs text-emerald-400 overflow-x-auto">
                <div className="text-[10px] text-slate-400 font-bold uppercase mb-2 font-sans">
                  Structured Intent Vector:
                </div>
                <pre>{JSON.stringify(testResult.intent, null, 2)}</pre>
              </div>

              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs space-y-3">
                <div className="text-[10px] text-slate-400 font-bold uppercase mb-2">
                  Top Matched Products ({testResult.products.length} found):
                </div>
                {testResult.products.slice(0, 3).map((p: any) => (
                  <div key={p.id} className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800">
                    <div className="truncate max-w-[200px] text-white font-medium">{p.title}</div>
                    <span className="text-purple-400 font-bold">${p.price} ({p.matchScore}% Match)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
