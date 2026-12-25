import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShieldCheck, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCustomer } from '../../context/CustomerContext';
import type { SupportedPaymentMethod } from '../../types/customer';

export const ShoppingCart: React.FC = () => {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    placeFoodOrder,
    reservations,
    theme,
  } = useCustomer();

  const navigate = useNavigate();
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [location, setLocation] = useState(() => {
    const active = reservations.find((r) => r.status === 'Checked-in');
    return active?.roomNumber ? `Room ${active.roomNumber}` : 'Suite 502';
  });
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<SupportedPaymentMethod>('Telebirr');
  const [submitting, setSubmitting] = useState(false);

  const subtotal = cart.reduce((s, c) => s + c.priceETB * c.quantity, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const tax = Math.round((subtotal - discount) * 0.12);
  const total = Math.max(0, subtotal - discount + tax);
  const isDark = theme === 'dark';

  const handleCheckout = async () => {
    if (cart.length === 0 || submitting) return;
    setSubmitting(true);
    await placeFoodOrder(
      fulfillment,
      fulfillment === 'delivery' ? location : 'Saffron Restaurant Pickup',
      paymentMethod,
      discount
    );
    setSubmitting(false);
    navigate('/customer/orders');
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className={`relative z-10 flex h-full w-full max-w-md flex-col shadow-2xl ${
              isDark ? 'bg-[#0b1f1a] text-white' : 'bg-white text-[#101614]'
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-[#062D26] px-5 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#D4AF76]" />
                <h2 className="font-display text-xl font-bold">Your Dining Cart</h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {cart.length === 0 ? (
                <div className="py-16 text-center space-y-2">
                  <ShoppingBag className="mx-auto h-10 w-10 text-[#D4AF76]" />
                  <p className="font-display text-lg font-bold">Your cart is empty</p>
                  <p className="text-xs opacity-60">Add Ethiopian dishes, coffee, or beverages to order.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center gap-3 rounded-2xl border p-3 ${
                      isDark ? 'border-white/10 bg-white/5' : 'border-[#E8DDCB] bg-[#FAF7F0]'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm font-bold">{item.name}</p>
                      <p className="text-xs font-semibold text-[#176B50]">
                        ETB {item.priceETB.toLocaleString()}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, -1)}
                          className="rounded-lg border border-[#D4AF76]/40 p-1 hover:bg-[#062D26] hover:text-white cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-xs font-bold min-w-[18px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, 1)}
                          className="rounded-lg border border-[#D4AF76]/40 p-1 hover:bg-[#062D26] hover:text-white cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="rounded-lg p-1.5 text-[#E87532] hover:bg-[#E87532]/10 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer Checkout */}
            {cart.length > 0 && (
              <div
                className={`border-t p-5 space-y-3 ${
                  isDark ? 'border-white/10 bg-[#071612]' : 'border-[#E8DDCB] bg-[#FAF7F0]'
                }`}
              >
                {/* Delivery vs Pickup */}
                <div className="grid grid-cols-2 gap-2">
                  {(['delivery', 'pickup'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setFulfillment(mode)}
                      className={`rounded-xl py-2 text-xs font-bold capitalize transition cursor-pointer ${
                        fulfillment === mode
                          ? 'bg-[#062D26] text-[#D4AF76]'
                          : 'border border-[#E8DDCB] bg-white text-[#062D26]'
                      }`}
                    >
                      {mode === 'delivery' ? 'Room Delivery' : 'Restaurant Pickup'}
                    </button>
                  ))}
                </div>

                {fulfillment === 'delivery' && (
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Room number (e.g. Room 304)"
                    className="w-full rounded-xl border border-[#E8DDCB] bg-white px-3 py-2 text-xs font-semibold text-[#062D26]"
                  />
                )}

                {/* Promo Code */}
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#B88646]" />
                    <input
                      type="text"
                      value={promo}
                      onChange={(e) => setPromo(e.target.value)}
                      placeholder="Promo (HABESHA10)"
                      className="w-full rounded-xl border border-[#E8DDCB] bg-white py-2 pr-3 pl-8 text-xs text-[#062D26]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setPromoApplied(promo.trim().toUpperCase() === 'HABESHA10')}
                    className="rounded-xl border border-[#062D26] px-3 text-xs font-bold hover:bg-[#062D26] hover:text-white cursor-pointer"
                  >
                    Apply
                  </button>
                </div>

                {/* Payment Method */}
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value as SupportedPaymentMethod)}
                  className="w-full rounded-xl border border-[#E8DDCB] bg-white px-3 py-2 text-xs font-semibold text-[#062D26]"
                >
                  <option value="Telebirr">Pay with Telebirr (Instant)</option>
                  <option value="Chapa">Pay with Chapa</option>
                  <option value="CBE">Pay with CBE Birr</option>
                  <option value="Visa/Mastercard">Visa / Mastercard</option>
                  <option value="Pay at Hotel">Charge to Room / Pay at Hotel</option>
                </select>

                {/* Totals */}
                <div className="space-y-1 text-xs pt-1">
                  <div className="flex justify-between opacity-75">
                    <span>Subtotal</span>
                    <span>ETB {subtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#176B50] font-semibold">
                      <span>Discount (10%)</span>
                      <span>-ETB {discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between opacity-75">
                    <span>Taxes &amp; Service (12%)</span>
                    <span>ETB {tax.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold pt-1 border-t border-[#E8DDCB]/60">
                    <span>Total</span>
                    <span className="text-[#176B50]">ETB {total.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleCheckout}
                  className="btn-primary w-full rounded-xl py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>{submitting ? 'Processing...' : `Checkout · ETB ${total.toLocaleString()}`}</span>
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
