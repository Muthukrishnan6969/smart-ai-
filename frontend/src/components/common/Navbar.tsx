import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Sparkles, 
  Search, 
  ShoppingCart, 
  Heart, 
  User as UserIcon, 
  ShieldCheck, 
  Menu, 
  X,
  Compass,
  Laptop
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

export const Navbar: React.FC = () => {
  const { user, isAdmin, switchRole } = useAuth();
  const { totalItems } = useCart();
  const { wishlist } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navSearchQuery, setNavSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (navSearchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(navSearchQuery.trim())}`);
      setNavSearchQuery('');
    }
  };

  const isCurrentPage = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 glass-nav shadow-sm transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-ai flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-slate-900 flex items-center gap-1">
                Smart<span className="ai-gradient-text">Reco</span>
              </span>
              <span className="text-[10px] font-semibold tracking-wider text-brand-600 uppercase block -mt-1">
                AI Recommendations
              </span>
            </div>
          </Link>

          {/* Nav Search bar for quick queries (hidden on Home hero) */}
          {location.pathname !== '/' && (
            <form onSubmit={handleNavSearch} className="hidden md:flex flex-1 max-w-md relative">
              <input
                type="text"
                placeholder="Ask AI (e.g. 16GB coding laptop under $1500)..."
                value={navSearchQuery}
                onChange={(e) => setNavSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100/90 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            </form>
          )}

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-600">
            <Link
              to="/products"
              className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                isCurrentPage('/products') ? 'text-brand-600 bg-brand-50 font-semibold' : 'hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Laptop className="w-4 h-4" />
              Products
            </Link>
            <Link
              to="/recommendations"
              className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                isCurrentPage('/recommendations') ? 'text-brand-600 bg-brand-50 font-semibold' : 'hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Compass className="w-4 h-4 text-purple-600" />
              For You
            </Link>
            <Link
              to="/profile"
              className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                isCurrentPage('/profile') ? 'text-brand-600 bg-brand-50 font-semibold' : 'hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <UserIcon className="w-4 h-4" />
              Profile & Interests
            </Link>
            {isAdmin && (
              <Link
                to="/admin"
                className="px-3 py-2 rounded-lg text-purple-700 bg-purple-50 hover:bg-purple-100 transition-colors flex items-center gap-1.5 font-semibold"
              >
                <ShieldCheck className="w-4 h-4 text-purple-600" />
                Admin Dashboard
              </Link>
            )}
          </nav>

          {/* Actions & Role Switcher */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Demo Role Switcher Toggle */}
            <button
              onClick={() => switchRole(isAdmin ? 'user' : 'admin')}
              className={`text-xs px-2.5 py-1.5 rounded-full border transition-all font-semibold flex items-center gap-1.5 ${
                isAdmin 
                  ? 'bg-purple-100 text-purple-800 border-purple-300 shadow-sm' 
                  : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'
              }`}
              title="Toggle between regular user and admin view for testing"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Role: {isAdmin ? 'Admin' : 'User'}</span>
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors"
              title="Shopping Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-brand-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* User Profile Avatar Link */}
            <Link
              to="/profile"
              className="flex items-center gap-2 pl-2 border-l border-slate-200"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-500 to-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                {user?.name?.charAt(0) || 'U'}
              </div>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md px-4 pt-3 pb-6 space-y-3">
          <form onSubmit={handleNavSearch} className="relative">
            <input
              type="text"
              placeholder="Ask AI (e.g. coding laptop under $1500)..."
              value={navSearchQuery}
              onChange={(e) => setNavSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100 border border-slate-200 rounded-lg"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          </form>

          <div className="flex flex-col gap-1 text-sm font-medium">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100"
            >
              Home
            </Link>
            <Link
              to="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100"
            >
              All Products
            </Link>
            <Link
              to="/recommendations"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 text-purple-600 font-semibold"
            >
              Personalized Recommendations
            </Link>
            <Link
              to="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100"
            >
              User Profile & Interests
            </Link>
            <Link
              to="/orders"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100"
            >
              My Orders
            </Link>
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg bg-purple-50 text-purple-700 font-bold"
              >
                Admin Dashboard
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
