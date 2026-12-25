import React, { useMemo, useState } from 'react';
import {
  BedDouble,
  CheckCircle2,
  Minus,
  Plus,
  Receipt,
  ShieldCheck,
  Sparkles,
  Tag,
  UtensilsCrossed,
  Wine,
} from 'lucide-react';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import {
  PAYMENT_METHODS,
  PaymentMethodSelector,
  type PaymentMethodId,
} from '../components/PaymentMethodSelector';

type FolioCategory = 'Rooms' | 'Food' | 'Alcohol & Bar' | 'Services';

interface PayableCatalogItem {
  id: string;
  name: string;
  subtitle: string;
  category: FolioCategory;
  priceUSD: number;
  image: string;
}

const PAYABLE_ITEMS: PayableCatalogItem[] = [
  // Rooms
  {
    id: 'room-deluxe',
    name: 'Deluxe King Room (1 Night)',
    subtitle: '42 m² · King Bed · Panoramic View',
    category: 'Rooms',
    priceUSD: 180,
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'room-suite',
    name: 'Executive Suite (1 Night)',
    subtitle: '68 m² · Living Lounge · Club Access',
    category: 'Rooms',
    priceUSD: 320,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=400&q=80',
  },
  // Food
  {
    id: 'food-beyaynetu',
    name: 'Royal Beyaynetu & Teff Injera Platter',
    subtitle: 'Saffron Fine Dining · Serves 2',
    category: 'Food',
    priceUSD: 24,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'food-ribeye',
    name: 'Prime Ribeye & Berbere Chimichurri',
    subtitle: 'Zuri Rooftop Grill · Chef Signature',
    category: 'Food',
    priceUSD: 44,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'food-tilapia',
    name: 'Lake Ziway Grilled Tilapia',
    subtitle: 'Lemon Herb · Fresh Catch',
    category: 'Food',
    priceUSD: 26,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=400&q=80',
  },
  // Alcohol & Bar
  {
    id: 'alc-moet',
    name: 'Moët & Chandon Impérial Brut (Bottle)',
    subtitle: 'Zuri Rooftop Bar · 12% ABV',
    category: 'Alcohol & Bar',
    priceUSD: 195,
    image: 'https://images.unsplash.com/photo-1578911373434-0cb395d2cbfb?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'alc-macallan',
    name: 'Macallan 12 Year Double Cask (50ml)',
    subtitle: 'Lobby Whiskey Lounge · 40% ABV',
    category: 'Alcohol & Bar',
    priceUSD: 38,
    image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'alc-tej',
    name: 'Royal Tigray Honey Tej Carafe',
    subtitle: 'House Reserve Brew · 9.5% ABV',
    category: 'Alcohol & Bar',
    priceUSD: 18,
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'alc-shiraz',
    name: 'Rift Valley Reserve Cabernet Shiraz',
    subtitle: 'Ethiopian Estate Vintage · Bottle',
    category: 'Alcohol & Bar',
    priceUSD: 54,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=400&q=80',
  },
  // Services
  {
    id: 'svc-spa',
    name: 'Royal Abyssinian Hammam & Massage',
    subtitle: '90-min Holistic Wellness Ritual',
    category: 'Services',
    priceUSD: 85,
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'svc-chauffeur',
    name: 'ADD Bole Airport Executive Chauffeur',
    subtitle: 'Private SUV · VIP Fast-Track',
    category: 'Services',
    priceUSD: 40,
    image: 'https://images.unsplash.com/photo-1549317661-bd82d8be6b98?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'svc-cabana',
    name: 'Heated Poolside VIP Cabana (Full Day)',
    subtitle: 'Fresh Juice Bar & Butler Service',
    category: 'Services',
    priceUSD: 65,
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=400&q=80',
  },
];

const USD_TO_ETB = 125;

