import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Store, 
  ShieldCheck, 
  Phone, 
  Mail, 
  Download, 
  ChevronRight, 
  HeartHandshake,
  Smartphone,
  MapPin
} from 'lucide-react';
import { useAppStore } from '../stores/useAppStore';
import { useAuthStore } from '../stores/useAuthStore';

export const AccountScreen: React.FC = () => {
  const navigate = useNavigate();
  const { getSelectedBranch } = useAppStore();
  const { user, signOut } = useAuthStore();
  const currentBranch = getSelectedBranch();

  // PWA install prompt handler
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallPWA = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      alert('To install BHARAT Livs on your iPhone or Android:\n\n1. Tap the Share button in Safari (iOS) or the three-dot menu in Chrome (Android).\n2. Select "Add to Home Screen".');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-20">
      {/* Profile Card: Deep Emerald Luxury Container */}
      <div className="bg-gradient-to-br from-[#022c22] via-[#053d30] to-[#02221a] text-white p-6 sm:p-8 rounded-[32px] shadow-lg border border-[#165a48]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative overflow-hidden">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-forest-900 border border-forest-800 p-0.5 shadow-xs flex items-center justify-center shrink-0">
            <div className="w-full h-full bg-forest-950 rounded-[14px] flex items-center justify-center">
              <User className="w-7 h-7 text-amber-300" />
            </div>
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-black text-lg sm:text-2xl tracking-tight font-serif text-white truncate">
                {user ? user.fullName : 'Guest Shopper'}
              </h2>
              <span className="text-[10px] font-black bg-[#c59b27] text-stone-950 px-2.5 py-0.5 rounded-full shadow-2xs shrink-0">
                {user ? 'Club Member' : 'Guest Mode'}
              </span>
            </div>
            <p className="text-xs text-stone-300 mt-1 font-mono truncate">
              {user ? user.email : 'Sign in to access saved addresses & personalized reorders'}
            </p>
          </div>
        </div>

        <div className="shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/10 flex items-center gap-2">
          {user ? (
            <button
              onClick={signOut}
              className="py-2 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-all border border-white/20"
            >
              Sign Out
            </button>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="py-2.5 px-5 rounded-xl bg-[#c59b27] hover:bg-[#d8ab32] text-stone-950 font-black text-xs transition-all shadow-xs"
            >
              Sign In / Register
            </button>
          )}
        </div>
      </div>

      {/* Selected Shopping Branch Card */}
      <div className="bg-[#fefdfb] rounded-3xl border border-[#e8ded0] p-5 sm:p-6 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-wider text-[#92722a]">
            Current Store Branch
          </span>
          <button
            onClick={() => navigate('/branch')}
            className="text-xs font-bold text-forest-800 hover:text-forest-900 flex items-center gap-0.5"
          >
            <span>Change Store</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div 
          onClick={() => navigate('/branch')}
          className="p-4 bg-[#f8f3e8] rounded-2xl border border-[#e4d8c2] flex items-center justify-between cursor-pointer hover:bg-[#f1e8d8] transition-colors"
        >
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 bg-forest-900 text-amber-300 rounded-xl shadow-xs border border-forest-800">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-stone-900 font-serif">{currentBranch.name}</p>
              <p className="text-xs text-stone-500 mt-0.5 flex items-center gap-1 font-sans">
                <MapPin className="w-3.5 h-3.5 text-stone-400" />
                <span>
                  {currentBranch.address 
                    ? `${currentBranch.address}, ${currentBranch.postalCode || ''} ${currentBranch.city}` 
                    : `${currentBranch.city}, Sweden (Details not configured yet)`}
                </span>
              </p>
              <p className="text-xs text-stone-500 mt-0.5 font-mono">
                Phone: {currentBranch.phone || 'Please contact store'}
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-stone-400 shrink-0" />
        </div>
      </div>

      {/* PWA Mobile App Install Card */}
      <div className="bg-gradient-to-r from-[#f7f2e4] to-[#f1e8d2] rounded-3xl border border-[#e4d8be] p-5 sm:p-6 shadow-sm space-y-3">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-forest-900 text-amber-300 rounded-2xl shadow-xs border border-forest-800">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-stone-900 text-sm sm:text-base font-serif">Install App on Phone</h3>
            <p className="text-xs text-stone-600 mt-0.5">
              Add BHARAT Livs to your iOS or Android home screen for instant shopping convenience.
            </p>
          </div>
        </div>

        <button
          onClick={handleInstallPWA}
          className="w-full sm:w-auto py-2.5 px-5 bg-forest-900 hover:bg-forest-800 text-amber-300 font-bold text-xs rounded-xl shadow-xs transition-all active:scale-95 flex items-center justify-center gap-2 border border-forest-800"
        >
          <Download className="w-4 h-4" />
          <span>{isInstalled ? 'App Installed on this device' : 'Install PWA Application'}</span>
        </button>
      </div>

      {/* Administration Portal Access */}
      <div className="bg-[#fefdfb] rounded-3xl border border-[#e8ded0] p-5 sm:p-6 shadow-sm space-y-3">
        <span className="text-xs font-black uppercase tracking-wider text-[#92722a]">
          Supermarket Management
        </span>

        <div
          onClick={() => navigate('/admin')}
          className="p-4 rounded-2xl border border-[#e8ded0] hover:border-forest-700/50 hover:bg-[#f8f3e8] transition-all cursor-pointer flex items-center justify-between"
        >
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 bg-forest-950 text-amber-300 rounded-xl border border-forest-800">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-stone-900 font-serif">Admin Dashboard (/admin)</p>
              <p className="text-[11px] text-stone-500 mt-0.5">Manage Ganga, Kaveri & Järfälla inventory, catalog & orders</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-stone-400" />
        </div>
      </div>

      {/* Customer Support & Verified Info */}
      <div className="bg-[#fefdfb] rounded-3xl border border-[#e8ded0] p-5 sm:p-6 shadow-sm space-y-3">
        <span className="text-xs font-black uppercase tracking-wider text-[#92722a]">
          Customer Support & Contact
        </span>

        <div className="space-y-2.5 text-xs text-stone-600">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#f8f3e8]">
            <Mail className="w-4 h-4 text-forest-800 shrink-0" />
            <span>Official Email: <strong>info@bharatlivs.com</strong></span>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#f8f3e8]">
            <Phone className="w-4 h-4 text-forest-800 shrink-0" />
            <span>Ganga (Solna): +46 76 600 00 44 • Kaveri (Södertälje): +46 76 600 00 46 • Järfälla: +46 76 600 00 45</span>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#f8f3e8]">
            <HeartHandshake className="w-4 h-4 text-forest-800 shrink-0" />
            <span>Authentic Indian Grocery Supermarket in Sweden</span>
          </div>
        </div>
      </div>

      {/* Version Footer */}
      <div className="text-center text-xs text-stone-400 pt-2 space-y-0.5">
        <p>BHARAT Livs Sweden • All prices in SEK (inkl. moms)</p>
      </div>
    </div>
  );
};
