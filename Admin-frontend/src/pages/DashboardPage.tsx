import React, { useState } from 'react';
import {
  ArrowRight,
  BedDouble,
  Calendar,
  Check,
  ChevronDown,
  Coins,
  LogIn,
  LogOut,
  Plus,
  UtensilsCrossed,
  Wine,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { revenueChartDataByRange } from '../data/mockData';
import type {
  DiningOrder,
  NavSectionId,
  PriorityTask,
  PropertyOption,
  ReservationItem,
} from '../types/admin';

interface DashboardPageProps {
  property: PropertyOption;
  reservations: ReservationItem[];
  tasks: PriorityTask[];
  diningOrders: DiningOrder[];
  onToggleTask: (id: string) => void;
  onAddTask: (title: string) => void;
  onOpenNewBooking: () => void;
  onNavigate: (section: NavSectionId) => void;
  onCheckInGuest: (reservationId: string) => void;
  onAdvanceOrderStatus: (orderId: string) => void;
}

interface SparklineProps {
  points: number[];
  stroke: string;
  dotColor: string;
}

const Sparkline: React.FC<SparklineProps> = ({ points, stroke, dotColor }) => {
  const width = 180;
  const height = 34;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;

  const coords = points.map((p, idx) => {
    const x = (idx / (points.length - 1)) * (width - 8) + 4;
    const y = height - 6 - ((p - min) / range) * (height - 12);
    return { x, y };
  });

  // Smooth cubic bezier path
  const d = coords.reduce((acc, pt, i, arr) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = arr[i - 1];
    const cx = (prev.x + pt.x) / 2;
    return `${acc} C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
  }, '');

  const last = coords[coords.length - 1];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-8 overflow-visible">
      <path d={d} fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx={last.x} cy={last.y} r="4" fill={dotColor} />
    </svg>
  );
};

export const DashboardPage: React.FC<DashboardPageProps> = ({
  property,
  reservations,
  tasks,
  diningOrders,
  onToggleTask,
  onAddTask,
  onOpenNewBooking,
  onNavigate,
  onCheckInGuest,
  onAdvanceOrderStatus,
}) => {
  const [chartRange, setChartRange] = useState<'7d' | '30d' | '90d'>('7d');
  const [selectedDateLabel, setSelectedDateLabel] = useState('25 Dec 2026');
  const [newTaskText, setNewTaskText] = useState('');

  const chartData = revenueChartDataByRange[chartRange];

  // Room status distribution scaled to selected property
  const occupiedCount = Math.round((property.occupancyPct / 100) * property.totalRooms);
  const availableCount = Math.max(4, Math.round(property.totalRooms * 0.12));
  const cleaningCount = Math.max(2, Math.round(property.totalRooms * 0.07));
  const repairsCount = Math.max(
    1,
    property.totalRooms - occupiedCount - availableCount - cleaningCount
  );

  const roomStatusData = [
    { name: 'Occupied', value: occupiedCount, color: '#062D26' },
    { name: 'Available', value: availableCount, color: '#176B50' },
    { name: 'Cleaning', value: cleaningCount, color: '#D4AF76' },
    { name: 'Repairs', value: repairsCount, color: '#B85C38' },
  ];

  const todaysArrivals = reservations.slice(0, 4);

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    onAddTask(newTaskText.trim());
    setNewTaskText('');
  };

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[10.5px] font-bold tracking-[0.22em] text-[#B88646] uppercase">
            Habesha Grand · Executive Suite
          </p>
          <h1 className="font-brand text-[32px] font-bold tracking-tight text-[#062D26] leading-tight">
            Hotel overview
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#476054]" />
            <select
              value={selectedDateLabel}
              onChange={(e) => setSelectedDateLabel(e.target.value)}
              aria-label="Select overview date"
              className="appearance-none rounded-xl border border-[#E8DDCB] bg-white py-2 pr-9 pl-10 text-[13.5px] font-medium text-[#062D26] shadow-2xs focus:border-[#176B50] focus:outline-none cursor-pointer"
            >
              <option value="25 Dec 2026">25 Dec 2026</option>
              <option value="26 Dec 2026">26 Dec 2026</option>
              <option value="27 Dec 2026">27 Dec 2026</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5e7369]" />
          </div>

          <button
            type="button"
            onClick={onOpenNewBooking}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#062D26] to-[#176B50] px-4 py-2 text-[13.5px] font-semibold text-white shadow-sm transition hover:brightness-110 active:scale-[0.99] cursor-pointer"
          >
            <Plus className="h-4 w-4 text-[#D4AF76]" />
            <span>New booking</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* 1. Total Revenue (Featured Midnight Emerald & Gold Card) */}
        <div className="rounded-2xl bg-gradient-to-br from-[#176B50] via-[#0a4638] to-[#062D26] p-5 text-white shadow-md border border-[#D4AF76]/25">
          <div className="flex items-center gap-2 text-[13px] font-medium text-[#E8DDCB]">
            <Coins className="h-4 w-4 text-[#D4AF76]" />
            <span>Total revenue</span>
          </div>
          <p className="mt-2 font-brand text-[32px] font-bold tracking-tight leading-tight text-white">
            ETB {property.revenueETB.toLocaleString()}
          </p>
          <div className="mt-3">
            <Sparkline
              points={[16, 22, 19, 27, 25, 31, 38]}
              stroke="#D4AF76"
              dotColor="#F5DEB3"
            />
          </div>
        </div>

        {/* 2. Occupancy */}
        <div className="rounded-2xl border border-[#E8DDCB] bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2 text-[13px] font-medium text-[#062D26]/75">
            <BedDouble className="h-4 w-4 text-[#176B50]" />
            <span>Occupancy</span>
          </div>
          <p className="mt-2 font-brand text-[32px] font-bold tracking-tight text-[#062D26] leading-tight">
            {property.occupancyPct}%
          </p>
          <div className="mt-3">
            <Sparkline
              points={[58, 63, 61, 69, 68, 75, property.occupancyPct]}
              stroke="#176B50"
              dotColor="#062D26"
            />
          </div>
        </div>

        {/* 3. Check-ins */}
        <div className="rounded-2xl border border-[#D4AF76]/45 bg-gradient-to-br from-[#FFFFFF] to-[#FAF7F0] p-5 shadow-2xs">
          <div className="flex items-center gap-2 text-[13px] font-medium text-[#062D26]/75">
            <LogIn className="h-4 w-4 text-[#B88646]" />
            <span>Check-ins</span>
          </div>
          <p className="mt-2 font-brand text-[32px] font-bold tracking-tight text-[#062D26] leading-tight">
            {property.checkIns}
          </p>
          <div className="mt-3">
            <Sparkline
              points={[12, 15, 14, 19, 18, 22, property.checkIns]}
              stroke="#D4AF76"
              dotColor="#B88646"
            />
          </div>
        </div>

        {/* 4. Check-outs */}
        <div className="rounded-2xl border border-[#E8DDCB] bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2 text-[13px] font-medium text-[#062D26]/75">
            <LogOut className="h-4 w-4 text-[#B85C38]" />
            <span>Check-outs</span>
          </div>
          <p className="mt-2 font-brand text-[32px] font-bold tracking-tight text-[#062D26] leading-tight">
            {property.checkOuts}
          </p>
          <div className="mt-3">
            <Sparkline
              points={[9, 12, 11, 14, 16, 15, property.checkOuts]}
              stroke="#B85C38"
              dotColor="#8F4326"
            />
          </div>
        </div>
      </div>

      {/* Main Analytics Row */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Revenue Trends Area Chart */}
        <div className="rounded-2xl border border-[#E8DDCB] bg-white p-5 shadow-2xs xl:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="font-brand text-[22px] font-bold text-[#062D26]">Revenue trends</h2>
            <div className="relative">
              <select
                value={chartRange}
                onChange={(e) => setChartRange(e.target.value as '7d' | '30d' | '90d')}
                aria-label="Chart timeframe"
                className="appearance-none rounded-xl border border-[#E8DDCB] bg-[#FAF7F0]/60 py-1.5 pr-8 pl-3.5 text-[13px] font-medium text-[#062D26] focus:border-[#176B50] focus:outline-none cursor-pointer"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5e7369]" />
            </div>
          </div>

          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 12, left: 6, bottom: 0 }}>
                <defs>
                  <linearGradient id="habeshaRevenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#176B50" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#D4AF76" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E8DDCB" />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#5f7369', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  width={76}
                  tick={{ fill: '#5f7369', fontSize: 11.5 }}
                  tickFormatter={(val: number) =>
                    val >= 1000000
                      ? `ETB ${(val / 1000000).toFixed(1)}M`
                      : `ETB ${(val / 1000).toFixed(0)}k`
                  }
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const item = payload[0].payload as {
                      dateLabel: string;
                      current: number;
                      delta: string;
                    };
                    return (
                      <div className="rounded-xl bg-[#053225] px-3.5 py-2.5 text-white shadow-lg">
                        <p className="text-[11px] text-[#b4c8bc]">{item.dateLabel}</p>
                        <p className="text-[15px] font-bold mt-0.5">
                          ETB {item.current.toLocaleString()}
                        </p>
                        <p className="mt-1 flex items-center gap-1.5 text-[11.5px] text-[#74e2aa]">
                          <span className="h-2 w-2 rounded-full bg-[#34d399]" />
                          {item.delta}
                        </p>
                      </div>
                    );
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="previous"
                  stroke="#D4AF76"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  fill="none"
                />
                <Area
                  type="monotone"
                  dataKey="current"
                  stroke="#176B50"
                  strokeWidth={2.75}
                  fill="url(#habeshaRevenueFill)"
                  activeDot={{ r: 5, fill: '#176B50', stroke: '#D4AF76', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Room Status Donut Chart */}
        <div className="rounded-2xl border border-[#e4eae4] bg-white p-5 shadow-2xs xl:col-span-4 flex flex-col justify-between">
          <h2 className="text-[18px] font-bold text-[#132a21]">Room status</h2>

          <div className="mt-3 flex flex-col items-center gap-4 sm:flex-row xl:flex-row">
            <div className="relative h-[180px] w-[180px] shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={roomStatusData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={54}
                    outerRadius={80}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {roomStatusData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[26px] font-bold text-[#12261e] leading-none">
                  {property.totalRooms}
                </span>
                <span className="mt-1 text-[12.5px] text-[#5c7066]">rooms</span>
              </div>
            </div>

            <div className="w-full space-y-3">
              {roomStatusData.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-[13.5px]">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-[#354c42] font-medium">{item.name}</span>
                  </div>
                  <span className="font-bold text-[#12261e]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Operations Row */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Today's Arrivals Table */}
        <div className="rounded-2xl border border-[#e4eae4] bg-white p-5 shadow-2xs xl:col-span-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[18px] font-bold text-[#132a21]">Today&apos;s arrivals</h2>
            <button
              type="button"
              onClick={() => onNavigate('reservations')}
              className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#0b6b4b] hover:text-[#074d35] cursor-pointer"
            >
              <span>View all</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#edf1ed] text-[12px] font-semibold text-[#687d72]">
                  <th className="pb-3 font-medium">Guest</th>
                  <th className="pb-3 font-medium">Room</th>
                  <th className="pb-3 font-medium">Time</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0f3f0] text-[13.5px]">
                {todaysArrivals.map((res) => {
                  const statusStyles =
                    res.status === 'Confirmed'
                      ? 'bg-[#d8f3e5] text-[#096141]'
                      : res.status === 'Checked In'
                      ? 'bg-[#0b6b4b] text-white'
                      : 'bg-[#fde5d2] text-[#a34d14]';

                  return (
                    <tr key={res.id} className="group hover:bg-[#fafcfa] transition">
                      <td className="py-3 pr-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={res.guestAvatar}
                            alt={res.guestName}
                            className="h-9 w-9 rounded-full object-cover ring-1 ring-[#e2e8e2]"
                          />
                          <div>
                            <p className="font-semibold text-[#132a21]">{res.guestName}</p>
                            {res.vipTier && res.vipTier !== 'Standard' && (
                              <span className="text-[10.5px] font-semibold text-[#a47734]">
                                {res.vipTier} VIP
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 pr-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={res.roomImage}
                            alt={res.roomType}
                            className="h-9 w-16 rounded-lg object-cover shadow-2xs"
                          />
                          <span className="font-medium text-[#2b4237]">
                            {res.roomNumber} {res.roomType}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 pr-3 font-medium text-[#30473d]">{res.arrivalTime}</td>
                      <td className="py-3">
                        <button
                          type="button"
                          onClick={() => onCheckInGuest(res.id)}
                          title="Click to check in guest"
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold transition cursor-pointer ${statusStyles}`}
                        >
                          {res.status === 'Checked In' && <Check className="h-3 w-3" />}
                          <span>{res.status}</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Priority Tasks Card */}
        <div className="rounded-2xl border border-[#e4eae4] bg-white p-5 shadow-2xs xl:col-span-4 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[18px] font-bold text-[#132a21]">Priority tasks</h2>
            <span className="rounded-full bg-[#eef6f1] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#0b6b4b]">
              {tasks.filter((t) => !t.completed).length} open
            </span>
          </div>

          <div className="overflow-hidden rounded-xl mb-4">
            <img
              src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80"
              alt="Luxury Suite Preparation"
              className="h-28 w-full object-cover"
            />
          </div>

          <div className="space-y-2.5 flex-1">
            {tasks.map((task) => (
              <label
                key={task.id}
                className="flex items-center justify-between gap-2.5 rounded-xl px-2 py-1.5 hover:bg-[#f6f9f6] cursor-pointer transition"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggleTask(task.id)}
                    className="h-4 w-4 rounded border-[#b8c7be] text-[#0b6b4b] focus:ring-[#0b6b4b] accent-[#0b6b4b]"
                  />
                  <span
                    className={`truncate text-[13.5px] ${
                      task.completed
                        ? 'line-through text-[#8ba095]'
                        : 'text-[#1c342b] font-medium'
                    }`}
                  >
                    {task.title}
                  </span>
                </div>
                <span className="shrink-0 text-[11px] font-medium text-[#758a7f]">
                  {task.assignee}
                </span>
              </label>
            ))}
          </div>

          <form onSubmit={handleTaskSubmit} className="mt-3 flex gap-2 pt-3 border-t border-[#eef2ee]">
            <input
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              placeholder="Add priority task..."
              className="flex-1 rounded-xl border border-[#dfe6df] bg-[#fafbfa] px-3 py-1.5 text-[12.5px] focus:border-[#0b6b4b] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#053225] px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-[#0b6b4b] transition cursor-pointer"
            >
              Add
            </button>
          </form>
        </div>
      </div>

      {/* Dining, Bar & Alcohol Operations Strip */}
      <div className="rounded-2xl border border-[#e4eae4] bg-white p-5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#053225] text-[#e5c782]">
              <Wine className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-[18px] font-bold text-[#132a21]">
                Dining, Bar &amp; Alcohol Service
              </h2>
              <p className="text-[12.5px] text-[#5e7369]">
                Food &amp; Fine Dining: <strong className="text-[#132a21]">ETB 84,200</strong> · Bar,
                Wine &amp; Spirits: <strong className="text-[#0b6b4b]">ETB 58,300</strong> today
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="rounded-xl border border-[#dce4dc] px-3.5 py-1.5 text-[13px] font-semibold text-[#132a21] hover:bg-[#f4f7f4] transition cursor-pointer"
            >
              Menu &amp; Alcohol Cellar
            </button>
            <button
              type="button"
              onClick={() => onNavigate('dining')}
              className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#0b6b4b] hover:text-[#074d35] cursor-pointer"
            >
              <span>All POS orders</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {diningOrders.slice(0, 3).map((order) => (
            <div
              key={order.id}
              className="rounded-xl border border-[#edf1ed] bg-[#fafcfa] p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between text-[12px]">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#0b6b4b]">
                    {order.category === 'Alcohol & Bar' ? (
                      <Wine className="h-3.5 w-3.5 text-[#7c3aed]" />
                    ) : (
                      <UtensilsCrossed className="h-3.5 w-3.5" />
                    )}
                    {order.outlet}
                  </span>
                  <span className="text-[#6d8077]">{order.tableOrRoom}</span>
                </div>
                <p className="mt-1.5 text-[13px] font-medium text-[#1c342b] line-clamp-2">
                  {order.itemsSummary}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#e8ede8]">
                <span className="font-bold text-[14px] text-[#132a21]">
                  ETB {order.amountETB.toLocaleString()}
                </span>
                <button
                  type="button"
                  onClick={() => onAdvanceOrderStatus(order.id)}
                  className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold cursor-pointer transition ${
                    order.status === 'Served'
                      ? 'bg-[#d8f3e5] text-[#096141]'
                      : order.status === 'Preparing'
                      ? 'bg-[#fde5d2] text-[#a34d14]'
                      : 'bg-[#053225] text-white'
                  }`}
                >
                  {order.status}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
