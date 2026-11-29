import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Truck, 
  Store 
} from 'lucide-react';
import { useCartStore } from '../stores/useCartStore';
import { useAppStore } from '../stores/useAppStore';

export const CartScreen: React.FC = () => {
  const navigate = useNavigate();
  const { items, updateQuantity, removeItem, clearCart, getSubtotal } = useCartStore();
  const { getSelectedBranch } = useAppStore();

  const currentBranch = getSelectedBranch();
  const subtotal = getSubtotal();
  const hasFreeThreshold = Boolean(currentBranch.freeDeliveryThresholdSek && currentBranch.freeDeliveryThresholdSek > 0);
  const freeThreshold = currentBranch.freeDeliveryThresholdSek || 0;
  const isFreeDelivery = hasFreeThreshold && subtotal >= freeThreshold;
  const remainingForFree = Math.max(0, freeThreshold - subtotal);
  const progressPercent = hasFreeThreshold ? Math.min(100, Math.round((subtotal / freeThreshold) * 100)) : 100;

  const deliveryFee = subtotal === 0 ? 0 : (isFreeDelivery ? 0 : (currentBranch.deliveryFeeSek ?? 0));
  const total = subtotal + deliveryFee;

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 space-y-6 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#e8ded0]">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-[#f1e8d8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-black text-stone-900 font-serif">Shopping Basket</h1>
            <p className="text-xs text-stone-500 flex items-center gap-1.5 mt-0.5">
              <Store className="w-3.5 h-3.5 text-forest-800" />
              <span className="font-medium text-stone-700">{currentBranch.name} ({currentBranch.city})</span>
            </p>
          </div>
        </div>

        {items.length > 0 && (
          <button
            onClick={clearCart}
            className="text-xs font-bold text-stone-400 hover:text-rose-700 transition-colors"
          >
            Empty Basket
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="bg-[#fefdfb] rounded-3xl p-10 text-center border border-[#e8ded0] space-y-4 shadow-sm">
          <div className="w-20 h-20 rounded-full bg-[#f8f3e8] flex items-center justify-center mx-auto text-stone-400 border border-[#e8ded0]">
            <ShoppingBag className="w-10 h-10 stroke-[1.5] text-[#92722a]" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-stone-900 text-lg font-serif">Your basket is empty</h3>
            <p className="text-xs text-stone-500 max-w-xs mx-auto">
              Explore 60+ authentic spices, basmati rice, dals, snacks and sweets from {currentBranch.name}.
            </p>
          </div>
          <button
            onClick={() => navigate('/home')}
            className="py-3 px-6 bg-forest-900 hover:bg-forest-800 text-amber-300 font-bold text-xs rounded-xl shadow-sm transition-all"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Free delivery threshold indicator */}
          {hasFreeThreshold && (
            <div className="bg-[#fefdfb] p-4 rounded-2xl border border-[#e8ded0] shadow-sm space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-bold text-stone-800">
                  <Truck className="w-4 h-4 text-forest-800" />
                  {isFreeDelivery ? (
                    <span className="text-emerald-800 font-black">✓ You unlocked FREE Delivery!</span>
                  ) : (
                    <span>Add <strong className="text-forest-900 font-black">{remainingForFree} kr</strong> for FREE Delivery</span>
                  )}
                </span>
                <span className="font-bold text-stone-500 text-[11px] font-mono">{progressPercent}%</span>
              </div>
              <div className="w-full bg-[#eee5d4] rounded-full h-2 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${isFreeDelivery ? 'bg-emerald-600' : 'bg-forest-800'}`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          )}

          {/* Cart Item Cards */}
          <div className="bg-[#fefdfb] rounded-3xl border border-[#e8ded0] p-4 sm:p-5 shadow-sm divide-y divide-[#eee5d4]">
            {items.map((item) => (
              <div key={item.product.id} className="py-3.5 first:pt-0 last:pb-0 flex gap-3.5 items-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-b from-[#f8f4ec] to-[#f1e9da] border border-[#e8ded0] p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/categories/rice-flour.jpg';
                    }}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-black text-[#92722a] uppercase tracking-wider">{item.product.brand}</span>
                  <h4 className="text-xs font-bold text-stone-900 truncate font-serif">{item.product.name}</h4>
                  <p className="text-[11px] text-stone-500 font-mono">{item.product.weight}</p>
                  <div className="text-xs font-black text-stone-950 mt-0.5 font-serif">
                    {item.product.priceSek} <span className="text-[10px] font-bold text-[#92722a]">kr</span>
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex flex-col items-end gap-1">
                  <div className="flex items-center gap-1.5 bg-forest-900 text-amber-300 p-1 rounded-xl border border-forest-800 shrink-0">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="w-7 h-7 flex items-center justify-center rounded-lg bg-forest-800 text-amber-300 hover:bg-forest-700 transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-6 text-center text-xs font-black text-white">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      disabled={item.product.isSpecialOffer && item.quantity >= 2}
                      className="w-7 h-7 flex items-center justify-center rounded-lg bg-forest-800 text-amber-300 hover:bg-forest-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {item.product.isSpecialOffer && item.quantity >= 2 && (
                    <span className="text-[9px] text-[#881337] font-bold">Max 2</span>
                  )}
                </div>

                <button
                  onClick={() => removeItem(item.product.id)}
                  className="p-1.5 text-stone-400 hover:text-rose-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Pricing breakdown */}
          <div className="bg-[#fefdfb] rounded-2xl border border-[#e8ded0] p-4 shadow-sm space-y-2 text-xs text-stone-600">
            <div className="flex justify-between">
              <span>Items Subtotal</span>
              <span className="font-bold text-stone-900">{subtotal} SEK</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery ({currentBranch.city || currentBranch.name})</span>
              <span>
                {!currentBranch.deliveryAvailable ? (
                  <span className="text-stone-400">Store Pickup</span>
                ) : isFreeDelivery ? (
                  <span className="font-bold text-emerald-800">FREE</span>
                ) : currentBranch.deliveryFeeSek !== null && currentBranch.deliveryFeeSek !== undefined ? (
                  `${currentBranch.deliveryFeeSek} SEK`
                ) : (
                  <span className="text-stone-500 italic">Not configured</span>
                )}
              </span>
            </div>
            <div className="flex justify-between text-base font-black text-stone-900 pt-2 border-t border-[#eee5d4] font-serif">
              <span>Total Price</span>
              <span className="text-stone-950 font-black">{total} SEK</span>
            </div>
          </div>

          {/* Checkout CTA */}
          <button
            onClick={() => navigate('/checkout')}
            className="w-full py-3.5 px-6 bg-forest-900 hover:bg-forest-800 text-amber-300 font-black text-sm rounded-2xl shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 border border-forest-800"
          >
            <span>Proceed to Checkout • {total} SEK</span>
            <ArrowRight className="w-4 h-4 text-amber-300" />
          </button>
        </div>
      )}
    </div>
  );
};
