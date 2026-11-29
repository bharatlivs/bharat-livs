import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  MapPin, 
  ShoppingBag, 
  ChevronDown, 
  Search, 
  LayoutGrid, 
  PackageCheck,
  Bell,
  X,
  User
} from 'lucide-react';
import { useAppStore } from '../../stores/useAppStore';
import { useCartStore } from '../../stores/useCartStore';
import { useNotificationStore } from '../../stores/useNotificationStore';
import { useAuthStore } from '../../stores/useAuthStore';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getSelectedBranch } = useAppStore();
  const { getTotalItemsCount, setCartDrawerOpen, getSubtotal } = useCartStore();
  const { setNotificationCenterOpen, getUnreadCount } = useNotificationStore();
  const { user } = useAuthStore();

  const currentBranch = getSelectedBranch();
  const totalCount = getTotalItemsCount();
  const subtotal = getSubtotal();
  const unreadNotificationsCount = getUnreadCount();

  const [desktopSearch, setDesktopSearch] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (desktopSearch.trim()) {
      navigate(`/search?q=${encodeURIComponent(desktopSearch.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#fefdfb]/95 backdrop-blur-md border-b border-[#e8ded0] shadow-[0_2px_12px_-2px_rgba(28,25,23,0.04)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 sm:h-20 flex items-center justify-between gap-4 sm:gap-8">
          
          {/* Brand Logo & Name */}
          <div 
            onClick={() => navigate('/home')}
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-forest-950 p-1 shadow-sm flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200 border border-forest-800">
              <span className="font-extrabold text-base tracking-tighter text-amber-300 font-serif">
                BL
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-base sm:text-xl tracking-tight text-stone-950 font-serif">
                  BHARAT <span className="text-forest-800">Livs</span>
                </span>
                <span className="text-[9px] uppercase tracking-wider font-extrabold bg-[#f1e8d8] text-stone-800 px-1.5 py-0.5 rounded hidden sm:inline-block">
                  Sverige
                </span>
              </div>
              <p className="text-[11px] text-[#92722a] hidden lg:block font-bold tracking-wide">Premium Indian Groceries</p>
            </div>
          </div>

          {/* Branch Selector Pill */}
          <button
            onClick={() => navigate('/branch')}
            className="flex items-center gap-1.5 sm:gap-2 py-1.5 sm:py-2 px-2.5 sm:px-3.5 rounded-2xl bg-[#f8f3e8] hover:bg-[#f1e8d8] border border-[#e4d9c4] transition-all text-left shrink-0 group"
            title="Click to change store branch"
          >
            <div className="p-1 rounded-xl bg-forest-900 text-amber-300">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
            </div>
            <div className="max-w-[85px] sm:max-w-[170px] truncate">
              <p className="text-[8px] sm:text-[9px] uppercase font-black tracking-wider text-[#92722a] leading-none">Store</p>
              <p className="text-xs sm:text-sm font-bold text-stone-900 truncate leading-tight mt-0.5 sm:hidden font-serif">
                {currentBranch.badge || currentBranch.city}
              </p>
              <p className="text-xs sm:text-sm font-bold text-stone-900 truncate leading-tight mt-0.5 hidden sm:block font-serif">
                {currentBranch.name}
              </p>
            </div>
            <ChevronDown className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-stone-400 shrink-0 group-hover:translate-y-0.5 transition-transform" />
          </button>

          {/* Desktop Responsive Search Bar */}
          <form 
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-lg relative"
          >
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search Basmati, Atta, MDH masalas, fresh paneer..."
              value={desktopSearch}
              onChange={(e) => setDesktopSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-[#f8f4ec] border border-[#e4d8c2] rounded-2xl text-xs sm:text-sm placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-forest-700/20 focus:border-forest-800 focus:bg-white transition-all text-stone-900 font-medium"
            />
            {desktopSearch && (
              <button 
                type="button" 
                onClick={() => setDesktopSearch('')} 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </form>

          {/* Right Navigation Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1 text-xs font-semibold text-stone-700">
              <button
                onClick={() => navigate('/categories')}
                className={`py-2 px-3 rounded-xl hover:text-forest-900 hover:bg-[#f8f3e8] transition-colors flex items-center gap-1.5 ${
                  location.pathname === '/categories' ? 'text-forest-900 font-bold bg-[#f1e8d8]' : ''
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5 text-forest-800" />
                <span>Departments</span>
              </button>

              <button
                onClick={() => navigate('/orders')}
                className={`py-2 px-3 rounded-xl hover:text-forest-900 hover:bg-[#f8f3e8] transition-colors flex items-center gap-1.5 ${
                  location.pathname === '/orders' ? 'text-forest-900 font-bold bg-[#f1e8d8]' : ''
                }`}
              >
                <PackageCheck className="w-3.5 h-3.5 text-forest-800" />
                <span>Orders</span>
              </button>

              <button
                onClick={() => navigate(user ? '/account' : '/login')}
                className={`py-2 px-3 rounded-xl hover:text-forest-900 hover:bg-[#f8f3e8] transition-colors flex items-center gap-1.5 font-bold ${
                  location.pathname === '/account' || location.pathname === '/login' ? 'text-forest-900 bg-[#f1e8d8]' : 'text-stone-700'
                }`}
                title={user ? `Signed in as ${user.fullName}` : 'Sign in to account'}
              >
                <User className="w-3.5 h-3.5 text-forest-800" />
                <span className="truncate max-w-[90px]">{user ? user.fullName.split(' ')[0] : 'Sign In'}</span>
              </button>
            </div>

            {/* Mobile Search Icon Button */}
            <button
              onClick={() => navigate('/search')}
              className="md:hidden p-2 text-stone-700 hover:bg-[#f8f3e8] rounded-xl"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Notification Bell Icon */}
            <button
              onClick={() => setNotificationCenterOpen(true)}
              className="relative p-2 text-stone-700 hover:text-stone-900 hover:bg-[#f8f3e8] rounded-xl transition-colors"
              aria-label="View notifications"
              title="Order notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-amber-500 rounded-full ring-2 ring-white animate-pulse" />
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setCartDrawerOpen(true)}
              className="flex items-center gap-2 sm:gap-2.5 py-2 px-3.5 bg-forest-950 hover:bg-forest-900 text-amber-300 rounded-2xl font-bold text-xs sm:text-sm transition-all shadow-sm active:scale-95 border border-forest-800"
              aria-label="View Shopping Cart"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" />
                {totalCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-400 text-stone-950 font-black text-[10px] rounded-full w-4 h-4 flex items-center justify-center shadow-xs">
                    {totalCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline font-mono font-bold text-white">
                {totalCount > 0 ? `${subtotal} kr` : 'Basket'}
              </span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
