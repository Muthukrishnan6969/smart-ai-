import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowRight, CheckCircle2, Clock, Truck } from 'lucide-react';

export const Orders: React.FC = () => {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('smartreco_orders') || '[]');
    if (saved.length === 0) {
      // Seed an initial demo order
      const initial = [
        {
          id: 'ord_demo_982',
          items: [
            {
              product: {
                id: 'prod_1',
                title: 'MacBook Pro 16" M3 Max (36GB RAM, 1TB SSD)',
                brand: 'Apple',
                price: 2499,
                images: [
                  'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=60'
                ]
              },
              quantity: 1
            }
          ],
          total: 2699,
          status: 'DELIVERED',
          createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
          shippingAddress: {
            name: 'Alex Chen',
            address: '742 Evergreen Terrace',
            city: 'San Francisco',
            state: 'CA',
            zip: '94107'
          }
        }
      ];
      setOrders(initial);
      localStorage.setItem('smartreco_orders', JSON.stringify(initial));
    } else {
      setOrders(saved);
    }
  }, []);

  return (
    <div className="space-y-8 pb-16">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Your Order History
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Past purchases are weighted in your long-term category affinity model
        </p>
      </div>

      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm"
          >
            {/* Header */}
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <span className="text-slate-400 font-bold block uppercase text-[10px]">Order ID</span>
                  <span className="font-extrabold text-slate-800">{order.id}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block uppercase text-[10px]">Placed On</span>
                  <span className="font-semibold text-slate-700">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block uppercase text-[10px]">Total Paid</span>
                  <span className="font-extrabold text-brand-600">${order.total}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{order.status}</span>
                </span>
              </div>
            </div>

            {/* Items */}
            <div className="p-6 space-y-4">
              {order.items.map((item: any, idx: number) => (
                <div key={idx} className="flex items-center gap-4">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    className="w-16 h-16 object-cover rounded-xl bg-slate-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold text-brand-600 uppercase">
                      {item.product.brand}
                    </span>
                    <Link
                      to={`/products/${item.product.id}`}
                      className="font-bold text-slate-900 text-sm block hover:text-brand-600 truncate"
                    >
                      {item.product.title}
                    </Link>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Quantity: {item.quantity} • ${item.product.price} each
                    </p>
                  </div>
                  <Link
                    to={`/products/${item.product.id}`}
                    className="text-xs font-bold text-brand-600 hover:underline shrink-0"
                  >
                    View Details
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
