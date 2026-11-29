import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { BottomNav } from './BottomNav';
import { BranchSwitchModal } from '../ui/BranchSwitchModal';
import { CartDrawer } from '../cart/CartDrawer';
import { NotificationCenter } from '../notifications/NotificationCenter';

export const AppShell: React.FC = () => {
  const location = useLocation();

  const isSplash = location.pathname === '/';
  const isBranchSelect = location.pathname === '/branch';
  const isCheckout = location.pathname.startsWith('/checkout') || location.pathname.startsWith('/order-confirmation');

  if (isSplash) {
    return (
      <div className="min-h-screen bg-slate-950">
        <Outlet />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf7f2] text-stone-900 flex flex-col justify-between antialiased selection:bg-amber-100 selection:text-stone-950">
      {/* Top Header - Responsive across Desktop & Mobile */}
      {!isBranchSelect && <Navbar />}

      {/* Main Content Area: Spacious & full-width on Desktop, optimized for Mobile */}
      <main className={`flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 ${!isCheckout && !isBranchSelect ? 'pb-24 md:pb-12' : 'pb-12'}`}>
        <Outlet />
      </main>

      {/* Bottom Navigation for Mobile Devices */}
      {!isCheckout && !isBranchSelect && (
        <div className="md:hidden">
          <BottomNav />
        </div>
      )}

      {/* Global Modals & Drawers */}
      <BranchSwitchModal />
      <CartDrawer />
      <NotificationCenter />
    </div>
  );
};
