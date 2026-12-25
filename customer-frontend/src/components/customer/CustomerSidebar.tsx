import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BedDouble,
  Bell,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ConciergeBell,
  CreditCard,
  FileText,
  Heart,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Settings,
  ShoppingBag,
  Sparkles,
  Star,
  User,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { useCustomer } from '../../context/CustomerContext';

interface CustomerSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavItemDef {
  to: string;
  labelEn: string;
  labelAm: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

export const CustomerSidebar: React.FC<CustomerSidebarProps> = ({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) => {
  const { profile, language, notifications, orders, logoutCustomer } = useCustomer();
  const navigate = useNavigate();

  const unreadNotifs = notifications.filter((n) => !n.read).length;
  const activeOrdersCount = orders.filter(
    (o) => o.status !== 'Delivered' && o.status !== 'Cancelled'
  ).length;

  const groups: Array<{ titleEn: string; titleAm: string; items: NavItemDef[] }> = [
    {
      titleEn: 'Main Menu',
      titleAm: 'ዋና ማውጫ',
      items: [
        { to: '/customer/dashboard', labelEn: 'Dashboard', labelAm: 'ዳሽቦርድ', icon: LayoutDashboard },
        { to: '/customer/reservations', labelEn: 'My Reservations', labelAm: 'የእኔ ቦታ ማስያዣዎች', icon: CalendarDays },
        { to: '/customer/book-room', labelEn: 'Book a Room', labelAm: 'ክፍል ይያዙ', icon: BedDouble },
        { to: '/customer/restaurant', labelEn: 'Food & Drinks', labelAm: 'ምግብ እና መጠጥ', icon: UtensilsCrossed },
        { to: '/customer/orders', labelEn: 'My Orders', labelAm: 'የእኔ ትዕዛዞች', icon: ShoppingBag, badge: activeOrdersCount || undefined },
        { to: '/customer/room-service', labelEn: 'Room Service', labelAm: 'የክፍል አገልግሎት', icon: ConciergeBell },
        { to: '/customer/services', labelEn: 'Hotel Services', labelAm: 'የሆቴል አገልግሎቶች', icon: Sparkles },
        { to: '/customer/favorites', labelEn: 'Favorites', labelAm: 'ተወዳጆች', icon: Heart },
      ],
    },
    {
      titleEn: 'Financial',
      titleAm: 'ፋይናንስ',
      items: [
        { to: '/customer/payments', labelEn: 'Payments', labelAm: 'ክፍያዎች', icon: CreditCard },
        { to: '/customer/invoices', labelEn: 'Invoices', labelAm: 'ደረሰኞች', icon: FileText },
        { to: '/customer/rewards', labelEn: 'Loyalty & Rewards', labelAm: 'ሽልማቶች', icon: Award },
      ],
    },
    {
      titleEn: 'Personal',
      titleAm: 'የግል',
      items: [
        { to: '/customer/notifications', labelEn: 'Notifications', labelAm: 'ማሳወቂያዎች', icon: Bell, badge: unreadNotifs || undefined },
        { to: '/customer/reviews', labelEn: 'My Reviews', labelAm: 'ግምገማዎቼ', icon: Star },
        { to: '/customer/support', labelEn: 'Help & Support', labelAm: 'እገዛ እና ድጋፍ', icon: HelpCircle },
        { to: '/customer/profile', labelEn: 'My Profile', labelAm: 'መገለጫዬ', icon: User },
        { to: '/customer/settings', labelEn: 'Settings', labelAm: 'ቅንብሮች', icon: Settings },
      ],
    },
  ];

  const handleLogout = () => {
    logoutCustomer();
    navigate('/login');
  };

  const renderSidebarBody = (isMobile = false) => {
    const isMini = collapsed && !isMobile;
    return (
      <aside
        className={`flex h-full flex-col bg-[#062D26] text-[#E8DDCB] transition-all duration-300 select-none ${
          isMini ? 'w-[82px]' : 'w-[264px]'
        }`}
      >
        {/* Brand Header */}
        <div className="relative flex items-center justify-between px-4 pt-5 pb-4 border-b border-white/10">
          <div className={`flex items-center gap-3 ${isMini ? 'mx-auto' : ''}`}>
            <svg
              viewBox="0 0 48 32"
              className="h-7 w-9 shrink-0 text-[#D4AF76]"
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
            {!isMini && (
              <div className="leading-none">
                <span className="font-display text-xl font-bold tracking-[0.16em] text-[#D4AF76] block">
                  LUXORA
                </span>
                <span className="text-[9px] tracking-[0.25em] text-[#E8DDCB]/70 uppercase">
                  Guest Portal
                </span>
              </div>
            )}
          </div>

          {!isMobile ? (
            <button
              type="button"
              onClick={onToggleCollapse}
              className="hidden lg:flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 text-[#D4AF76] hover:bg-white/10 transition cursor-pointer"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          ) : (
            <button
              type="button"
              onClick={onCloseMobile}
              className="rounded-lg p-1.5 text-white/70 hover:bg-white/10"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Navigation Groups */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5" aria-label="Customer Navigation">
          {groups.map((group) => (
            <div key={group.titleEn}>
              {!isMini && (
                <p className="px-3 mb-2 text-[10px] font-bold tracking-[0.16em] text-[#D4AF76]/70 uppercase">
                  {language === 'am' ? group.titleAm : group.titleEn}
                </p>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const label = language === 'am' ? item.labelAm : item.labelEn;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      title={isMini ? label : undefined}
                      onClick={() => isMobile && onCloseMobile()}
                      className={({ isActive }) =>
                        `group relative flex items-center ${
                          isMini ? 'justify-center px-2' : 'justify-between px-3'
                        } rounded-xl py-2.5 text-[13.5px] transition-all duration-150 ${
                          isActive
                            ? 'bg-[#176B50] text-white font-semibold shadow-sm ring-1 ring-[#D4AF76]/45'
                            : 'text-[#E8DDCB]/80 hover:bg-white/[0.08] hover:text-white font-medium'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[#D4AF76]" />
                          )}
                          <span className="flex items-center gap-3 min-w-0">
                            <Icon
                              className={`h-[18px] w-[18px] shrink-0 ${
                                isActive ? 'text-[#D4AF76]' : 'text-[#D4AF76]/70 group-hover:text-[#D4AF76]'
                              }`}
                            />
                            {!isMini && <span className="truncate">{label}</span>}
                          </span>
                          {!isMini && item.badge !== undefined && (
                            <span className="rounded-full bg-[#E87532] px-2 py-0.5 text-[10px] font-bold text-white">
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Section */}
        <div className="border-t border-white/10 p-3 space-y-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            title={isMini ? 'Back to Website' : undefined}
            className={`flex w-full items-center ${
              isMini ? 'justify-center' : 'gap-2.5 px-3'
            } rounded-xl py-2 text-xs font-semibold text-[#D4AF76] hover:bg-white/10 transition cursor-pointer`}
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            {!isMini && <span>{language === 'am' ? 'ወደ ድረ-ገጽ ተመለስ' : 'Back to Website'}</span>}
          </button>

          <div
            className={`flex items-center ${
              isMini ? 'justify-center' : 'justify-between gap-2 px-2'
            } rounded-2xl bg-white/[0.06] p-2`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={profile.avatar}
                alt={profile.fullName}
                className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-[#D4AF76]/50"
              />
              {!isMini && (
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-white">{profile.fullName}</p>
                  <p className="truncate text-[10.5px] font-semibold text-[#D4AF76]">
                    {profile.membershipTier} Member
                  </p>
                </div>
              )}
            </div>
            {!isMini && (
              <button
                type="button"
                onClick={handleLogout}
                title="Logout"
                className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-[#E87532] transition cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </aside>
    );
  };

  return (
    <>
      <div className="hidden lg:block lg:shrink-0">{renderSidebarBody(false)}</div>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{renderSidebarBody(true)}</div>
        </div>
      )}
    </>
  );
};
