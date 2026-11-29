import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { 
  Search, 
  X, 
  TrendingUp, 
  ChevronRight, 
  History, 
  Trash2,
  ArrowRight
} from 'lucide-react';
import { useAdminStore } from '../stores/useAdminStore';
import { CATEGORIES } from '../data/demo-products';
import { ProductCard } from '../components/customer/ProductCard';
import { ProductDetailModal } from '../components/customer/ProductDetailModal';
import { Product } from '../types';

const TRENDING_KEYWORDS = [
  'Basmati Rice',
  'Aashirvaad Atta',
  'Amul Desi Ghee',
  'MDH Garam Masala',
  'Haldiram Bhujia',
  'Fresh Paneer',
  'Toor Dal',
  'Mango Pickle'
];

const RECENT_SEARCHES_KEY = 'bharat_livs_recent_searches';

export const SearchScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') || '';

  const { products } = useAdminStore();
  const [query, setQuery] = useState(urlQuery);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Recent searches state
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(RECENT_SEARCHES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sync with URL query parameter
  useEffect(() => {
    if (urlQuery && urlQuery !== query) {
      setQuery(urlQuery);
    }
  }, [urlQuery]);

  const handleQueryChange = (text: string) => {
    setQuery(text);
    if (text.trim()) {
      setSearchParams({ q: text.trim() });
    } else {
      setSearchParams({});
    }
  };

  const handleSelectKeyword = (term: string) => {
    setQuery(term);
    setSearchParams({ q: term });
    const updated = [term, ...recentSearches.filter(t => t.toLowerCase() !== term.toLowerCase())].slice(0, 6);
    setRecentSearches(updated);
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
  };

  const handleClearRecents = () => {
    setRecentSearches([]);
    localStorage.removeItem(RECENT_SEARCHES_KEY);
  };

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    return products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.categoryId.toLowerCase().includes(q)
    );
  }, [products, query]);

  return (
    <div className="space-y-8 pb-16">
      {/* Search Header Input */}
      <div className="max-w-3xl mx-auto">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            autoFocus
            placeholder="Search Basmati, Atta, MDH masalas, Haldiram snacks, Ghee..."
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            className="w-full pl-12 pr-12 py-3.5 sm:py-4 text-sm sm:text-base bg-[#fefdfb] rounded-2xl border border-[#e8ded0] shadow-sm focus:outline-none focus:ring-2 focus:ring-forest-700/20 focus:border-forest-800 font-medium transition-all text-stone-900 placeholder-stone-400"
          />
          {query && (
            <button
              onClick={() => handleQueryChange('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-600 rounded-lg"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* When no query is typed: Show Recent, Trending & Category Shortcuts */}
      {!query.trim() ? (
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Recent searches if any */}
          {recentSearches.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#92722a] font-black uppercase tracking-wider">
                <div className="flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5 text-[#92722a]" />
                  <span>Recent Searches</span>
                </div>
                <button
                  onClick={handleClearRecents}
                  className="text-stone-400 hover:text-rose-600 flex items-center gap-1 text-[11px] font-semibold transition-colors"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {recentSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => handleSelectKeyword(term)}
                    className="py-1.5 px-3.5 rounded-xl bg-[#fefdfb] border border-[#e8ded0] text-xs font-semibold text-stone-800 hover:border-forest-700 hover:text-forest-900 transition-colors shadow-2xs"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Trending Searches */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#92722a]">
              <TrendingUp className="w-4 h-4 text-forest-800" />
              <span>Trending Indian Groceries</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {TRENDING_KEYWORDS.map((item) => (
                <button
                  key={item}
                  onClick={() => handleSelectKeyword(item)}
                  className="py-1.5 px-3.5 rounded-xl bg-[#fefdfb] border border-[#e8ded0] text-xs font-bold text-stone-800 hover:bg-forest-900 hover:text-amber-300 transition-colors shadow-2xs"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Department Shortcuts */}
          <div className="space-y-3">
            <div className="text-xs font-black uppercase tracking-wider text-[#92722a]">
              Popular Aisles
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <div
                  key={cat.id}
                  onClick={() => navigate(`/category/${cat.id}`)}
                  className="p-3 bg-[#fefdfb] rounded-2xl border border-[#e8ded0] hover:border-forest-700/50 hover:shadow-subtle flex items-center justify-between cursor-pointer group transition-all"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={cat.imageUrl}
                      alt={cat.name}
                      className="w-10 h-10 rounded-xl object-cover bg-stone-100"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-stone-900 group-hover:text-forest-800 transition-colors truncate font-serif">
                        {cat.name}
                      </h4>
                      <span className="text-[10px] text-stone-400 font-medium">{cat.swedishName}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-forest-800 group-hover:translate-x-0.5 transition-all" />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Search results */
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span>
              Showing {searchResults.length} {searchResults.length === 1 ? 'product' : 'products'} matching <strong className="text-stone-900 font-bold">"{query}"</strong>
            </span>
          </div>

          {searchResults.length === 0 ? (
            <div className="max-w-md mx-auto bg-[#fefdfb] rounded-3xl p-10 text-center border border-[#e8ded0] space-y-3 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-[#f8f3e8] border border-[#e8ded0] flex items-center justify-center mx-auto text-[#92722a]">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-stone-900 text-base font-serif">No grocery products matched</h3>
              <p className="text-xs text-stone-500">
                Try searching for a broader term like "Rice", "Atta", "Ghee", or browse our grocery aisles.
              </p>
              <button
                onClick={() => navigate('/categories')}
                className="py-2.5 px-5 bg-forest-900 hover:bg-forest-800 text-amber-300 font-bold text-xs rounded-xl shadow-xs transition-all inline-flex items-center gap-1.5"
              >
                <span>Browse All Aisles</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
              {searchResults.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenDetails={(p) => setSelectedProduct(p)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Product Details Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />
    </div>
  );
};