export const PaymentsCheckoutPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | FolioCategory>('All');
  const [currency, setCurrency] = useState<'ETB' | 'USD'>('ETB');
  const [cart, setCart] = useState<Record<string, number>>({
    'room-deluxe': 1,
    'food-beyaynetu': 1,
    'alc-tej': 1,
    'svc-chauffeur': 1,
  });
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('telebirr');
  const [telebirrPhone, setTelebirrPhone] = useState('+251 911 248 910');
  const [guestName, setGuestName] = useState('');
  const [roomOrTable, setRoomOrTable] = useState('Suite 502 / Online Folio');
  const [receiptRef, setReceiptRef] = useState<string | null>(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All') return PAYABLE_ITEMS;
    return PAYABLE_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const nextQty = Math.max(0, (prev[id] ?? 0) + delta);
      if (nextQty === 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const formatMoney = (usd: number) => {
    if (currency === 'ETB') {
      return `ETB ${(usd * USD_TO_ETB).toLocaleString()}`;
    }
    return `$${usd.toLocaleString()}`;
  };

  const cartLines = PAYABLE_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map((item) => ({
    ...item,
    qty: cart[item.id],
    lineTotalUSD: item.priceUSD * cart[item.id],
  }));

  const categoryTotals = {
    Rooms: cartLines.filter((l) => l.category === 'Rooms').reduce((s, l) => s + l.lineTotalUSD, 0),
    Food: cartLines.filter((l) => l.category === 'Food').reduce((s, l) => s + l.lineTotalUSD, 0),
    'Alcohol & Bar': cartLines
      .filter((l) => l.category === 'Alcohol & Bar')
      .reduce((s, l) => s + l.lineTotalUSD, 0),
    Services: cartLines
      .filter((l) => l.category === 'Services')
      .reduce((s, l) => s + l.lineTotalUSD, 0),
  };

  const subtotalUSD = cartLines.reduce((sum, l) => sum + l.lineTotalUSD, 0);
  const discountUSD = promoApplied ? Math.round(subtotalUSD * 0.15) : 0;
  const taxUSD = Math.round((subtotalUSD - discountUSD) * 0.12);
  const totalUSD = subtotalUSD - discountUSD + taxUSD;

  const chosenMethodName =
    PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.name ?? 'Telebirr';

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (totalUSD <= 0) return;
    setReceiptRef(`HG-PAY-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#101614] flex flex-col">
      <Navbar />

      {/* Header Banner */}
      <div className="bg-[#062D26] pt-32 pb-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF76]/35 bg-white/5 px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-[#D4AF76] uppercase mb-4">
              <Receipt className="h-3.5 w-3.5" />
              Unified Hotel Payment Center
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">
              Pay for Rooms, Food, Alcohol &amp; Services
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-white/70 font-light">
              Settle your suite reservation, Saffron dining, Zuri rooftop bar &amp; wine cellar, or spa &amp; chauffeur services in one seamless checkout.
            </p>
          </div>

          {/* Currency Toggle */}
          <div className="inline-flex rounded-xl border border-[#D4AF76]/35 bg-white/10 p-1 self-start">
            {(['ETB', 'USD'] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setCurrency(curr)}
                className={`rounded-lg px-4 py-2 text-xs font-bold tracking-wider transition cursor-pointer ${
                  currency === curr
                    ? 'bg-[#D4AF76] text-[#062D26]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        {receiptRef ? (
          <div className="max-w-xl mx-auto rounded-3xl border border-[#E8DDCB] bg-white p-8 sm:p-10 text-center shadow-xl">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf8f1] text-[#176B50]">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h2 className="font-display text-3xl font-bold text-[#062D26]">Payment Authorized</h2>
            <p className="mt-1 text-xs font-bold tracking-widest text-[#B88646] uppercase">
              Receipt {receiptRef}
            </p>
            <p className="mt-4 text-sm text-[#062D26]/70">
              Thank you, <strong>{guestName || 'Valued Guest'}</strong>. Your folio for{' '}
              <strong>{roomOrTable}</strong> has been settled via{' '}
              <strong>{chosenMethodName}</strong>.
            </p>

            <div className="mt-6 rounded-2xl border border-[#E8DDCB] bg-[#FAF7F0] p-5 text-left text-xs space-y-2">
              {cartLines.map((line) => (
                <div key={line.id} className="flex justify-between">
                  <span>
                    {line.qty}× {line.name}
                  </span>
                  <span className="font-bold">{formatMoney(line.lineTotalUSD)}</span>
                </div>
              ))}
              <div className="border-t border-[#E8DDCB] pt-2 flex justify-between text-sm font-bold text-[#062D26]">
                <span>Total Paid (incl. 12% VAT/Fee)</span>
                <span className="text-[#176B50]">{formatMoney(totalUSD)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setReceiptRef(null)}
              className="btn-primary mt-6 rounded-full px-8 py-3 text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Make Another Payment
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Selectable Catalog */}
            <div className="lg:col-span-7 space-y-6">
              {/* Category Tabs */}
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'All', label: 'All Items', icon: Sparkles },
                    { id: 'Rooms', label: 'Rooms & Suites', icon: BedDouble },
                    { id: 'Food', label: 'Food & Dining', icon: UtensilsCrossed },
                    { id: 'Alcohol & Bar', label: 'Alcohol & Bar', icon: Wine },
                    { id: 'Services', label: 'Services & Spa', icon: Sparkles },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveCategory(tab.id)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                        active
                          ? 'bg-[#062D26] text-[#D4AF76] shadow-sm'
                          : 'bg-white border border-[#E8DDCB] text-[#062D26] hover:border-[#D4AF76]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Items Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {visibleItems.map((item) => {
                  const qty = cart[item.id] ?? 0;
                  return (
                    <div
                      key={item.id}
                      className={`rounded-2xl border bg-white overflow-hidden transition flex flex-col justify-between ${
                        qty > 0
                          ? 'border-[#176B50] ring-2 ring-[#176B50]/10 shadow-md'
                          : 'border-[#E8DDCB] hover:border-[#D4AF76]'
                      }`}
                    >
                      <div>
                        <div className="relative h-36">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                          <span className="absolute top-3 left-3 rounded-full bg-[#062D26]/90 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#D4AF76] uppercase">
                            {item.category}
                          </span>
                        </div>
                        <div className="p-4">
                          <h3 className="font-display text-lg font-bold text-[#062D26] leading-snug">
                            {item.name}
                          </h3>
                          <p className="mt-1 text-xs text-[#062D26]/60">{item.subtitle}</p>
                        </div>
                      </div>

                      <div className="px-4 pb-4 flex items-center justify-between">
                        <span className="text-base font-bold text-[#176B50]">
                          {formatMoney(item.priceUSD)}
                        </span>

                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            className="inline-flex items-center gap-1 rounded-xl bg-[#FAF7F0] border border-[#E8DDCB] px-3 py-1.5 text-xs font-bold text-[#062D26] hover:bg-[#062D26] hover:text-white transition cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" /> Add
                          </button>
                        ) : (
                          <div className="inline-flex items-center gap-2 rounded-xl bg-[#062D26] px-2 py-1 text-white">
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, -1)}
                              className="p-1 hover:text-[#D4AF76] cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="text-xs font-bold min-w-[16px] text-center">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, 1)}
                              className="p-1 hover:text-[#D4AF76] cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Folio Summary & Payment Methods */}
            <form
              onSubmit={handleCheckout}
              className="lg:col-span-5 rounded-3xl border border-[#E8DDCB] bg-white p-6 shadow-xl space-y-5 lg:sticky lg:top-24"
            >
              <div>
                <h2 className="font-display text-2xl font-bold text-[#062D26]">
                  Your Hotel Folio
                </h2>
                <p className="text-xs text-[#062D26]/60">
                  Itemized across Rooms, Food, Alcohol &amp; Services
                </p>
              </div>

              {/* Guest & Room/Table */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Guest Full Name *"
                  className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-3.5 py-2.5 text-xs font-semibold text-[#062D26] focus:border-[#D4AF76] focus:outline-none"
                />
                <input
                  type="text"
                  value={roomOrTable}
                  onChange={(e) => setRoomOrTable(e.target.value)}
                  placeholder="Room / Table #"
                  className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-3.5 py-2.5 text-xs font-semibold text-[#062D26] focus:border-[#D4AF76] focus:outline-none"
                />
              </div>

              {/* Category Breakdown */}
              <div className="rounded-2xl border border-[#E8DDCB] bg-[#FAF7F0] p-4 space-y-2 text-xs">
                {(Object.entries(categoryTotals) as Array<[FolioCategory, number]>).map(
                  ([cat, val]) =>
                    val > 0 && (
                      <div key={cat} className="flex justify-between text-[#062D26]/80">
                        <span>{cat}</span>
                        <span className="font-bold text-[#062D26]">{formatMoney(val)}</span>
                      </div>
                    )
                )}
                {discountUSD > 0 && (
                  <div className="flex justify-between text-[#176B50] font-semibold">
                    <span>Promo (GENNA2026 · 15%)</span>
                    <span>-{formatMoney(discountUSD)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#062D26]/65">
                  <span>Taxes &amp; Service Charge (12%)</span>
                  <span>{formatMoney(taxUSD)}</span>
                </div>
                <div className="border-t border-[#E8DDCB] pt-2.5 flex items-baseline justify-between">
                  <span className="text-sm font-bold text-[#062D26] uppercase">Total Due</span>
                  <span className="text-2xl font-display font-bold text-[#176B50]">
                    {formatMoney(totalUSD)}
                  </span>
                </div>
              </div>

              {/* Promo Code */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#B88646]" />
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promo code (try GENNA2026)"
                    className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] py-2 pr-3 pl-9 text-xs focus:border-[#D4AF76] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setPromoApplied(promoCode.trim().toUpperCase() === 'GENNA2026')}
                  className="rounded-xl border border-[#062D26] px-3.5 py-2 text-xs font-bold text-[#062D26] hover:bg-[#062D26] hover:text-white transition cursor-pointer"
                >
                  Apply
                </button>
              </div>

              {/* Best Payment Methods */}
              <PaymentMethodSelector
                selectedMethod={paymentMethod}
                onSelectMethod={setPaymentMethod}
                telebirrPhone={telebirrPhone}
                onTelebirrPhoneChange={setTelebirrPhone}
              />

              <button
                type="submit"
                disabled={totalUSD <= 0}
                className="btn-primary w-full py-4 rounded-xl text-sm font-bold tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>
                  Pay {formatMoney(totalUSD)} via {chosenMethodName.split(' ')[0]}
                </span>
              </button>
            </form>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
