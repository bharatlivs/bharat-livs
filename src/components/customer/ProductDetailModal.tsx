import React, { useState } from 'react';
import { X, Plus, Minus, ShoppingBag, ShieldCheck, MapPin, Check, Share2 } from 'lucide-react';
import { Product } from '../../types';
import { useCartStore } from '../../stores/useCartStore';
import { useAppStore } from '../../stores/useAppStore';
import { useAdminStore } from '../../stores/useAdminStore';
import { getProductStock } from '../../utils/productUtils';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onSelectProduct?: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onSelectProduct
}) => {
  const { selectedBranchId, getSelectedBranch } = useAppStore();
  const { addItem, getItemQuantity, updateQuantity } = useCartStore();
  const { products } = useAdminStore();
  const [copied, setCopied] = useState(false);

  if (!product) return null;

  const currentBranch = getSelectedBranch();
  const branchStock = getProductStock(product, selectedBranchId);
  const isOutOfStock = branchStock <= 0;
  const currentQuantity = getItemQuantity(product.id);

  // Related products from the same category
  const relatedProducts = products
    .filter(p => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const hasDiscount = product.originalPriceSek && product.originalPriceSek > product.priceSek;
  const discountPercent = hasDiscount
    ? Math.round(((product.originalPriceSek! - product.priceSek) / product.originalPriceSek!) * 100)
    : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-950/70 backdrop-blur-sm overflow-y-auto">
      <div 
        onClick={(e) => e.stopPropagation()}
        className="relative bg-[#fefdfb] rounded-[32px] max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#e8dfce] flex flex-col"
      >
        {/* Sticky top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between p-4 sm:p-5 bg-[#fefdfb]/95 backdrop-blur-md border-b border-[#eee5d4]">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-black text-[#92722a] uppercase tracking-[0.14em] text-[11px]">{product.brand}</span>
            <span className="text-stone-300">•</span>
            <span className="bg-[#f0e8d8] text-stone-700 px-2 py-0.5 rounded-full font-mono text-[10px] font-bold">{product.weight}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 text-stone-400 hover:text-stone-800 hover:bg-[#f2ebd9] rounded-full transition-colors"
              title="Share product link"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Share2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-stone-800 hover:bg-[#f2ebd9] rounded-full transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Product Packaging Stage: Warm Pedestal with Containment */}
        <div className="relative aspect-4/3 w-full bg-gradient-to-b from-[#f9f5ec] to-[#f1e8d8] flex items-center justify-center overflow-hidden p-6 sm:p-10 border-b border-[#e8ded0]">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="max-h-full max-w-full object-contain filter drop-shadow-md rounded-xl"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/images/categories/rice-flour.jpg';
            }}
          />

          {hasDiscount && (
            <span className="absolute top-4 left-4 bg-[#881337] text-white font-black text-xs px-3 py-1 rounded-full shadow-sm">
              SAVE {discountPercent}%
            </span>
          )}

          {/* Authentic Indian Vegetarian Mark */}
          {product.dietary?.includes('Vegetarian') && (
            <div 
              className="absolute top-4 right-4 w-6 h-6 border-2 border-emerald-700 flex items-center justify-center p-1 bg-white rounded-md shadow-xs" 
              title="100% Certified Vegetarian"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-700" />
            </div>
          )}

          {product.originCountry && (
            <span className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-xs text-stone-800 text-[11px] font-bold px-2.5 py-1 rounded-lg border border-[#e2d8c3] shadow-2xs">
              Origin: {product.originCountry}
            </span>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Title & Price */}
          <div className="space-y-2">
            <h1 className="text-xl sm:text-2xl font-black text-stone-900 leading-snug font-serif">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-2xl sm:text-3xl font-black text-stone-950 font-serif tracking-tight">
                {product.priceSek} <span className="text-base font-extrabold text-[#92722a]">kr</span>
              </span>
              {hasDiscount && (
                <span className="text-sm text-stone-400 line-through font-mono">
                  {product.originalPriceSek} kr
                </span>
              )}
            </div>
          </div>

          {/* Branch Stock Availability Card */}
          <div className="p-4 bg-[#f8f3e8] rounded-2xl border border-[#e4d9c4] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-forest-900 text-amber-300 rounded-xl shadow-xs border border-forest-800">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-900 font-serif">{currentBranch.name}</p>
                <p className="text-[11px] text-stone-500">
                  {currentBranch.address ? `${currentBranch.address}, ${currentBranch.city}` : `${currentBranch.city}, Sweden`}
                </p>
              </div>
            </div>

            <div>
              {isOutOfStock ? (
                <span className="text-xs font-black uppercase text-rose-800 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full">
                  Out of Stock
                </span>
              ) : (
                <span className="text-xs font-bold text-emerald-900 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                  {branchStock} in stock
                </span>
              )}
            </div>
          </div>

          {/* Quality & Dietary Tags */}
          {product.dietary && product.dietary.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-[10px] font-black uppercase tracking-[0.12em] text-[#92722a]">Quality & Certification</h4>
              <div className="flex flex-wrap gap-2">
                {product.dietary.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200"
                  >
                    ✓ {tag}
                  </span>
                ))}
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-stone-100 text-stone-700 border border-stone-200 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-forest-800" /> Authentic Indian Import
                </span>
              </div>
            </div>
          )}

          {/* Product Description */}
          <div className="space-y-1.5">
            <h4 className="text-[10px] font-black uppercase tracking-[0.12em] text-[#92722a]">Product Overview</h4>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
              {product.description}
            </p>
          </div>

          {/* Frequently Bought Together / Related */}
          {relatedProducts.length > 0 && (
            <div className="space-y-2.5 pt-2 border-t border-[#eee5d4]">
              <h4 className="text-[10px] font-black uppercase tracking-[0.12em] text-[#92722a]">Frequently Bought Together</h4>
              <div className="grid grid-cols-2 gap-3">
                {relatedProducts.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => onSelectProduct?.(rel)}
                    className="p-3 rounded-2xl border border-[#e8dfce] hover:border-forest-700/50 bg-white hover:shadow-subtle transition-all cursor-pointer flex items-center gap-3"
                  >
                    <img
                      src={rel.imageUrl}
                      alt={rel.name}
                      className="w-12 h-12 rounded-xl object-contain bg-[#f9f5ec] p-1 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[10px] font-black text-[#92722a] uppercase truncate">{rel.brand}</p>
                      <p className="text-xs font-bold text-stone-800 truncate font-serif">{rel.name}</p>
                      <p className="text-xs font-extrabold text-stone-900 mt-0.5">{rel.priceSek} kr</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Bottom Add-to-Cart Bar */}
        <div className="sticky bottom-0 z-20 p-4 sm:p-5 bg-[#fefdfb]/95 backdrop-blur-md border-t border-[#eee5d4] flex flex-col gap-2">
          {product.isSpecialOffer && currentQuantity >= 2 && (
            <div className="text-center text-[11px] text-[#881337] font-bold">
              Limited offer: Maximum 2 units per order.
            </div>
          )}
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-forest-900 text-amber-300 rounded-2xl p-1 border border-forest-800 shadow-sm">
              <button
                onClick={() => updateQuantity(product.id, currentQuantity - 1)}
                disabled={currentQuantity === 0}
                className="w-10 h-10 rounded-xl bg-forest-800 text-amber-300 hover:bg-forest-700 disabled:opacity-30 flex items-center justify-center transition-colors"
                aria-label="Decrease"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center font-black text-sm text-white">
                {currentQuantity === 0 ? 1 : currentQuantity}
              </span>
              <button
                onClick={() => {
                  if (currentQuantity === 0) {
                    addItem(product, selectedBranchId);
                  } else if (currentQuantity < branchStock) {
                    updateQuantity(product.id, currentQuantity + 1);
                  }
                }}
                disabled={isOutOfStock || currentQuantity >= branchStock || (product.isSpecialOffer && currentQuantity >= 2) || (product.isSpecialOffer && currentQuantity === 0 && branchStock > 0 && false /* handled by addItem */)}
                className="w-10 h-10 rounded-xl bg-forest-800 text-amber-300 hover:bg-forest-700 disabled:opacity-30 flex items-center justify-center transition-colors disabled:cursor-not-allowed"
                aria-label="Increase"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => {
                if (currentQuantity === 0) {
                  addItem(product, selectedBranchId);
                }
                onClose();
              }}
              disabled={isOutOfStock}
              className={`flex-1 py-3.5 px-6 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98] ${
                isOutOfStock
                  ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                  : 'bg-forest-900 hover:bg-forest-800 text-amber-300 border border-forest-800'
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-amber-300" />
              <span>
                {isOutOfStock 
                  ? 'Unavailable at this Store' 
                  : currentQuantity > 0 
                    ? 'Update In Basket' 
                    : `Add to Basket • ${product.priceSek} SEK`
                }
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
