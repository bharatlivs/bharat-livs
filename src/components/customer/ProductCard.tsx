import React from 'react';
import { Plus, Minus, AlertCircle, ShoppingBag } from 'lucide-react';
import { Product } from '../../types';
import { useCartStore } from '../../stores/useCartStore';
import { useAppStore } from '../../stores/useAppStore';
import { getProductStock } from '../../utils/productUtils';

interface ProductCardProps {
  product: Product;
  onOpenDetails?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOpenDetails }) => {
  const { selectedBranchId } = useAppStore();
  const { getItemQuantity, addItem, updateQuantity } = useCartStore();

  const currentQuantity = getItemQuantity(product.id);
  const branchStock = getProductStock(product, selectedBranchId);
  const isOutOfStock = branchStock <= 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isOutOfStock) return;
    addItem(product, selectedBranchId);
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentQuantity >= branchStock) return;
    if (product.isSpecialOffer && currentQuantity >= 2) return; // BUSINESS RULE
    updateQuantity(product.id, currentQuantity + 1);
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateQuantity(product.id, currentQuantity - 1);
  };

  const hasDiscount = product.originalPriceSek && product.originalPriceSek > product.priceSek;
  const discountPercent = hasDiscount
    ? Math.round(((product.originalPriceSek! - product.priceSek) / product.originalPriceSek!) * 100)
    : 0;

  const isLimitReached = product.isSpecialOffer && currentQuantity >= 2;

  return (
    <div 
      onClick={() => onOpenDetails?.(product)}
      className="group bg-[#fefdfb] rounded-[24px] border border-[#e8dfce] p-3.5 sm:p-4 shadow-[0_4px_20px_-4px_rgba(28,25,23,0.05)] hover:shadow-[0_12px_28px_-6px_rgba(6,78,59,0.12)] hover:border-forest-700/40 transition-all duration-300 flex flex-col justify-between cursor-pointer relative"
    >
      {/* 1. TOP STAGE: Brand Ribbon & Badges */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5 overflow-hidden">
          <span className="text-[10px] uppercase font-black tracking-[0.12em] text-[#92722a] truncate">
            {product.brand}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {hasDiscount && (
            <span className="bg-[#881337] text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-2xs">
              -{discountPercent}%
            </span>
          )}

          {/* Authentic Indian Vegetarian Mark (Green dot inside square border) */}
          {product.dietary?.includes('Vegetarian') && (
            <div 
              className="w-3.5 h-3.5 border border-emerald-700 flex items-center justify-center p-[2px] bg-white rounded-[2px]" 
              title="100% Vegetarian"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-700" />
            </div>
          )}
        </div>
      </div>

      {/* 2. IMAGE SHOWCASE: Warm Pedestal Stage with Containment */}
      <div className="relative aspect-square w-full bg-gradient-to-b from-[#f8f4ec] to-[#f1e9da] rounded-2xl overflow-hidden p-3 flex items-center justify-center mb-3 border border-[#ede5d4] group-hover:border-[#dfd3be] transition-colors">
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-contain filter drop-shadow-sm group-hover:scale-106 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/images/categories/rice-flour.jpg';
          }}
        />

        {/* Out of Stock Overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-stone-900/80 backdrop-blur-[2px] flex flex-col items-center justify-center p-2 text-center rounded-2xl text-white">
            <AlertCircle className="w-5 h-5 text-amber-400 mb-1" />
            <span className="text-xs font-black tracking-wide uppercase">Out of Stock</span>
            <span className="text-[10px] text-stone-300">at current store</span>
          </div>
        )}
      </div>

      {/* 3. PRODUCT META: Typography & Weight Hierarchy */}
      <div className="space-y-2 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-1 text-[11px] mb-1">
            <span className="bg-[#eee6d3] text-stone-700 px-2 py-0.5 rounded-full font-mono text-[10px] font-bold">
              {product.weight}
            </span>
            {product.originCountry && (
              <span className="text-[10px] text-stone-400 font-medium truncate">
                Origin: {product.originCountry}
              </span>
            )}
          </div>

          <h3 className="font-bold text-stone-900 text-xs sm:text-sm line-clamp-2 leading-snug group-hover:text-forest-800 transition-colors font-serif min-h-[2.5rem]">
            {product.name}
          </h3>
        </div>

        {/* 4. PRICE & INTERACTIVE ACTION */}
        <div className="pt-2.5 border-t border-[#eee5d4] flex items-center justify-between gap-2 mt-1">
          <div className="min-w-0">
            <div className="flex items-baseline gap-1">
              <span className="text-lg sm:text-xl font-black text-stone-950 tracking-tight font-serif">
                {product.priceSek}
              </span>
              <span className="text-xs font-extrabold text-[#92722a]">kr</span>
            </div>
            {hasDiscount && (
              <span className="text-[11px] text-stone-400 line-through block truncate font-mono">
                {product.originalPriceSek} kr
              </span>
            )}
          </div>

          {/* Add / Stepper Controls */}
          <div className="shrink-0 flex flex-col items-end gap-1">
            {currentQuantity === 0 ? (
              <button
                type="button"
                disabled={isOutOfStock}
                onClick={handleAdd}
                className={`py-1.5 px-3.5 rounded-xl font-bold text-xs transition-all active:scale-95 shadow-xs flex items-center gap-1.5 ${
                  isOutOfStock
                    ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                    : 'bg-forest-900 hover:bg-forest-800 text-amber-300 border border-forest-800 shadow-sm'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5 text-amber-300" />
                <span>Add</span>
              </button>
            ) : (
              <div className="flex items-center bg-forest-900 text-amber-300 rounded-xl p-0.5 shadow-sm border border-forest-800">
                <button
                  type="button"
                  onClick={handleDecrement}
                  className="w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center rounded-lg hover:bg-forest-800 text-amber-300 transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-6 text-center text-xs font-black text-white">
                  {currentQuantity}
                </span>
                <button
                  type="button"
                  disabled={currentQuantity >= branchStock || isLimitReached}
                  onClick={handleIncrement}
                  className="w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center rounded-lg hover:bg-forest-800 text-amber-300 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
            {isLimitReached && (
              <span className="text-[9px] text-[#881337] font-bold">Max 2 per order</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
