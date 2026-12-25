import React, { useMemo, useState } from 'react';
import {
  Check,
  ChefHat,
  GlassWater,
  Plus,
  Sparkles,
  UtensilsCrossed,
  Wine,
  X,
} from 'lucide-react';
import type { DiningOrder, MenuCatalogItem } from '../types/admin';

interface DiningAndBarPageProps {
  initialTab?: 'orders' | 'catalog';
  orders: DiningOrder[];
  menuItems: MenuCatalogItem[];
  onAdvanceOrderStatus: (orderId: string) => void;
  onCreateOrder: (order: DiningOrder) => void;
  onToggleMenuAvailability: (itemId: string) => void;
  onRestockMenuItem: (itemId: string, delta: number) => void;
}

export const DiningAndBarPage: React.FC<DiningAndBarPageProps> = ({
  initialTab = 'orders',
  orders,
  menuItems,
  onAdvanceOrderStatus,
  onCreateOrder,
  onToggleMenuAvailability,
  onRestockMenuItem,
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'catalog'>(initialTab);
  const [orderFilter, setOrderFilter] = useState<'All' | 'Food' | 'Alcohol & Bar' | 'Food & Bar Combo'>('All');
  const [menuFilter, setMenuFilter] = useState<string>('All');
  const [newOrderOpen, setNewOrderOpen] = useState(false);

  // New Order Form State
  const [outlet, setOutlet] = useState<DiningOrder['outlet']>('Zuri Rooftop Bar');
  const [tableOrRoom, setTableOrRoom] = useState('Table 09');
  const [selectedItemId, setSelectedItemId] = useState(menuItems[0]?.id ?? '');
  const [quantity, setQuantity] = useState(2);

  // Sync tab when navigating between "Dining, Bar & POS" and "Menu & Alcohol"
  React.useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const filteredOrders = useMemo(() => {
    if (orderFilter === 'All') return orders;
    return orders.filter((o) => o.category === orderFilter);
  }, [orders, orderFilter]);

  const filteredMenu = useMemo(() => {
    if (menuFilter === 'All') return menuItems;
    if (menuFilter === 'Alcohol Only') return menuItems.filter((m) => m.isAlcoholic);
    if (menuFilter === 'Food Only') return menuItems.filter((m) => !m.isAlcoholic);
    return menuItems.filter((m) => m.category === menuFilter);
  }, [menuItems, menuFilter]);

  const totalOrderRevenue = orders.reduce((sum, o) => sum + o.amountETB, 0);
  const alcoholRevenue = orders
    .filter((o) => o.category === 'Alcohol & Bar' || o.category === 'Food & Bar Combo')
    .reduce((sum, o) => sum + o.amountETB, 0);

  const handleCreatePosOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const chosen = menuItems.find((m) => m.id === selectedItemId) ?? menuItems[0];
    if (!chosen) return;

    const newOrder: DiningOrder = {
      id: `POS-${Math.floor(890 + Math.random() * 100)}`,
      outlet,
      tableOrRoom: tableOrRoom.trim() || 'Table 01',
      category: chosen.isAlcoholic ? 'Alcohol & Bar' : 'Food',
      itemsSummary: `${quantity}x ${chosen.name}`,
      amountETB: chosen.priceETB * quantity,
      status: 'Preparing',
      time: 'Just now',
      serverName: 'Meron H.',
    };
    onCreateOrder(newOrder);
    setNewOrderOpen(false);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[24px] font-bold text-[#12261e]">
            Dining, Bar &amp; Alcohol Operations
          </h1>
          <p className="text-[13.5px] text-[#5e7369]">
            Manage restaurant tickets, rooftop bar orders, wine &amp; spirits cellar, and room service.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="inline-flex rounded-xl border border-[#dfe6df] bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`rounded-lg px-3.5 py-1.5 text-[13px] font-semibold transition cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-[#053225] text-white'
                  : 'text-[#465e53] hover:bg-[#f4f7f4]'
              }`}
            >
              Live POS Orders
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('catalog')}
              className={`rounded-lg px-3.5 py-1.5 text-[13px] font-semibold transition cursor-pointer ${
                activeTab === 'catalog'
                  ? 'bg-[#053225] text-white'
                  : 'text-[#465e53] hover:bg-[#f4f7f4]'
              }`}
            >
              Menu &amp; Alcohol Cellar
            </button>
          </div>

          <button
            type="button"
            onClick={() => setNewOrderOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0b6b4b] px-4 py-2 text-[13.5px] font-semibold text-white shadow-sm hover:bg-[#08543a] transition cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>New POS Order</span>
          </button>
        </div>
      </div>

      {/* F&B + Alcohol KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl bg-gradient-to-br from-[#0a6a4a] to-[#043626] p-4 text-white">
          <div className="flex items-center gap-2 text-[12.5px] text-[#cbe9da]">
            <UtensilsCrossed className="h-4 w-4" />
            <span>Today&apos;s Dining &amp; Bar</span>
          </div>
          <p className="mt-1.5 text-[24px] font-bold">
            ETB {(totalOrderRevenue + 90550).toLocaleString()}
          </p>
          <p className="text-[11.5px] text-[#8be4b5] mt-1">+14.2% vs yesterday</p>
        </div>

        <div className="rounded-2xl border border-[#e3dbf9] bg-[#f4effd] p-4">
          <div className="flex items-center gap-2 text-[12.5px] text-[#433863]">
            <Wine className="h-4 w-4 text-[#7c3aed]" />
            <span>Alcohol, Wine &amp; Bar</span>
          </div>
          <p className="mt-1.5 text-[24px] font-bold text-[#1d1536]">
            ETB {(alcoholRevenue + 28000).toLocaleString()}
          </p>
          <p className="text-[11.5px] text-[#6d28d9] mt-1">Zuri Rooftop &amp; Whiskey Lounge</p>
        </div>

        <div className="rounded-2xl border border-[#d6eee2] bg-[#eaf8f1] p-4">
          <div className="flex items-center gap-2 text-[12.5px] text-[#284b3b]">
            <ChefHat className="h-4 w-4 text-[#0b6b4b]" />
            <span>Active Kitchen &amp; Bar Tickets</span>
          </div>
          <p className="mt-1.5 text-[24px] font-bold text-[#10261d]">
            {orders.filter((o) => o.status !== 'Billed').length} active
          </p>
          <p className="text-[11.5px] text-[#0b6b4b] mt-1">Avg prep time: 14 mins</p>
        </div>

        <div className="rounded-2xl border border-[#f8e1d2] bg-[#fdf1ea] p-4">
          <div className="flex items-center gap-2 text-[12.5px] text-[#63402c]">
            <GlassWater className="h-4 w-4 text-[#ea580c]" />
            <span>Cellar Bottles in Stock</span>
          </div>
          <p className="mt-1.5 text-[24px] font-bold text-[#2b180e]">
            {menuItems
              .filter((m) => m.isAlcoholic)
              .reduce((acc, m) => acc + m.stockCount, 0)}{' '}
            units
          </p>
          <p className="text-[11.5px] text-[#c2410c] mt-1">1 vintage below threshold</p>
        </div>
      </div>

      {/* TAB 1: LIVE POS ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['All', 'Food', 'Alcohol & Bar', 'Food & Bar Combo'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setOrderFilter(cat)}
                className={`rounded-xl px-3.5 py-1.5 text-[13px] font-semibold transition cursor-pointer ${
                  orderFilter === cat
                    ? 'bg-[#053225] text-white'
                    : 'bg-white border border-[#e2e8e2] text-[#455e52] hover:bg-[#f2f6f3]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-[#e4eae4] bg-white p-5 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#0b6b4b]">
                      {order.category === 'Alcohol & Bar' ? (
                        <Wine className="h-3.5 w-3.5 text-[#7c3aed]" />
                      ) : (
                        <UtensilsCrossed className="h-3.5 w-3.5" />
                      )}
                      {order.outlet}
                    </span>
                    <span className="text-[11.5px] text-[#6d8077]">
                      {order.id} · {order.time}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <h3 className="text-[16px] font-bold text-[#132a21]">{order.tableOrRoom}</h3>
                    <span className="rounded-md bg-[#f4f7f4] px-2 py-0.5 text-[11px] font-semibold text-[#455e52]">
                      {order.category}
                    </span>
                  </div>

                  <p className="mt-2 text-[13px] text-[#465e53] leading-relaxed">
                    {order.itemsSummary}
                  </p>
                  <p className="mt-1.5 text-[11.5px] text-[#758a7f]">Server: {order.serverName}</p>
                </div>

                <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#edf1ed]">
                  <span className="text-[16px] font-bold text-[#132a21]">
                    ETB {order.amountETB.toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAdvanceOrderStatus(order.id)}
                    title="Click to advance order status"
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold transition cursor-pointer ${
                      order.status === 'Served'
                        ? 'bg-[#d8f3e5] text-[#096141]'
                        : order.status === 'Preparing'
                        ? 'bg-[#fde5d2] text-[#a34d14]'
                        : 'bg-[#053225] text-white'
                    }`}
                  >
                    {order.status === 'Billed' && <Check className="h-3 w-3" />}
                    <span>{order.status}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: MENU & ALCOHOL CELLAR */}
      {activeTab === 'catalog' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {[
              'All',
              'Food Only',
              'Alcohol Only',
              'Ethiopian & Grill',
              'Wine & Champagne',
              'Spirits & Whiskey',
              'Cocktails & Tej',
            ].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setMenuFilter(f)}
                className={`rounded-xl px-3.5 py-1.5 text-[12.5px] font-semibold transition cursor-pointer ${
                  menuFilter === f
                    ? 'bg-[#053225] text-white'
                    : 'bg-white border border-[#e2e8e2] text-[#455e52] hover:bg-[#f2f6f3]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredMenu.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#e4eae4] bg-white overflow-hidden shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-36 w-full">
                    <img
                      src={item.image}
                      alt={item.name}
                      className={`h-full w-full object-cover ${!item.available ? 'grayscale opacity-60' : ''}`}
                    />
                    <div className="absolute top-2.5 left-2.5 flex gap-1.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
                          item.isAlcoholic
                            ? 'bg-[#1e1b4b]/90 text-[#e5c782]'
                            : 'bg-[#053225]/90 text-white'
                        }`}
                      >
                        {item.isAlcoholic ? `Alcohol · ${item.abv}` : 'Kitchen'}
                      </span>
                    </div>
                  </div>

                  <div className="p-4">
                    <p className="text-[11px] font-semibold text-[#6d8077]">{item.outlet}</p>
                    <h3 className="mt-0.5 font-bold text-[14.5px] text-[#132a21] leading-snug">
                      {item.name}
                    </h3>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[16px] font-bold text-[#0b6b4b]">
                        ETB {item.priceETB.toLocaleString()}
                      </span>
                      <span className="text-[12px] font-medium text-[#5e7369]">
                        {item.stockCount} {item.unitLabel}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-4 pb-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleMenuAvailability(item.id)}
                    className={`flex-1 rounded-xl py-1.5 text-[12px] font-semibold transition cursor-pointer ${
                      item.available
                        ? 'bg-[#d8f3e5] text-[#096141] hover:bg-[#c3ebd6]'
                        : 'bg-[#fee2e2] text-[#991b1b] hover:bg-[#fecaca]'
                    }`}
                  >
                    {item.available ? 'Available' : 'Sold Out (86)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onRestockMenuItem(item.id, 5)}
                    className="rounded-xl border border-[#dce4dc] px-3 py-1.5 text-[12px] font-semibold text-[#132a21] hover:bg-[#f4f7f4] transition cursor-pointer"
                    title="Restock +5 units"
                  >
                    +5
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* NEW POS ORDER MODAL */}
      {newOrderOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-[#e2e8e2] bg-white shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between bg-[#053225] px-6 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-[#e5c782]" />
                <h2 className="text-[17px] font-bold">New Food &amp; Bar POS Order</h2>
              </div>
              <button
                type="button"
                onClick={() => setNewOrderOpen(false)}
                className="rounded-lg p-1 text-[#b4c8bc] hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePosOrder} className="p-6 space-y-4">
              <div>
                <label className="block text-[12px] font-semibold text-[#3c5449] mb-1.5">
                  Hotel Outlet
                </label>
                <select
                  value={outlet}
                  onChange={(e) => setOutlet(e.target.value as DiningOrder['outlet'])}
                  className="w-full rounded-xl border border-[#dce4dc] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#0b6b4b] focus:outline-none"
                >
                  <option value="Zuri Rooftop Bar">Zuri Rooftop Bar</option>
                  <option value="Saffron Fine Dining">Saffron Fine Dining</option>
                  <option value="Lobby Whiskey Lounge">Lobby Whiskey Lounge</option>
                  <option value="Poolside Bar">Poolside Bar</option>
                  <option value="In-Room Dining">In-Room Dining</option>
                </select>
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#3c5449] mb-1.5">
                  Table or Room Number
                </label>
                <input
                  type="text"
                  value={tableOrRoom}
                  onChange={(e) => setTableOrRoom(e.target.value)}
                  placeholder="e.g. Table 09 or Suite 502"
                  className="w-full rounded-xl border border-[#dce4dc] px-3.5 py-2.5 text-[13.5px] focus:border-[#0b6b4b] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-[12px] font-semibold text-[#3c5449] mb-1.5">
                    Food / Alcohol Item
                  </label>
                  <select
                    value={selectedItemId}
                    onChange={(e) => setSelectedItemId(e.target.value)}
                    className="w-full rounded-xl border border-[#dce4dc] bg-white px-3 py-2.5 text-[13px] focus:border-[#0b6b4b] focus:outline-none"
                  >
                    {menuItems.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} (ETB {m.priceETB.toLocaleString()})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[#3c5449] mb-1.5">
                    Qty
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                    className="w-full rounded-xl border border-[#dce4dc] px-3 py-2.5 text-[13.5px] focus:border-[#0b6b4b] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setNewOrderOpen(false)}
                  className="rounded-xl border border-[#dce4dc] px-4 py-2 text-[13px] font-semibold text-[#3c5449]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#0b6b4b] px-5 py-2 text-[13px] font-semibold text-white hover:bg-[#08543a] cursor-pointer"
                >
                  Send to Kitchen / Bar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
