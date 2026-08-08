import React from 'react';
import { UserActivity } from '../../types';
import { Search, Eye, ShoppingCart, Heart, CheckCircle, Clock } from 'lucide-react';

interface ActivityTimelineProps {
  activities: UserActivity[];
}

export const ActivityTimeline: React.FC<ActivityTimelineProps> = ({ activities }) => {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'SEARCH':
        return <Search className="w-3.5 h-3.5 text-blue-500" />;
      case 'PRODUCT_VIEW':
      case 'PRODUCT_CLICK':
        return <Eye className="w-3.5 h-3.5 text-purple-500" />;
      case 'CART_ADD':
        return <ShoppingCart className="w-3.5 h-3.5 text-emerald-500" />;
      case 'WISHLIST_ADD':
        return <Heart className="w-3.5 h-3.5 text-rose-500" />;
      case 'PURCHASE':
        return <CheckCircle className="w-3.5 h-3.5 text-amber-500" />;
      default:
        return <Clock className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  const formatActivityText = (act: UserActivity) => {
    switch (act.activityType) {
      case 'SEARCH':
        return `Searched for "${act.metadata?.query || 'natural language query'}"`;
      case 'PRODUCT_VIEW':
        return `Viewed product "${act.productTitle || 'Product details'}"`;
      case 'PRODUCT_CLICK':
        return `Clicked product "${act.productTitle || 'Catalog item'}"`;
      case 'CART_ADD':
        return `Added "${act.productTitle || 'item'}" to shopping cart`;
      case 'WISHLIST_ADD':
        return `Saved "${act.productTitle || 'item'}" to wishlist`;
      case 'PURCHASE':
        return `Completed order for ${act.productTitle || 'items'}`;
      default:
        return `In-app browsing session`;
    }
  };

  if (activities.length === 0) {
    return (
      <div className="text-center py-6 text-slate-400 text-xs">
        No recent activity recorded yet. Start browsing or searching to train the model!
      </div>
    );
  }

  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {activities.slice(0, 10).map((activity, idx) => (
          <li key={activity.id || idx}>
            <div className="relative pb-8">
              {idx !== activities.length - 1 && idx < 9 ? (
                <span
                  className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-slate-200"
                  aria-hidden="true"
                />
              ) : null}
              <div className="relative flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-xs">
                  {getActivityIcon(activity.activityType)}
                </div>
                <div className="min-w-0 flex-1 flex justify-between space-x-4">
                  <div>
                    <p className="text-xs font-medium text-slate-800">
                      {formatActivityText(activity)}
                    </p>
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                      Event: {activity.activityType}
                    </span>
                  </div>
                  <div className="text-right text-[11px] whitespace-nowrap text-slate-400">
                    {new Date(activity.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
