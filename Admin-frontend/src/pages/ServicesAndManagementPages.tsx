import React, { useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Check,
  CreditCard,
  Globe,
  Package,
  Sparkles,
  UserCheck,
  UtensilsCrossed,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  diningOrdersData,
  inventoryData,
  offersData,
  paymentsData,
  spaEventsData,
  staffData,
} from '../data/mockData';
import type { OfferCampaign } from '../types/admin';

/* ─────────────────────────── DINING & POS ─────────────────────────── */

export const DiningPage: React.FC = () => (
  <div className="space-y-5">
    <div>
      <h1 className="text-[24px] font-bold text-[#12261e]">Dining &amp; POS</h1>
      <p className="text-[13.5px] text-[#5e7369]">
        Live restaurant tickets across Zuri Rooftop, Saffron Lounge, and In-Room Dining.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {diningOrdersData.map((order) => (
        <div key={order.id} className="rounded-2xl border border-[#e4eae4] bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#0b6b4b]">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              {order.outlet}
            </span>
            <span className="text-[12px] text-[#6d8077]">{order.time}</span>
          </div>
          <h3 className="mt-2 font-bold text-[16px] text-[#132a21]">{order.tableOrRoom}</h3>
          <p className="mt-1 text-[13px] text-[#52695e]">{order.itemsSummary}</p>
          <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#edf1ed]">
            <span className="font-bold text-[#132a21]">ETB {order.amountETB.toLocaleString()}</span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${
                order.status === 'Served'
                  ? 'bg-[#d8f3e5] text-[#096141]'
                  : order.status === 'Preparing'
                  ? 'bg-[#fde5d2] text-[#a34d14]'
                  : 'bg-[#e0f2fe] text-[#075985]'
              }`}
            >
              {order.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

/* ─────────────────────────── SPA & EVENTS ─────────────────────────── */

export const SpaEventsPage: React.FC = () => (
  <div className="space-y-5">
    <div>
      <h1 className="text-[24px] font-bold text-[#12261e]">Spa &amp; Events</h1>
      <p className="text-[13.5px] text-[#5e7369]">
        Wellness appointments, diplomatic conferences, and private banquets.
      </p>
    </div>

    <div className="space-y-3">
      {spaEventsData.map((evt) => (
        <div
          key={evt.id}
          className="flex flex-col gap-3 rounded-2xl border border-[#e4eae4] bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf8f1] text-[#0b6b4b]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#a47734]">
                {evt.category}
              </span>
              <h3 className="text-[16px] font-bold text-[#132a21]">{evt.title}</h3>
              <p className="text-[13px] text-[#5e7369]">
                {evt.clientName} · {evt.timeSlot} · {evt.guests} guests
              </p>
            </div>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-[16px] font-bold text-[#0b6b4b]">
              ETB {evt.revenueETB.toLocaleString()}
            </p>
            <span className="mt-1 inline-block rounded-full bg-[#eaf6ef] px-3 py-0.5 text-[11.5px] font-semibold text-[#0b6b4b]">
              {evt.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

/* ─────────────────────────── INVENTORY ─────────────────────────── */

export const InventoryPage: React.FC = () => (
  <div className="space-y-5">
    <div>
      <h1 className="text-[24px] font-bold text-[#12261e]">Inventory &amp; Procurement</h1>
      <p className="text-[13.5px] text-[#5e7369]">
        Monitor linens, luxury room amenities, and F&amp;B cellar stock levels.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {inventoryData.map((item) => {
        const lowStock = item.stock < item.minThreshold;
        return (
          <div
            key={item.id}
            className="rounded-2xl border border-[#e4eae4] bg-white p-5 flex items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                  lowStock ? 'bg-[#fee2e2] text-[#b91c1c]' : 'bg-[#eaf8f1] text-[#0b6b4b]'
                }`}
              >
                {lowStock ? <AlertTriangle className="h-5 w-5" /> : <Package className="h-5 w-5" />}
              </div>
              <div>
                <p className="font-bold text-[#132a21]">{item.name}</p>
                <p className="text-[12px] text-[#6d8077]">
                  {item.category} · Restocked {item.lastRestocked}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-[18px] font-bold ${lowStock ? 'text-[#b91c1c]' : 'text-[#132a21]'}`}>
                {item.stock} {item.unit}
              </p>
              <p className="text-[11px] text-[#6d8077]">Min: {item.minThreshold}</p>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

/* ─────────────────────────── PAYMENTS ─────────────────────────── */

export const PaymentsPage: React.FC = () => (
  <div className="space-y-5">
    <div>
      <h1 className="text-[24px] font-bold text-[#12261e]">Payments &amp; Folios</h1>
      <p className="text-[13.5px] text-[#5e7369]">
        Settled card transactions, Telebirr transfers, and corporate invoices.
      </p>
    </div>

    <div className="rounded-2xl border border-[#e4eae4] bg-white p-5 overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead>
          <tr className="border-b border-[#edf1ed] text-[12px] font-semibold text-[#687d72]">
            <th className="pb-3">Transaction</th>
            <th className="pb-3">Guest</th>
            <th className="pb-3">Method</th>
            <th className="pb-3">Date</th>
            <th className="pb-3">Amount</th>
            <th className="pb-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#f0f3f0] text-[13.5px]">
          {paymentsData.map((p) => (
            <tr key={p.id} className="hover:bg-[#fafcfa]">
              <td className="py-3.5 font-semibold text-[#0b6b4b]">{p.id}</td>
              <td className="py-3.5 font-medium text-[#132a21]">{p.guestName}</td>
              <td className="py-3.5 text-[#455e52] flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-[#748a7f]" />
                {p.method}
              </td>
              <td className="py-3.5 text-[#5e7369]">{p.date}</td>
              <td className="py-3.5 font-bold text-[#132a21]">
                ETB {p.amountETB.toLocaleString()}
              </td>
              <td className="py-3.5">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${
                    p.status === 'Settled'
                      ? 'bg-[#d8f3e5] text-[#096141]'
                      : 'bg-[#fde5d2] text-[#a34d14]'
                  }`}
                >
                  {p.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

/* ─────────────────────────── REPORTS ─────────────────────────── */

const departmentRevenue = [
  { dept: 'Rooms', revenue: 342000 },
  { dept: 'Dining & POS', revenue: 78500 },
  { dept: 'Events', revenue: 44000 },
  { dept: 'Spa', revenue: 21500 },
];

export const ReportsPage: React.FC = () => (
  <div className="space-y-5">
    <div>
      <h1 className="text-[24px] font-bold text-[#12261e]">Financial &amp; Occupancy Reports</h1>
      <p className="text-[13.5px] text-[#5e7369]">
        Departmental revenue breakdown and RevPAR performance metrics.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="rounded-2xl border border-[#e4eae4] bg-white p-5">
        <p className="text-[12.5px] text-[#6d8077]">ADR (Average Daily Rate)</p>
        <p className="mt-1 text-[24px] font-bold text-[#132a21]">ETB 26,400</p>
      </div>
      <div className="rounded-2xl border border-[#e4eae4] bg-white p-5">
        <p className="text-[12.5px] text-[#6d8077]">RevPAR</p>
        <p className="mt-1 text-[24px] font-bold text-[#0b6b4b]">ETB 20,592</p>
      </div>
      <div className="rounded-2xl border border-[#e4eae4] bg-white p-5">
        <p className="text-[12.5px] text-[#6d8077]">Direct Booking Share</p>
        <p className="mt-1 text-[24px] font-bold text-[#132a21]">64.2%</p>
      </div>
    </div>

    <div className="rounded-2xl border border-[#e4eae4] bg-white p-5">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="h-5 w-5 text-[#0b6b4b]" />
        <h2 className="text-[17px] font-bold text-[#132a21]">Revenue by Department (ETB)</h2>
      </div>
      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={departmentRevenue}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf1ed" />
            <XAxis dataKey="dept" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} tickFormatter={(v: number) => `${v / 1000}k`} />
            <Tooltip formatter={(v) => `ETB ${Number(v).toLocaleString()}`} />
            <Bar dataKey="revenue" fill="#0b6b4b" radius={[10, 10, 0, 0]} barSize={48} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

/* ─────────────────────────── STAFF & ROLES ─────────────────────────── */

export const StaffPage: React.FC = () => (
  <div className="space-y-5">
    <div>
      <h1 className="text-[24px] font-bold text-[#12261e]">Staff &amp; Roles</h1>
      <p className="text-[13.5px] text-[#5e7369]">
        Active shift roster and departmental access permissions.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {staffData.map((member) => (
        <div
          key={member.id}
          className="flex items-center justify-between rounded-2xl border border-[#e4eae4] bg-white p-4"
        >
          <div className="flex items-center gap-3.5">
            <img
              src={member.avatar}
              alt={member.name}
              className="h-12 w-12 rounded-full object-cover"
            />
            <div>
              <h3 className="font-bold text-[#132a21]">{member.name}</h3>
              <p className="text-[12.5px] text-[#5e7369]">
                {member.role} · {member.department}
              </p>
              <p className="text-[11.5px] text-[#7b9085]">{member.shift}</p>
            </div>
          </div>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11.5px] font-semibold ${
              member.status === 'On Duty'
                ? 'bg-[#d8f3e5] text-[#096141]'
                : 'bg-[#fef3c7] text-[#92400e]'
            }`}
          >
            <UserCheck className="h-3.5 w-3.5" />
            {member.status}
          </span>
        </div>
      ))}
    </div>
  </div>
);

/* ─────────────────────────── WEBSITE & OFFERS ─────────────────────────── */

export const OffersPage: React.FC = () => {
  const [campaigns, setCampaigns] = useState<OfferCampaign[]>(offersData);

  const toggleCampaign = (id: string) => {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    );
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[24px] font-bold text-[#12261e]">Website &amp; Promotional Offers</h1>
        <p className="text-[13.5px] text-[#5e7369]">
          Control live booking engine promo codes and seasonal packages.
        </p>
      </div>

      <div className="space-y-3">
        {campaigns.map((offer) => (
          <div
            key={offer.id}
            className="flex flex-col gap-3 rounded-2xl border border-[#e4eae4] bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf6ef] text-[#0b6b4b]">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-[#132a21]">{offer.title}</h3>
                <p className="text-[13px] text-[#5e7369]">
                  Code: <strong className="text-[#0b6b4b]">{offer.code}</strong> · {offer.discount} ·{' '}
                  {offer.redemptions} redemptions
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleCampaign(offer.id)}
              className={`rounded-xl px-4 py-2 text-[12.5px] font-semibold transition cursor-pointer ${
                offer.active
                  ? 'bg-[#0b6b4b] text-white'
                  : 'bg-[#f1f5f2] text-[#5b7065]'
              }`}
            >
              {offer.active ? 'Active on Website' : 'Paused'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ─────────────────────────── SETTINGS ─────────────────────────── */

export const SettingsPage: React.FC = () => {
  const [autoCheckInSms, setAutoCheckInSms] = useState(true);
  const [vipAlerts, setVipAlerts] = useState(true);
  const [savedBanner, setSavedBanner] = useState(false);

  return (
    <div className="space-y-5 max-w-3xl">
      <div>
        <h1 className="text-[24px] font-bold text-[#12261e]">System Settings</h1>
        <p className="text-[13.5px] text-[#5e7369]">
          Configure property defaults, currency formatting, and automated guest notifications.
        </p>
      </div>

      <div className="rounded-2xl border border-[#e4eae4] bg-white p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-[#132a21]">Automated Pre-Arrival SMS &amp; Email</p>
            <p className="text-[12.5px] text-[#6d8077]">
              Send digital check-in instructions 24 hours before arrival.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAutoCheckInSms((v) => !v)}
            className={`h-7 w-12 rounded-full p-1 transition cursor-pointer ${
              autoCheckInSms ? 'bg-[#0b6b4b]' : 'bg-[#cbd5e1]'
            }`}
          >
            <span
              className={`block h-5 w-5 rounded-full bg-white transition-transform ${
                autoCheckInSms ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between border-t border-[#edf1ed] pt-4">
          <div>
            <p className="font-semibold text-[#132a21]">VIP Arrival Push Alerts</p>
            <p className="text-[12.5px] text-[#6d8077]">
              Notify Front Office &amp; Concierge when Platinum guests are en route.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setVipAlerts((v) => !v)}
            className={`h-7 w-12 rounded-full p-1 transition cursor-pointer ${
              vipAlerts ? 'bg-[#0b6b4b]' : 'bg-[#cbd5e1]'
            }`}
          >
            <span
              className={`block h-5 w-5 rounded-full bg-white transition-transform ${
                vipAlerts ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="pt-2 flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setSavedBanner(true);
              setTimeout(() => setSavedBanner(false), 2500);
            }}
            className="rounded-xl bg-[#0b6b4b] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#08543a] transition cursor-pointer"
          >
            Save Preferences
          </button>
          {savedBanner && (
            <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0b6b4b]">
              <Check className="h-4 w-4" /> Preferences saved
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
