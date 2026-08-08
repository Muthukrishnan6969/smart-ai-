import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 max-w-lg mx-auto shadow-sm my-8">
        <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
          <ShoppingCart className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-extrabold text-slate-900">Your Shopping Cart is Empty</h2>
        <p className="text-xs text-slate-500 mt-1 mb-6">
          Explore smart recommendations or search by what you need with our natural language AI.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
        >
          <span>Start Shopping</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Shopping Cart ({totalItems} items)
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Cart items automatically update your high-intent buying probability model
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Cart Item List */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center gap-4 shadow-sm"
            >
              <img
                src={product.images[0]}
                alt={product.title}
                className="w-24 h-24 object-cover rounded-xl bg-slate-100 shrink-0"
              />

              <div className="flex-1 min-w-0 text-center sm:text-left">
                <span className="text-[10px] font-bold uppercase text-brand-600 tracking-wider">
                  {product.brand}
                </span>
                <Link
                  to={`/products/${product.id}`}
                  className="font-bold text-slate-900 text-sm block hover:text-brand-600 line-clamp-1"
                >
                  {product.title}
                </Link>
                <div className="text-xs font-semibold text-slate-500 mt-1">
                  ${product.price} each
                </div>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => updateQuantity(product.id, quantity - 1)}
                  className="w-7 h-7 bg-white rounded-lg flex items-center justify-center text-slate-700 hover:bg-slate-200 transition-colors shadow-xs"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-bold w-6 text-center text-slate-800">
                  {quantity}
                </span>
                <button
                  onClick={() => updateQuantity(product.id, quantity + 1)}
                  className="w-7 h-7 bg-white rounded-lg flex items-center justify-center text-slate-700 hover:bg-slate-200 transition-colors shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Subtotal & Delete */}
              <div className="flex items-center gap-4">
                <span className="text-base font-extrabold text-slate-900 min-w-[70px] text-right">
                  ${product.price * quantity}
                </span>
                <button
                  onClick={() => removeFromCart(product.id)}
                  className="p-2 text-slate-400 hover:text-rose-600 transition-colors"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          <div className="flex justify-between pt-2">
            <button
              onClick={clearCart}
              className="text-xs font-bold text-slate-500 hover:text-rose-600 transition-colors"
            >
              Clear Cart
            </button>
            <Link
              to="/products"
              className="text-xs font-bold text-brand-600 hover:underline"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {/* Order Summary Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <h2 className="font-extrabold text-slate-900 text-lg border-b border-slate-100 pb-4">
            Order Summary
          </h2>

          <div className="space-y-3 text-xs sm:text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal ({totalItems} items)</span>
              <span className="font-semibold text-slate-900">${totalPrice}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Estimated Shipping</span>
              <span className="font-semibold text-emerald-600">FREE</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Taxes (Estimated)</span>
              <span className="font-semibold text-slate-900">${Math.round(totalPrice * 0.08)}</span>
            </div>
            <div className="border-t border-slate-100 pt-3 flex justify-between text-base font-extrabold text-slate-900">
              <span>Total</span>
              <span className="text-brand-600">${totalPrice + Math.round(totalPrice * 0.08)}</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            className="w-full py-3.5 bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-700 hover:to-purple-700 text-white font-bold text-sm rounded-xl shadow-md shadow-brand-500/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="bg-purple-50/70 p-3.5 rounded-xl border border-purple-100 flex items-start gap-2.5 text-xs text-purple-900">
            <Sparkles className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
            <p className="leading-snug text-[11px]">
              Proceeding to checkout establishes a <strong>HIGH</strong> purchase-intent probability score in your real-time profile.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
