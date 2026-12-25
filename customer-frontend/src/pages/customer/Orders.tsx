import React from 'react';
import { motion } from 'framer-motion';
import { Check, Download, RefreshCw, Star, XCircle } from 'lucide-react';
import { useCustomer } from '../../context/CustomerContext';
import type { OrderTrackingStatus } from '../../types/customer';

const DELIVERY_STEPS: OrderTrackingStatus[] = [
  'Order Placed',
  'Order Confirmed',
  'Preparing',
  'Ready',
  'Out for Delivery',
  'Delivered',
];

const PICKUP_STEPS: OrderTrackingStatus[] = [
  'Order Placed',
  'Order Confirmed',
  'Preparing',
  'Ready',
  'Delivered',
];

export const CustomerOrders: React.FC = () => {
  const { orders, cancelOrder, rateOrder, addToCart, setCartOpen, showToast, theme } =
    useCustomer();
  const isDark = theme === 'dark';
  const cardBg = isDark
    ? 'bg-[#0f241f] border-white/10 text-white'
    : 'bg-white border-[#E8DDCB] text-[#101614]';

  return (
    <div className="space-y-6">
      {orders.map((order) => {
        const steps = order.fulfillment === 'pickup' ? PICKUP_STEPS : DELIVERY_STEPS;
        const currentIdx = Math.max(0, steps.indexOf(order.status));
        const isCancelled = order.status === 'Cancelled';

        return (
          <div key={order.id} className={`rounded-3xl border p-5 sm:p-6 shadow-xs space-y-5 ${cardBg}`}>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E8DDCB]/40">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-sm font-bold text-[#B88646]">{order.id}</span>
                  <span className="rounded-full bg-[#176B50]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#176B50] capitalize">
                    {order.fulfillment} · {order.deliveryLocation}
                  </span>
                </div>
                <p className="text-xs opacity-65 mt-1">
                  {order.createdAt} · ETA: <strong>{order.estimatedTime}</strong> ·{' '}
                  {order.paymentMethod} ({order.paymentStatus})
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-lg font-bold text-[#176B50]">
                  ETB {order.totalETB.toLocaleString()}
                </p>
                <span
                  className={`text-xs font-bold ${
                    isCancelled ? 'text-red-500' : 'text-[#B88646]'
                  }`}
                >
                  {order.status}
                </span>
              </div>
            </div>

            {/* Items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center gap-3 rounded-2xl border p-2.5 ${
                    isDark ? 'border-white/10 bg-white/5' : 'border-[#E8DDCB] bg-[#FAF7F0]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-12 w-12 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold">{item.name}</p>
                    <p className="text-[11px] opacity-70">
                      {item.quantity} × ETB {item.priceETB.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Animated Horizontal Tracking Timeline */}
            {!isCancelled && (
              <div className="pt-2">
                <div className="flex items-center justify-between gap-1 overflow-x-auto pb-2">
                  {steps.map((step, idx) => {
                    const done = idx <= currentIdx;
                    return (
                      <div key={step} className="flex-1 min-w-[90px] flex flex-col items-center text-center relative">
                        <motion.div
                          initial={{ scale: 0.85 }}
                          animate={{ scale: done ? 1 : 0.9 }}
                          className={`z-10 flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                            done
                              ? 'bg-[#176B50] text-white shadow'
                              : isDark
                              ? 'bg-white/10 text-white/40'
                              : 'bg-[#E8DDCB] text-[#062D26]/50'
                          }`}
                        >
                          {done ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                        </motion.div>
                        <span className={`mt-1.5 text-[10.5px] font-semibold ${done ? 'text-[#176B50]' : 'opacity-50'}`}>
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E8DDCB]/40">
              <div className="flex flex-wrap gap-2">
                {(order.status === 'Order Placed' || order.status === 'Order Confirmed') && (
                  <button
                    type="button"
                    onClick={() => cancelOrder(order.id)}
                    className="inline-flex items-center gap-1 rounded-xl border border-red-300 px-3 py-1.5 text-xs font-bold text-red-600 cursor-pointer"
                  >
                    <XCircle className="h-3.5 w-3.5" /> Cancel Order
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    order.items.forEach((it) =>
                      addToCart(
                        {
                          id: it.id,
                          name: it.name,
                          priceETB: it.priceETB,
                          image: it.image,
                          category: 'Reorder',
                        },
                        it.quantity
                      )
                    );
                    setCartOpen(true);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#062D26] px-3 py-1.5 text-xs font-bold text-[#D4AF76] cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> Reorder
                </button>
                <button
                  type="button"
                  onClick={() => showToast(`Receipt downloaded for ${order.id}`)}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#E8DDCB] px-3 py-1.5 text-xs font-semibold cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" /> Receipt
                </button>
              </div>

              {order.status === 'Delivered' && (
                <div className="flex items-center gap-1">
                  <span className="text-xs opacity-70 mr-1">Rate:</span>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => rateOrder(order.id, s)}
                      className="cursor-pointer"
                    >
                      <Star
                        className={`h-4 w-4 ${
                          (order.rated ?? 0) >= s
                            ? 'fill-[#D4AF76] text-[#D4AF76]'
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
