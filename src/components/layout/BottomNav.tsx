import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, LayoutGrid, Search, PackageCheck, User } from 'lucide-react';
import { useAppStore } from '../../stores/useAppStore';

export const BottomNav: React.FC = () => {
  const { orders } = useAppStore();
  const activeOrdersCount = orders.filter(o => o.status !== 'delivered' && o.status !== 'completed').length;

  const navItems = [
    { to: '/home', label: 'Home', icon: Home },
    { to: '/categories', label: 'Aisles', icon: LayoutGrid },
    { to: '/search', label: 'Search', icon: Search },
    { 
      to: '/orders', 
      label: 'Orders', 
      icon: PackageCheck,
      badge: activeOrdersCount > 0 ? activeOrdersCount : undefined 
    },
    { to: '/account', label: 'Account', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#fefdfb]/95 backdrop-blur-md border-t border-[#e8ded0] shadow-[0_-2px_12px_rgba(28,25,23,0.05)] safe-area-bottom">
      <div className="max-w-md md:max-w-lg mx-auto flex items-center justify-around px-2 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `
                relative flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-200
                ${isActive 
                  ? 'text-forest-900 font-black scale-105' 
                  : 'text-stone-400 hover:text-stone-700 font-medium'
                }
              `}
            >
              {({ isActive }) => (
                <>
                  <div className="relative">
                    <Icon className={`w-5 h-5 transition-transform ${isActive ? 'stroke-[2.5px] text-forest-900' : 'stroke-2'}`} />
                    {item.badge && (
                      <span className="absolute -top-1.5 -right-2.5 bg-[#881337] text-white font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-white animate-pulse">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] mt-1 tracking-tight font-serif">
                    {item.label}
                  </span>
                  {isActive && (
                    <span className="absolute bottom-0 w-1.5 h-1.5 rounded-full bg-[#c59b27] mb-0.5" />
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
