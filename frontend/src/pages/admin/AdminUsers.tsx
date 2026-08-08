import React, { useState, useEffect } from 'react';
import { Users, Mail, Compass, Target, Activity, Search, ShieldCheck } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { Loader } from '../../components/common/Loader';

export const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    adminService.getUserDirectory().then((data) => {
      setUsers(data);
      setLoading(false);
    });
  }, []);

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            User Intelligence Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time profiles derived from first-party in-app shopping telemetry
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search users by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 pl-10 pr-4 py-2 rounded-xl text-xs text-white placeholder-slate-500 border border-slate-800 focus:outline-none focus:border-purple-500"
          />
        </div>
        <div className="text-xs text-slate-400">
          Total Shoppers: <strong className="text-white">{filteredUsers.length}</strong>
        </div>
      </div>

      {/* User Directory Table */}
      {loading ? (
        <Loader message="Fetching user intelligence profiles..." />
      ) : (
        <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/80 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">User</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Top Affinity Category</th>
                  <th className="py-3 px-4">Purchase Intent (ML)</th>
                  <th className="py-3 px-4">In-App Events</th>
                  <th className="py-3 px-4">Joined Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-600/30 text-purple-300 border border-purple-500/30 flex items-center justify-center font-bold">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-white">{user.name}</div>
                          <div className="text-[11px] text-slate-400">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${
                        user.role === 'admin'
                          ? 'bg-purple-950 text-purple-400 border border-purple-800/60'
                          : 'bg-slate-800 text-slate-300'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-white">{user.topCategory}</div>
                      <div className="text-[10px] text-slate-400">{user.affinityScore}% affinity</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                        user.purchaseIntentLevel === 'HIGH'
                          ? 'bg-emerald-950 text-emerald-400 border-emerald-800/60'
                          : user.purchaseIntentLevel === 'MEDIUM'
                          ? 'bg-amber-950 text-amber-400 border-amber-800/60'
                          : 'bg-slate-800 text-slate-400 border-slate-700'
                      }`}>
                        {user.purchaseIntentLevel} ({Math.round(user.purchaseIntentScore * 100)}%)
                      </span>
                    </td>
                    <td className="py-3 px-4 font-bold text-purple-400">
                      {user.interactionCount} events
                    </td>
                    <td className="py-3 px-4 text-slate-400">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
