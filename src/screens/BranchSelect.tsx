import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Store, 
  MapPin, 
  Clock, 
  Phone, 
  Truck, 
  CheckCircle2, 
  ChevronRight, 
  ArrowLeft,
  AlertCircle,
  PackageCheck
} from 'lucide-react';
import { useAppStore } from '../stores/useAppStore';
import { useCartStore } from '../stores/useCartStore';
import { Branch } from '../types';

export const BranchSelect: React.FC = () => {
  const navigate = useNavigate();
  const { branches, selectedBranchId } = useAppStore();
  const { requestBranchSwitch, items } = useCartStore();

  const handleSelectBranch = (branch: Branch) => {
    if (!branch.isActive) return;

    const directSwitch = requestBranchSwitch(branch);
    if (directSwitch) {
      navigate('/home');
    }
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] flex flex-col justify-between pb-12">
      {/* Top Header */}
      <header className="bg-[#fefdfb] border-b border-[#e8ded0] p-4 sm:p-5 sticky top-0 z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/home')}
              className="p-2 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-[#f1e8d8] transition-colors"
              aria-label="Back to storefront"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-black text-stone-950 text-base sm:text-xl tracking-tight font-serif">
                  Select Your Store Branch
                </h1>
                <span className="text-[10px] uppercase font-bold text-forest-800 bg-[#f1e8d8] px-2.5 py-0.5 rounded-full border border-[#e4d8c2]">
                  3 Stores in Sweden
                </span>
              </div>
              <p className="text-xs text-stone-500 mt-0.5">
                Each BHARAT Livs location maintains dedicated real-time store inventory and dispatch
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 space-y-6 flex-1">
        {/* Informative Notice */}
        <div className="p-4 sm:p-5 rounded-3xl bg-[#fefdfb] border border-[#e8ded0] shadow-sm">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-2xl bg-forest-900 text-amber-300 shrink-0 border border-forest-800 shadow-xs">
              <Store className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-stone-900 text-sm font-serif">Store-Specific Inventory</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Choose the location closest to your area. All items and stock availability in your basket belong to your chosen store branch.
              </p>
              <p className="text-[11px] text-stone-400 font-medium pt-1">
                Note: Branch inventory and shopping baskets are local to this browser session and are not synchronised across devices.
              </p>
              {items.length > 0 && (
                <div className="flex items-center gap-1.5 text-xs text-amber-900 font-semibold pt-1">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>
                    Your cart currently contains {items.length} {items.length === 1 ? 'item' : 'items'}. Switching to a different branch will prompt you to reset your cart.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3 Physical Branches: Responsive 1 col (Mobile) -> 2 cols (Tablet) -> 3 cols (Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {branches.map((branch) => {
            const isSelected = branch.id === selectedBranchId;
            const hasStreetAddress = Boolean(branch.address && branch.address.trim());
            const hasOpeningHours = Boolean(branch.openingHours && branch.openingHours.trim());

            return (
              <div
                key={branch.id}
                onClick={() => handleSelectBranch(branch)}
                className={`rounded-3xl p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between gap-6 cursor-pointer ${
                  isSelected
                    ? 'bg-[#fcf8f0] border-2 border-forest-800 shadow-md ring-4 ring-forest-800/10'
                    : 'bg-[#fefdfb] border border-[#e8ded0] hover:border-forest-700/50 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Header Information */}
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-2xl shrink-0 ${
                        isSelected 
                          ? 'bg-forest-900 text-amber-300 border border-forest-800 shadow-xs' 
                          : 'bg-[#f8f3e8] text-stone-700 border border-[#e8ded0]'
                      }`}>
                        <Store className="w-6 h-6" />
                      </div>
                      <div>
                        <h2 className="font-black text-stone-950 text-base sm:text-lg leading-tight font-serif">
                          {branch.name}
                        </h2>
                        <span className="inline-block mt-1 text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#f1e8d8] text-stone-800">
                          {branch.city}, Sweden
                        </span>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="flex items-center gap-1 text-xs font-bold text-emerald-900 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Active</span>
                      </div>
                    )}
                  </div>

                  {/* Physical Address Section */}
                  <div className="pt-3 border-t border-[#eee5d4] text-xs space-y-2">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#92722a] mt-0.5 shrink-0" />
                      <div>
                        <span className="text-[10px] uppercase font-black text-[#92722a] tracking-wider block">
                          Street Address
                        </span>
                        {hasStreetAddress ? (
                          <p className="font-semibold text-stone-800">
                            {branch.address}, {branch.postalCode} {branch.city}
                          </p>
                        ) : (
                          <p className="text-stone-400 italic">Details not configured yet</p>
                        )}
                      </div>
                    </div>

                    {/* Phone Contact */}
                    <div className="flex items-start gap-2.5">
                      <Phone className="w-4 h-4 text-[#92722a] mt-0.5 shrink-0" />
                      <div>
                        <span className="text-[10px] uppercase font-black text-[#92722a] tracking-wider block">
                          Store Phone
                        </span>
                        <p className="font-semibold text-stone-800 font-mono">{branch.phone}</p>
                      </div>
                    </div>

                    {/* Opening Hours */}
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-[#92722a] mt-0.5 shrink-0" />
                      <div>
                        <span className="text-[10px] uppercase font-black text-[#92722a] tracking-wider block">
                          Opening Hours
                        </span>
                        {hasOpeningHours ? (
                          <p className="font-semibold text-stone-800">{branch.openingHours}</p>
                        ) : (
                          <p className="text-stone-500 font-medium">Please contact store</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Fulfillment Policies */}
                  <div className="p-3.5 bg-[#f8f3e8] rounded-2xl border border-[#e4d8c2] space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-stone-800 font-medium">
                        <Truck className="w-3.5 h-3.5 text-forest-800" />
                        <span>Home Delivery</span>
                      </span>
                      <span className="font-bold text-stone-900">
                        {branch.deliveryFeeSek !== null && branch.deliveryFeeSek !== undefined
                          ? `${branch.deliveryFeeSek} kr`
                          : 'Please contact store'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-stone-800 font-medium">
                        <PackageCheck className="w-3.5 h-3.5 text-forest-800" />
                        <span>Store Pickup</span>
                      </span>
                      <span className="font-black text-emerald-800">Available</span>
                    </div>
                  </div>
                </div>

                {/* Selection Button */}
                <div className="pt-2">
                  {isSelected ? (
                    <div className="w-full py-3 px-4 rounded-xl bg-forest-900 text-amber-300 font-bold text-xs text-center flex items-center justify-center gap-2 border border-forest-800">
                      <CheckCircle2 className="w-4 h-4 text-amber-300" />
                      <span>Currently Selected Branch</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSelectBranch(branch)}
                      className="w-full py-3 px-4 rounded-xl bg-[#f0e8d8] hover:bg-forest-900 hover:text-amber-300 text-stone-900 font-bold text-xs shadow-xs transition-all active:scale-[0.98] flex items-center justify-center gap-1.5 border border-[#dfd3bd]"
                    >
                      <span>Select This Branch</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto w-full px-4 text-center text-xs text-stone-400 pt-8">
        <p>BHARAT Livs Sweden • info@bharatlivs.com • All prices in Swedish Krona (SEK)</p>
      </footer>
    </div>
  );
};
