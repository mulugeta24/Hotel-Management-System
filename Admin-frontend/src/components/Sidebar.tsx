import React from 'react';
import {
  BarChart3,
  BedDouble,
  CalendarDays,
  CalendarRange,
  CreditCard,
  Globe,
  Home,
  Package,
  Settings,
  Sparkles,
  UserCheck,
  Users,
  UtensilsCrossed,
  Wine,
  Wrench,
  X,
} from 'lucide-react';
import type { NavSectionId } from '../types/admin';

interface SidebarProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavGroup {
  label: string;
  items: Array<{
    id: NavSectionId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
  }>;
}

const navGroups: NavGroup[] = [
  {
    label: 'OPERATIONS',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: Home },
      { id: 'reservations', label: 'Reservations', icon: CalendarDays, badge: '6' },
      { id: 'calendar', label: 'Room calendar', icon: CalendarRange },
      { id: 'guests', label: 'Guests', icon: Users },
      { id: 'housekeeping', label: 'Housekeeping', icon: BedDouble },
      { id: 'maintenance', label: 'Maintenance', icon: Wrench },
    ],
  },
  {
    label: 'SERVICES',
    items: [
      { id: 'dining', label: 'Dining, Bar & POS', icon: UtensilsCrossed, badge: '5' },
      { id: 'menu', label: 'Menu & Alcohol', icon: Wine },
      { id: 'spa', label: 'Spa & events', icon: Sparkles },
      { id: 'inventory', label: 'Inventory', icon: Package },
    ],
  },
  {
    label: 'MANAGEMENT',
    items: [
      { id: 'payments', label: 'Payments', icon: CreditCard },
      { id: 'reports', label: 'Reports', icon: BarChart3 },
      { id: 'staff', label: 'Staff & roles', icon: UserCheck },
      { id: 'offers', label: 'Website & offers', icon: Globe },
      { id: 'settings', label: 'Settings', icon: Settings },
    ],
  },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  mobileOpen,
  onCloseMobile,
}) => {
  const sidebarContent = (
    <aside className="flex h-full w-[248px] flex-col bg-[#053225] text-[#d6e4dc] select-none">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-5 pt-6 pb-5">
        <div className="flex flex-col items-center w-full text-center">
          {/* Gold Lotus Emblem */}
          <svg
            viewBox="0 0 48 32"
            className="h-7 w-10 text-[#d8b467] mb-1.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M24 4C21 11 21 19 24 25C27 19 27 11 24 4Z" />
            <path d="M24 25C17 22 12 15 11 8C16 10 20 15 24 25Z" />
            <path d="M24 25C31 22 36 15 37 8C32 10 28 15 24 25Z" />
            <path d="M24 25C15 25 8 21 5 15C10 15 17 18 24 25Z" />
            <path d="M24 25C33 25 40 21 43 15C38 15 31 18 24 25Z" />
          </svg>
          <span className="font-brand text-[25px] font-semibold tracking-[0.16em] text-[#e5c782] leading-none">
            LUXORA
          </span>
          <span className="mt-1 text-[9.5px] font-medium tracking-[0.26em] text-[#b4c8bc] uppercase">
            HOTEL &amp; RESORT
          </span>
        </div>

        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden absolute right-4 top-4 rounded-lg p-1.5 text-[#b4c8bc] hover:bg-white/10 hover:text-white"
          aria-label="Close navigation"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto px-3.5 space-y-5 pb-4" aria-label="Admin navigation">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="px-3 mb-2 text-[10.5px] font-semibold tracking-[0.12em] text-[#83a393] uppercase">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectSection(item.id);
                      onCloseMobile();
                    }}
                    className={`group flex w-full items-center justify-between rounded-xl px-3 py-2 text-[13.5px] transition-all duration-150 ${
                      isActive
                        ? 'bg-[#dcf3e6] text-[#053225] font-semibold shadow-sm'
                        : 'text-[#d2e0d8] hover:bg-white/[0.08] hover:text-white font-medium'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className={`h-[17px] w-[17px] transition-colors ${
                          isActive ? 'text-[#053225]' : 'text-[#9ab8a8] group-hover:text-white'
                        }`}
                      />
                      <span>{item.label}</span>
                    </span>
                    {item.badge && (
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          isActive
                            ? 'bg-[#053225]/15 text-[#053225]'
                            : 'bg-white/10 text-[#d8b467]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Administrator Profile */}
      <div className="border-t border-white/10 px-4 py-3.5">
        <button
          type="button"
          onClick={() => {
            onSelectSection('staff');
            onCloseMobile();
          }}
          className="flex w-full items-center gap-3 rounded-xl p-1.5 text-left transition hover:bg-white/[0.07]"
        >
          <div className="relative shrink-0">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=160&q=80"
              alt="Mulugeta Ababi"
              className="h-10 w-10 rounded-full object-cover ring-2 ring-[#d8b467]/40"
            />
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#053225]" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[13.5px] font-semibold text-white">Mulugeta Ababi</p>
            <p className="truncate text-[11.5px] text-[#9ab8a8]">Administrator</p>
          </div>
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <div className="hidden lg:block lg:shrink-0">{sidebarContent}</div>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
};
