import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Truck, Store } from 'lucide-react';
import { useCartStore } from '../../stores/useCartStore';
import { useAppStore } from '../../stores/useAppStore';

export const CartDrawer: React.FC = () => {
  const navigate = useNavigate();
  const { 
    isCartDrawerOpen, 
    setCartDrawerOpen, 
    items, 
    updateQuantity, 
    removeItem, 
    clearCart, 
    getSubtotal 
  } = useCartStore();
  const { getSelectedBranch } = useAppStore();

  if (!isCartDrawerOpen) return null;

  const currentBranch = getSelectedBranch();
  const subtotal = getSubtotal();
  const hasFreeThreshold = Boolean(currentBranch.freeDeliveryThresholdSek && currentBranch.freeDeliveryThresholdSek > 0);
  const freeThreshold = currentBranch.freeDeliveryThresholdSek || 0;
  const isFreeDelivery = hasFreeThreshold && subtotal >= freeThreshold;
  const remainingForFree = Math.max(0, freeThreshold - subtotal);
  const progressPercent = hasFreeThreshold ? Math.min(100, Math.round((subtotal / freeThreshold) * 100)) : 100;

  const deliveryFee = subtotal === 0 ? 0 : (isFreeDelivery ? 0 : (currentBranch.deliveryFeeSek ?? 0));
  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    setCartDrawerOpen(false);
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={() => setCartDrawerOpen(false)}
        className="absolute inset-0 bg-stone-950/60 backdrop-blur-xs transition-opacity duration-300"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#fefdfb] shadow-2xl flex flex-col justify-between border-l border-[#e8ded0]">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-[#e8ded0] flex items-center justify-between bg-[#f8f3e8]">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-forest-900 text-amber-300 flex items-center justify-center border border-forest-800 shadow-xs">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-bold text-stone-900 text-base font-serif">Your Basket</h2>
                <div className="flex items-center gap-1.5 text-[11px] text-stone-500">
                  <Store className="w-3 h-3 text-forest-800" />
                  <span className="font-medium">{currentBranch.name}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setCartDrawerOpen(false)}
              className="p-1.5 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-[#ede3d0] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Delivery threshold bar if configured */}
          {items.length > 0 && hasFreeThreshold && (
            <div className="bg-[#fefdfb] px-4 py-3 border-b border-[#e8ded0] text-xs">
              <div className="flex items-center justify-between text-stone-800 font-medium mb-1.5">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-forest-800" />
                  {isFreeDelivery ? (
                    <span className="font-bold text-emerald-800">You unlocked FREE Delivery!</span>
                  ) : (
                    <span>Add <strong className="font-bold text-stone-900">{remainingForFree} kr</strong> for FREE Delivery</span>
                  )}
                </span>
                <span className="font-bold text-[11px] font-mono text-stone-500">{progressPercent}%</span>
              </div>
              <div className="w-full bg-[#eee5d4] rounded-full h-1.5 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${isFreeDelivery ? 'bg-emerald-600' : 'bg-forest-800'}`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          )}

          {/* Cart Item List or Empty State */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-[#eee5d4]">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                <div className="w-20 h-20 rounded-full bg-[#f8f3e8] flex items-center justify-center text-[#92722a] border border-[#e8ded0]">
                  <ShoppingBag className="w-10 h-10 stroke-[1.5]" />
                </div>
                <h3 className="font-bold text-stone-900 text-lg font-serif">Your basket is empty</h3>
                <p className="text-sm text-stone-500 max-w-xs">
                  Browse authentic spices, basmati rice, lentils, and fresh groceries from {currentBranch.name}.
                </p>
                <button
                  onClick={() => setCartDrawerOpen(false)}
                  className="mt-2 py-2.5 px-6 bg-forest-900 hover:bg-forest-800 text-amber-300 font-bold text-sm rounded-xl transition-all shadow-xs"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.product.id} className="pt-3 first:pt-0 flex gap-3 items-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-b from-[#f8f4ec] to-[#f1e9da] border border-[#e8ded0] p-1 flex items-center justify-center shrink-0 overflow-hidden">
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
                    <p className="text-[10px] font-black text-[#92722a] uppercase tracking-wider">{item.product.brand}</p>
                    <h4 className="text-xs font-bold text-stone-900 truncate font-serif">{item.product.name}</h4>
                    <p className="text-[11px] text-stone-500 font-mono">{item.product.weight}</p>
                    <div className="text-xs font-black text-stone-950 mt-0.5 font-serif">
                      {item.product.priceSek} <span className="text-[10px] font-bold text-[#92722a]">kr</span>
                    </div>
                  </div>

                  {/* Quantity controls */}
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <div className="flex items-center gap-1 bg-forest-900 text-amber-300 p-0.5 rounded-xl border border-forest-800">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-6 h-6 flex items-center justify-center rounded-lg bg-forest-800 text-amber-300 hover:bg-forest-700 transition-colors text-xs"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-black text-white">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        disabled={item.product.isSpecialOffer && item.quantity >= 2}
                        className="w-6 h-6 flex items-center justify-center rounded-lg bg-forest-800 text-amber-300 hover:bg-forest-700 transition-colors text-xs disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    {item.product.isSpecialOffer && item.quantity >= 2 && (
                      <span className="text-[9px] text-[#881337] font-bold">Max 2</span>
                    )}
                  </div>

                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="p-1.5 text-stone-400 hover:text-rose-600 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer with totals and checkout */}
          {items.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-[#e8ded0] bg-[#f8f3e8] space-y-3">
              <div className="space-y-1.5 text-xs text-stone-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-stone-900">{subtotal} kr</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery ({currentBranch.city || currentBranch.name})</span>
                  <span>
                    {!currentBranch.deliveryAvailable ? (
                      <span className="text-stone-400">Store Pickup</span>
                    ) : isFreeDelivery ? (
                      <span className="font-bold text-emerald-800">FREE</span>
                    ) : currentBranch.deliveryFeeSek !== null && currentBranch.deliveryFeeSek !== undefined ? (
                      `${currentBranch.deliveryFeeSek} kr`
                    ) : (
                      <span className="text-stone-500 italic">Not configured</span>
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-base font-black text-stone-900 pt-1.5 border-t border-[#e4d8c2] font-serif">
                  <span>Total (incl. VAT)</span>
                  <span className="text-stone-950 font-black">{total} kr</span>
                </div>
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  onClick={clearCart}
                  className="py-3 px-3 bg-white hover:bg-stone-100 text-stone-500 font-bold text-xs rounded-xl border border-[#e4d8c2] transition-colors"
                  title="Clear Cart"
                >
                  Clear
                </button>
                <button
                  onClick={handleCheckout}
                  className="flex-1 py-3 px-4 bg-forest-900 hover:bg-forest-800 text-amber-300 font-black text-sm rounded-xl transition-all shadow-sm active:scale-[0.98] flex items-center justify-center gap-2 border border-forest-800"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4 text-amber-300" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
