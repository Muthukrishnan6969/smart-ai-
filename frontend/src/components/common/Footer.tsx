import React from 'react';
import { Sparkles, Shield, Cpu, Activity, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Brand & Purpose */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-500 to-purple-500 flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-bold text-lg text-white">
                Smart<span className="text-brand-400">Reco</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              AI-driven personalized recommendation engine powered by first-party user activity tracking, natural language intent understanding, and explainable ML scoring.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>100% First-Party Privacy Compliant</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products" className="hover:text-white transition-colors">
                  Product Catalog
                </Link>
              </li>
              <li>
                <Link to="/recommendations" className="hover:text-white transition-colors">
                  Personalized Feed
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-white transition-colors">
                  Interest Profile
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white transition-colors">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-white transition-colors">
                  Order History
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: AI Technology Stack */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              AI & Architecture
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-brand-400" />
                <span>FastAPI NLP Parser</span>
              </li>
              <li className="flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-purple-400" />
                <span>scikit-learn Intent Classifier</span>
              </li>
              <li className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-pink-400" />
                <span>Explainable Multi-Vector Matcher</span>
              </li>
              <li className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero Third-Party Tracking</span>
              </li>
            </ul>
          </div>

          {/* Col 4: MCA Project Details */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Project Info
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Full-Stack Master of Computer Applications (MCA) Capstone Project. Designed for transparent, explainable recommendations and production readiness.
            </p>
            <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700 text-xs">
              <div className="font-semibold text-slate-200">Tech Stack:</div>
              <div className="text-slate-400 mt-1">React + TS • Node Express • Python FastAPI • MongoDB</div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © {new Date().getFullYear()} SmartReco AI. Built with <Heart className="w-3.5 h-3.5 inline text-rose-500 mx-0.5" /> for modern intelligent e-commerce.
          </div>
          <div className="flex gap-4">
            <Link to="/admin" className="hover:text-slate-300">Admin Portal</Link>
            <span>•</span>
            <Link to="/profile" className="hover:text-slate-300">User Dashboard</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
