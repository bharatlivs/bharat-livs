import React from 'react';
import { AlertTriangle, Store, ArrowRight, X } from 'lucide-react';
import { useCartStore } from '../../stores/useCartStore';
import { useAppStore } from '../../stores/useAppStore';

export const BranchSwitchModal: React.FC = () => {
  const { pendingBranchSwitch, confirmBranchSwitch, cancelBranchSwitch, items } = useCartStore();
  const { getSelectedBranch } = useAppStore();

  if (!pendingBranchSwitch) return null;

  const currentBranch = getSelectedBranch();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 transform transition-all scale-100">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2 text-amber-600 font-bold">
            <div className="p-2 bg-amber-50 rounded-xl">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
            <span>Switch Store Branch?</span>
          </div>
          <button
            onClick={cancelBranchSwitch}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="my-4 space-y-3">
          <p className="text-sm text-slate-600 leading-relaxed">
            Your shopping cart currently has <span className="font-semibold text-slate-900">{items.length} {items.length === 1 ? 'item' : 'items'}</span> from:
          </p>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 flex items-center gap-2.5">
            <Store className="w-4 h-4 text-brand-600 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-slate-900">{currentBranch.name}</p>
              <p className="text-[11px] text-slate-500">{currentBranch.city || 'Store branch'}</p>
            </div>
          </div>

          <div className="flex justify-center text-slate-400">
            <ArrowRight className="w-4 h-4 rotate-90 my-0.5" />
          </div>

          <div className="p-3 bg-brand-50/50 rounded-xl border border-brand-200/60 flex items-center gap-2.5">
            <Store className="w-4 h-4 text-brand-700 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-brand-900">{pendingBranchSwitch.name}</p>
              <p className="text-[11px] text-brand-600">{pendingBranchSwitch.city || 'Store branch'}</p>
            </div>
          </div>

          <div className="bg-amber-50/80 p-3 rounded-xl border border-amber-200/60">
            <p className="text-xs text-amber-800">
              Each branch maintains independent real-time inventory. Switching branches will <span className="font-bold underline">clear your current cart</span>.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-2">
          <button
            onClick={confirmBranchSwitch}
            className="w-full py-2.5 px-4 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm rounded-xl transition-all shadow-sm active:scale-[0.98]"
          >
            Switch Branch & Clear Cart
          </button>
          <button
            onClick={cancelBranchSwitch}
            className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm rounded-xl transition-all"
          >
            Keep {currentBranch.name}
          </button>
        </div>
      </div>
    </div>
  );
};
