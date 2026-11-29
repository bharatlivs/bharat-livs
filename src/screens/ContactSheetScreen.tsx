import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

interface ProductComparison {
  id: string;
  name: string;
  brand: string;
  variant: string;
  weight: string;
  barcode: string;
  category: string;
  source: string;
  matchStatus: string;
  flagged: boolean;
  notes: string;
  qualityRating: string;
  existingDims: string;
  existingSize: string;
  proposedDims: string;
  proposedSize: string;
  existingUrl: string;
  proposedUrl: string;
}

export const ContactSheetScreen: React.FC = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState<ProductComparison[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'exact' | 'flagged'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    fetch('/contact-sheet-data.json')
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(err => console.error('Error loading contact sheet data:', err));
  }, []);

  const categories = useMemo(() => {
    return ['all', ...Array.from(new Set(items.map(i => i.category)))];
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      if (activeFilter === 'exact' && item.flagged) return false;
      if (activeFilter === 'flagged' && !item.flagged) return false;
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = item.name.toLowerCase().includes(q);
        const matchBrand = item.brand.toLowerCase().includes(q);
        const matchBarcode = item.barcode.toLowerCase().includes(q);
        if (!matchName && !matchBrand && !matchBarcode) return false;
      }
      return true;
    });
  }, [items, activeFilter, selectedCategory, searchQuery]);

  const flaggedCount = items.filter(i => i.flagged).length;
  const exactCount = items.filter(i => !i.flagged).length;

  return (
    <div className="space-y-8 pb-16">
      {/* Top Banner */}
      <div className="border-b border-stone-200/80 pb-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                Visual Quality Audit
              </span>
              <span className="text-xs text-stone-400">•</span>
              <span className="text-xs font-semibold text-stone-500">60 Catalog Products</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-stone-900 font-serif tracking-tight">
              Visual Comparison Contact Sheet
            </h1>
            <p className="text-xs sm:text-sm text-stone-500 max-w-2xl leading-relaxed">
              Side-by-side inspection showing current active images alongside proposed high-resolution packaging packshots. Existing production assets remain untouched until client sign-off.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => navigate('/admin')}
              className="py-2.5 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs shadow-xs transition-all"
            >
              Admin Console
            </button>
            <button
              onClick={() => navigate('/home')}
              className="py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-xs transition-all"
            >
              Customer Store
            </button>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-stone-200/60">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveFilter('all')}
              className={`py-1.5 px-3.5 rounded-xl text-xs font-bold transition-all ${
                activeFilter === 'all'
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50'
              }`}
            >
              All Products ({items.length})
            </button>

            <button
              onClick={() => setActiveFilter('exact')}
              className={`py-1.5 px-3.5 rounded-xl text-xs font-bold transition-all ${
                activeFilter === 'exact'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50'
              }`}
            >
              Exact Matches ({exactCount})
            </button>

            <button
              onClick={() => setActiveFilter('flagged')}
              className={`py-1.5 px-3.5 rounded-xl text-xs font-bold transition-all ${
                activeFilter === 'flagged'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'
              }`}
            >
              Flagged for Review ({flaggedCount})
            </button>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-white border border-stone-200 text-stone-700 text-xs py-2 px-3 rounded-xl focus:outline-none font-semibold cursor-pointer"
            >
              {categories.map(c => (
                <option key={c} value={c}>{c === 'all' ? 'All Departments' : c}</option>
              ))}
            </select>

            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                placeholder="Search name, brand, barcode..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-white border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Grid */}
      {filteredItems.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-stone-200 text-stone-500 text-xs max-w-md mx-auto">
          No products matched the active filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(p => (
            <div
              key={p.id}
              className="bg-white rounded-3xl border border-stone-200/90 p-5 shadow-subtle flex flex-col justify-between space-y-4"
            >
              {/* Header */}
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-stone-400">
                    {p.category}
                  </span>
                  {p.flagged ? (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                      ⚠️ Flagged for Review
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                      ✓ Verified
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-stone-900 text-sm leading-snug font-serif">
                  {p.name}
                </h3>

                <div className="flex items-center justify-between text-xs text-stone-500 font-medium">
                  <span><strong>Brand:</strong> {p.brand}</span>
                  <span className="bg-stone-100 text-stone-600 px-1.5 py-0.5 rounded font-mono text-[10px]">
                    {p.weight}
                  </span>
                </div>

                <p className="text-[11px] font-mono text-stone-400">
                  Barcode: {p.barcode}
                </p>
              </div>

              {/* Side-by-Side Comparison Containers */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-stone-100">
                {/* Left: Existing Image */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-bold text-stone-400 uppercase">
                    <span>Existing Image</span>
                  </div>
                  <div className="relative aspect-square w-full bg-stone-50 rounded-2xl border border-stone-200/70 p-2 flex items-center justify-center overflow-hidden">
                    <img 
                      src={p.existingUrl} 
                      alt={`Current ${p.name}`} 
                      className="w-full h-full object-contain" 
                    />
                  </div>
                  <div className="text-[10px] text-stone-500 font-mono text-center">
                    <span>{p.existingDims}</span> • <span>{p.existingSize}</span>
                  </div>
                </div>

                {/* Right: Proposed Image */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-bold text-emerald-700 uppercase">
                    <span>Proposed New</span>
                  </div>
                  <div className="relative aspect-square w-full bg-stone-50 rounded-2xl border-2 border-emerald-500/40 p-2 flex items-center justify-center overflow-hidden">
                    <img 
                      src={p.proposedUrl} 
                      alt={`Proposed ${p.name}`} 
                      className="w-full h-full object-contain" 
                    />
                  </div>
                  <div className="text-[10px] font-bold text-emerald-800 font-mono text-center">
                    <span>{p.proposedDims}</span> • <span>{p.proposedSize}</span>
                  </div>
                </div>
              </div>

              {/* Notes & Quality */}
              <div className="pt-3 border-t border-stone-100 text-xs space-y-1">
                <p className="text-stone-700 leading-tight">
                  <strong>Verdict:</strong> {p.matchStatus}
                </p>
                <p className="text-[11px] text-stone-500 leading-snug">
                  {p.notes}
                </p>
                <div className="pt-1 flex items-center justify-between text-[10px] text-stone-400">
                  <span className="truncate max-w-[200px]">Source: {p.source}</span>
                  <span className="font-semibold text-emerald-700 shrink-0">{p.qualityRating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
