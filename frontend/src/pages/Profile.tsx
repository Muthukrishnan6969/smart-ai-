import React, { useState, useEffect } from 'react';
import { User, Mail, ShieldCheck, RefreshCw, Trash2, Sparkles, Compass } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { activityService } from '../services/activityService';
import { InterestProfileWidget } from '../components/user/InterestProfileWidget';
import { PurchaseIntentIndicator } from '../components/user/PurchaseIntentIndicator';
import { ActivityTimeline } from '../components/user/ActivityTimeline';
import { UserInterestProfile, PurchaseIntentData, UserActivity } from '../types';
import { Loader } from '../components/common/Loader';

export const Profile: React.FC = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserInterestProfile | null>(null);
  const [intentData, setIntentData] = useState<PurchaseIntentData | null>(null);
  const [activities, setActivities] = useState<UserActivity[]>([]);
  const [loading, setLoading] = useState(true);

  const loadUserData = async () => {
    setLoading(true);
    try {
      const [intProfile, pIntent, acts] = await Promise.all([
        activityService.getUserInterestProfile(),
        activityService.getPurchaseIntent(),
        activityService.getUserActivities(),
      ]);
      setProfile(intProfile);
      setIntentData(pIntent);
      setActivities(acts);
    } catch (err) {
      console.error('Error loading profile intelligence:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUserData();
  }, []);

  const handleClearHistory = () => {
    if (window.confirm('Reset your in-app browsing history? This will recalibrate your AI recommendations back to initial cold-start baseline.')) {
      activityService.clearActivities();
      loadUserData();
    }
  };

  if (loading) {
    return <Loader message="Aggregating user interest vectors and intent models..." size="lg" />;
  }

  return (
    <div className="space-y-8 pb-16">
      {/* Header & User Info */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-600 to-purple-600 text-white font-extrabold text-2xl flex items-center justify-center shadow-lg shadow-brand-500/20">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">{user?.name}</h1>
              <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2.5 py-0.5 rounded-full capitalize">
                {user?.role}
              </span>
            </div>
            <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-1">
              <Mail className="w-3.5 h-3.5" />
              <span>{user?.email}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadUserData}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Recalculate AI Vectors</span>
          </button>
          <button
            onClick={handleClearHistory}
            className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Reset History</span>
          </button>
        </div>
      </div>

      {/* Privacy Guarantee Alert */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-emerald-900">
        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Strict 1st-Party Privacy Guarantee:</span>
          <p className="text-emerald-800 mt-0.5 leading-relaxed">
            SmartReco only collects and analyzes activity generated <em>inside this application</em> (searches, product clicks, cart adds). We never track third-party cookies or sell user telemetry.
          </p>
        </div>
      </div>

      {/* AI Vector Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {profile && <InterestProfileWidget profile={profile} />}
        {intentData && <PurchaseIntentIndicator intentData={intentData} />}
      </div>

      {/* Real-time In-App Activity Event Stream */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
          <div>
            <h3 className="font-extrabold text-slate-900 text-lg">In-App Activity Event Stream</h3>
            <p className="text-xs text-slate-500">
              Raw telemetry ingested into MongoDB and transformed into Scikit-learn feature vectors
            </p>
          </div>
          <span className="text-xs font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
            {activities.length} Recorded Events
          </span>
        </div>

        <ActivityTimeline activities={activities} />
      </div>
    </div>
  );
};
