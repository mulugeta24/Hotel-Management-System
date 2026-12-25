import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Outlet } from 'react-router-dom';
import { CustomerNavbar } from '../components/customer/CustomerNavbar';
import { CustomerSidebar } from '../components/customer/CustomerSidebar';
import { MobileNavigation } from '../components/customer/MobileNavigation';
import { ShoppingCart } from '../components/customer/ShoppingCart';
import { useCustomer } from '../context/CustomerContext';

export const CustomerLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toast } = useCustomer();
  const isDark = theme === 'dark';

  return (
    <div
      className={`flex min-h-screen transition-colors ${
        isDark ? 'bg-[#081512] text-white' : 'bg-[#FAF7F0] text-[#101614]'
      }`}
    >
      <CustomerSidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex flex-1 flex-col min-w-0 pb-16 lg:pb-0">
        <CustomerNavbar onOpenMobileMenu={() => setMobileOpen(true)} />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>

      <MobileNavigation />
      <ShoppingCart />

      {toast && (
        <div className="fixed bottom-20 lg:bottom-6 right-5 z-50 flex items-center gap-2 rounded-2xl bg-[#062D26] px-4 py-3 text-xs font-semibold text-white shadow-2xl border border-[#D4AF76]/40">
          <CheckCircle2 className="h-4 w-4 text-[#20C997]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
};
