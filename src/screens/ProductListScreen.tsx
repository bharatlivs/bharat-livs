import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, ChevronDown } from 'lucide-react';
import { CATEGORIES } from '../stores/categories';
import { useAdminStore } from '../stores/useAdminStore';
import { ProductCard } from '../components/customer/ProductCard';
import { ProductDetailModal } from '../components/customer/ProductDetailModal';
import { Product } from '../types';

export const ProductListScreen: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const navigate = useNavigate();
  const { products } = useAdminStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDietary, setSelectedDietary] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name'>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const currentCategory = CATEGORIES.find((c: any) => c.id === categoryId);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let list = products;

    // Filter by category if present
    if (categoryId && categoryId !== 'all') {
      list = list.filter(p => p.categoryId === categoryId);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Filter by dietary
    if (selectedDietary !== 'all') {
      list = list.filter(p => p.dietary && p.dietary.includes(selectedDietary as any));
    }

    // Sort
    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceSek - b.priceSek;
      if (sortBy === 'price-desc') return b.priceSek - a.priceSek;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [products, categoryId, searchQuery, selectedDietary, sortBy]);

  return (
    <div className="space-y-6 pb-20">
      {/* Top Breadcrumb / Navigation Bar */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={() => navigate('/categories')}
          className="p-2 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-[#f1e8d8] transition-colors flex items-center gap-1.5 text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Departments</span>
        </button>

        <div className="text-right">
          <span className="text-xs font-semibold text-stone-500 font-mono">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'} available
          </span>
        </div>
      </div>

      {/* Category Header Banner */}
      {currentCategory && (
        <div className="relative rounded-[28px] overflow-hidden aspect-5/2 sm:aspect-4/1 lg:aspect-5/1 shadow-sm border border-[#e8ded0]">
          <img
            src={currentCategory.imageUrl}
            alt={currentCategory.name}
            className="w-full h-full object-cover filter brightness-[0.72] contrast-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/50 to-transparent flex items-center p-6 sm:p-10">
            <div className="text-white max-w-xl space-y-1.5">
              <span className="text-[10px] font-black uppercase tracking-[0.16em] text-amber-300 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                Authentic Department
              </span>
              <h1 className="text-2xl sm:text-4xl font-black font-serif text-white">{currentCategory.name}</h1>
              <p className="text-xs sm:text-sm text-stone-200 line-clamp-2 max-w-md leading-relaxed">{currentCategory.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* Search & Filter Toolbar */}
      <div className="bg-[#fefdfb] p-3.5 sm:p-4 rounded-2xl border border-[#e8ded0] shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search box within category */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder={`Search within ${currentCategory ? currentCategory.name : 'products'}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-xs sm:text-sm bg-[#f8f4ec] rounded-xl border border-[#e4d8c2] focus:outline-none focus:ring-2 focus:ring-forest-700/20 focus:border-forest-800 focus:bg-white transition-all text-stone-900 font-medium"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 text-xs font-bold"
              >
                Clear
              </button>
            )}
          </div>

          {/* Sort Selector */}
          <div className="relative shrink-0 sm:w-48">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full appearance-none bg-[#f8f4ec] text-stone-800 text-xs font-bold py-2.5 pl-3 pr-8 rounded-xl border border-[#e4d8c2] focus:outline-none focus:ring-2 focus:ring-forest-700/20 cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
          </div>
        </div>

        {/* Dietary Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1 border-t border-[#eee5d4]">
          <span className="text-[11px] font-black text-[#92722a] uppercase tracking-wider shrink-0 mr-1">
            Dietary:
          </span>
          {['all', 'Vegetarian', 'Vegan', 'Gluten-Free'].map((diet) => (
            <button
              key={diet}
              onClick={() => setSelectedDietary(diet)}
              className={`py-1 px-3.5 rounded-full text-xs font-bold shrink-0 transition-all ${
                selectedDietary === diet
                  ? 'bg-forest-900 text-amber-300 shadow-xs'
                  : 'bg-[#f4ede1] text-stone-700 hover:bg-[#ede1ce]'
              }`}
            >
              {diet === 'all' ? 'All Items' : diet}
            </button>
          ))}
        </div>
      </div>

      {/* Multi-column Product Grid: 2 cols on mobile, 3 on tablet, 4 on desktop */}
      {filteredProducts.length === 0 ? (
        <div className="bg-[#fefdfb] rounded-3xl p-12 text-center border border-[#e8ded0] space-y-3 shadow-sm max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full bg-[#f8f3e8] border border-[#e8ded0] flex items-center justify-center mx-auto text-[#92722a]">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="font-bold text-stone-900 text-base font-serif">No grocery products found</h3>
          <p className="text-xs text-stone-500">
            Try adjusting your search terms or dietary filter.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedDietary('all');
            }}
            className="py-2 px-4 rounded-xl bg-forest-900 text-amber-300 font-bold text-xs"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenDetails={(p) => setSelectedProduct(p)}
            />
          ))}
        </div>
      )}

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />
    </div>
  );
};
