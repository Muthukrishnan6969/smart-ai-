import React, { useState, useEffect } from 'react';
import { Search, Brain, CheckCircle2, DollarSign, Tag, Cpu, Laptop, Terminal } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { Loader } from '../../components/common/Loader';

export const AdminSearchAnalytics: React.FC = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLog, setSelectedLog] = useState<any | null>(null);

  useEffect(() => {
    adminService.getSearchAnalytics().then((data) => {
      setLogs(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            NLP Search Analytics & Entity Extraction
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time query parsing logs, intent classification, and parameter extractions
          </p>
        </div>
      </div>

      {/* Logs Table */}
      {loading ? (
        <Loader message="Aggregating natural language search logs..." />
      ) : (
        <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/80 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Raw Natural Language Query</th>
                  <th className="py-3 px-4">Extracted Category</th>
                  <th className="py-3 px-4">Budget Filter</th>
                  <th className="py-3 px-4">Extracted Specs / Purpose</th>
                  <th className="py-3 px-4">Confidence</th>
                  <th className="py-3 px-4">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {logs.map((log) => (
                  <tr
                    key={log.id}
                    onClick={() => setSelectedLog(log)}
                    className="hover:bg-slate-900/50 cursor-pointer transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="font-bold text-white max-w-xs truncate">
                        "{log.rawQuery}"
                      </div>
                      <div className="text-[10px] text-slate-500">User: {log.userName}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-semibold text-purple-400 capitalize">
                        {log.extractedEntities.category || 'Any'}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {log.extractedEntities.budgetMax ? (
                        <span className="bg-emerald-950 text-emerald-400 border border-emerald-800/60 font-bold px-2 py-0.5 rounded-full text-[10px]">
                          &le; ${log.extractedEntities.budgetMax}
                        </span>
                      ) : (
                        <span className="text-slate-500">None</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {log.extractedEntities.purpose?.map((p: string, idx: number) => (
                          <span key={idx} className="bg-slate-900 border border-slate-700 text-slate-300 text-[10px] px-1.5 py-0.5 rounded">
                            {p}
                          </span>
                        ))}
                        {log.extractedEntities.specs?.ram && (
                          <span className="bg-indigo-950 text-indigo-300 border border-indigo-800/60 text-[10px] px-1.5 py-0.5 rounded font-bold">
                            {log.extractedEntities.specs.ram}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="bg-indigo-950 text-indigo-400 border border-indigo-800/60 font-bold px-2 py-0.5 rounded-full text-[10px]">
                        {Math.round(log.intentConfidence * 100)}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-500">
                      {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* JSON Inspector Modal */}
      {selectedLog && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full text-white shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-extrabold text-base flex items-center gap-2">
                <Terminal className="w-4 h-4 text-purple-400" />
                <span>Structured NLP Parsing Payload</span>
              </h3>
              <button
                onClick={() => setSelectedLog(null)}
                className="text-slate-400 hover:text-white text-xs font-bold"
              >
                Close
              </button>
            </div>

            <div className="text-xs bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-emerald-400 overflow-x-auto max-h-72">
              <pre>{JSON.stringify(selectedLog, null, 2)}</pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
