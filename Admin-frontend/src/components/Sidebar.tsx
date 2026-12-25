import React from 'react';
import {
  BarChart3,
  BedDouble,
  CalendarDays,
  CalendarRange,
  CreditCard,
  Globe,
  Home,
  Leaf,
  LogOut,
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
  onLogout: () => void;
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
  onLogout,
}) => {
  const sidebarContent = (
    <aside className="flex h-full w-[248px] flex-col bg-[#062D26] text-[#E8DDCB] select-none border-r border-[#D4AF76]/15">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-5 pt-6 pb-5">
        <div className="flex flex-col items-center w-full text-center">
          {/* Brand Emblem — matches main website */}
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF76]/50 bg-[#062D26]/80 shadow-sm mb-2">
            <Leaf className="h-5 w-5 text-[#D4AF76]" />
          </div>
          <span className="font-brand text-[18px] font-semibold tracking-[0.14em] text-[#e5c782] leading-none whitespace-nowrap">
            HABESHA GRAND
          </span>
          <span className="mt-1.5 text-[9px] font-medium tracking-[0.28em] text-[#b4c8bc] uppercase">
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
                        ? 'bg-[#FAF7F0] text-[#062D26] font-semibold shadow-sm ring-1 ring-[#D4AF76]/40'
                        : 'text-[#E8DDCB]/85 hover:bg-white/[0.08] hover:text-white font-medium'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className={`h-[17px] w-[17px] transition-colors ${
                          isActive ? 'text-[#176B50]' : 'text-[#D4AF76]/75 group-hover:text-[#D4AF76]'
                        }`}
                      />
                      <span>{item.label}</span>
                    </span>
                    {item.badge && (
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          isActive
                            ? 'bg-[#176B50]/15 text-[#062D26]'
                            : 'bg-white/10 text-[#D4AF76]'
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
      <div className="border-t border-white/10 px-4 py-3.5 space-y-2">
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
              className="h-10 w-10 rounded-full object-cover ring-2 ring-[#D4AF76]/50"
            />
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-[#20C997] ring-2 ring-[#062D26]" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[13.5px] font-semibold text-white">Mulugeta Ababi</p>
            <p className="truncate text-[11.5px] text-[#D4AF76]">Administrator</p>
          </div>
        </button>

        <div className="flex items-center gap-2 pt-0.5">
          <a
            href="/"
            className="flex-1 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1.5 text-center text-[11px] font-semibold text-[#E8DDCB] hover:bg-white/10 transition"
          >
            Main Site
          </a>
          <button
            type="button"
            onClick={onLogout}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-[#D4AF76]/30 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-semibold text-[#D4AF76] hover:bg-[#D4AF76]/15 transition cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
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
