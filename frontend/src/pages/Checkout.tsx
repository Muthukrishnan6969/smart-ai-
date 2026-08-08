import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, CreditCard, Truck, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { activityService } from '../services/activityService';

export const Checkout: React.FC = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    name: user?.name || 'Alex Chen',
    address: '742 Evergreen Terrace',
    city: 'San Francisco',
    state: 'CA',
    zip: '94107',
    country: 'United States',
  });

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      // Create Order in local storage
      const newOrder = {
        id: `ord_${Date.now()}`,
        items: cart,
        total: totalPrice + Math.round(totalPrice * 0.08),
        status: 'CONFIRMED',
        createdAt: new Date().toISOString(),
        shippingAddress,
      };

      const existing = JSON.parse(localStorage.getItem('smartreco_orders') || '[]');
      existing.unshift(newOrder);
      localStorage.setItem('smartreco_orders', JSON.stringify(existing));

      // Log PURCHASE Activity Event
      activityService.logActivity('PURCHASE', {
        productTitle: cart.map(i => i.product.title).join(', '),
        metadata: {
          orderId: newOrder.id,
          itemCount: cart.length,
          totalAmount: newOrder.total,
        }
      });

      clearCart();
      setLoading(false);
      navigate('/orders');
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Secure Checkout
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Review your items and complete your simulated AI-optimized purchase
        </p>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Shipping & Payment Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Address */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
              <Truck className="w-4 h-4 text-brand-600" />
              <span>Shipping Destination</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.name}
                  onChange={(e) => setShippingAddress({ ...shippingAddress, name: e.target.value })}
                  className="w-full bg-slate-50 p-2.5 rounded-xl border border-slate-200 focus:bg-white outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Street Address</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.address}
                  onChange={(e) => setShippingAddress({ ...shippingAddress, address: e.target.value })}
                  className="w-full bg-slate-50 p-2.5 rounded-xl border border-slate-200 focus:bg-white outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">City</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.city}
                  onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                  className="w-full bg-slate-50 p-2.5 rounded-xl border border-slate-200 focus:bg-white outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">State</label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.state}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                    className="w-full bg-slate-50 p-2.5 rounded-xl border border-slate-200 focus:bg-white outline-none"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">ZIP Code</label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.zip}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, zip: e.target.value })}
                    className="w-full bg-slate-50 p-2.5 rounded-xl border border-slate-200 focus:bg-white outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-brand-600" />
              <span>Simulated Payment (Zero-Risk Sandbox)</span>
            </h2>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center font-bold">
                  💳
                </div>
                <div>
                  <div className="font-bold text-slate-800">SmartReco Demo Instant Card</div>
                  <div className="text-[11px] text-slate-400">•••• •••• •••• 4242 (Auto-Approved)</div>
                </div>
              </div>
              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                Verified
              </span>
            </div>
          </div>
        </div>

        {/* Order Summary Column */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6 self-start">
          <h2 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3">
            Items in Order ({cart.length})
          </h2>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {cart.map(({ product, quantity }) => (
              <div key={product.id} className="flex items-center gap-3 text-xs">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-12 h-12 object-cover rounded-lg bg-slate-100 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-800 truncate">{product.title}</p>
                  <p className="text-slate-500 text-[11px]">Qty: {quantity} × ${product.price}</p>
                </div>
                <span className="font-extrabold text-slate-900">${product.price * quantity}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-100 pt-3 space-y-2 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal:</span>
              <span className="font-bold text-slate-900">${totalPrice}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Est. Taxes (8%):</span>
              <span className="font-bold text-slate-900">${Math.round(totalPrice * 0.08)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Fast Shipping:</span>
              <span className="font-bold text-emerald-600">FREE</span>
            </div>
            <div className="border-t border-slate-100 pt-2 flex justify-between text-sm font-extrabold text-slate-900">
              <span>Total Amount:</span>
              <span className="text-brand-600">${totalPrice + Math.round(totalPrice * 0.08)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-700 hover:to-purple-700 text-white font-bold text-sm rounded-xl shadow-md shadow-brand-500/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            <Lock className="w-4 h-4" />
            <span>{loading ? 'Processing Order...' : 'Place Order & Update Profile'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
