import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useAppStore } from '../stores/useAppStore';
import { useAuthStore } from '../stores/useAuthStore';

export const Splash: React.FC = () => {
  const navigate = useNavigate();
  const { selectedBranchId } = useAppStore();
  const { hasCompletedAuth } = useAuthStore();

  const getNextRoute = () => {
    if (!hasCompletedAuth) {
      return '/login';
    }
    if ((selectedBranchId && selectedBranchId !== '')) {
      return '/home';
    }
    return '/branch';
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate(getNextRoute(), { replace: true });
    }, 1600);

    return () => clearTimeout(timer);
  }, [navigate, (selectedBranchId && selectedBranchId !== ''), hasCompletedAuth]);

  const handleSkip = () => {
    navigate(getNextRoute(), { replace: true });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#022c22] via-[#053d30] to-[#02221a] text-white flex flex-col items-center justify-between p-6 relative overflow-hidden select-none">
      {/* Decorative ambient glowing orbs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />

      {/* Top greeting pill */}
      <div className="pt-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-amber-300 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Sweden's Premier Indian Supermarket</span>
        </div>
      </div>

      {/* Center Brand Identity with animated presentation */}
      <div className="flex flex-col items-center text-center max-w-sm px-4">
        {/* Emblem */}
        <div className="relative mb-6">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-forest-950 p-1 shadow-2xl border border-forest-800 animate-subtle">
            <div className="w-full h-full bg-[#02241b] rounded-[22px] flex items-center justify-center p-3 border border-forest-800/60">
              <span className="font-extrabold text-4xl sm:text-5xl tracking-tighter text-amber-300 font-serif">
                BL
              </span>
            </div>
          </div>
          {/* Subtle pulsating outer ring */}
          <div className="absolute -inset-2 rounded-3xl border border-amber-400/20 -z-10 animate-ping opacity-30 pointer-events-none" />
        </div>

        {/* Brand Name */}
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight font-serif">
          BHARAT <span className="text-amber-300 font-serif">Livs</span>
        </h1>

        {/* Brand Tagline */}
        <p className="text-xs sm:text-sm text-stone-200 mt-2 leading-relaxed">
          Authentic Indian Groceries in Sweden
        </p>

        {/* Physical Branches Footnote */}
        <p className="text-[11px] text-[#c59b27] mt-1 font-medium tracking-wide">
          Solna (Ganga) • Södertälje (Kaveri) • Järfälla
        </p>
      </div>

      {/* Bottom Area: Loader and Skip CTA */}
      <div className="w-full max-w-xs flex flex-col items-center gap-4 pb-8">
        {/* Animated Loading Bar */}
        <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
          <div className="bg-gradient-to-r from-amber-400 to-[#c59b27] h-full rounded-full animate-progress" />
        </div>

        {/* Skip button for fast navigation */}
        <button
          onClick={handleSkip}
          className="text-xs text-stone-300 hover:text-white font-medium flex items-center gap-1.5 py-1 px-3 rounded-lg hover:bg-white/10 transition-colors"
        >
          <span>Continue</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
