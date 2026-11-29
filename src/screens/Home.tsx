import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MapPin, 
  Sparkles, 
  ArrowRight, 
  TrendingUp, 
  Flame, 
  ChevronRight, 
  ShoppingBag,
  Store,
  Truck,
  CheckCircle2,
  Award
} from 'lucide-react';
import { useAppStore } from '../stores/useAppStore';
import { useAdminStore } from '../stores/useAdminStore';
import { ProductCard } from '../components/customer/ProductCard';
import { ProductDetailModal } from '../components/customer/ProductDetailModal';
import { Product } from '../types';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { getSelectedBranch } = useAppStore();
  const { products } = useAdminStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const currentBranch = getSelectedBranch();

  // Curated product segments
  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 8);
  const specialOffers = products.filter(p => p.isSpecialOffer || (p.originalPriceSek && p.originalPriceSek > p.priceSek)).slice(0, 8);
  const freshAndDairy = products.filter(p => p.categoryId === 'fruits-vegetables' || p.categoryId === 'dairy-paneer').slice(0, 8);
  const snacksAndDrinks = products.filter(p => p.categoryId === 'snacks-sweets' || p.categoryId === 'beverages').slice(0, 8);

  return (
    <div className="space-y-16 pb-20">
      
      {/* 1. ASYMMETRICAL EDITORIAL HERO COMPOSITION */}
      <section className="relative pt-2 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Editorial Typography & Actions (7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Top Champagne Gold Kicker */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#f4ede1] border border-[#e2d6c1] shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#c59b27] animate-pulse" />
              <span className="text-[11px] font-black uppercase tracking-[0.16em] text-[#8a681c]">
                Sweden's Premier Indian Supermarket
              </span>
            </div>

            {/* High-Impact Display Headline */}
            <div className="space-y-3">
              <h1 className="text-2xl sm:text-4xl lg:text-6xl font-black font-serif tracking-tight text-stone-950 leading-[1.1]">
                The authentic flavours of India, <br />
                <span className="italic font-serif font-normal text-forest-800">
                  delivered to your table.
                </span>
              </h1>
              
              <p className="text-xs sm:text-sm lg:text-base text-stone-600 leading-relaxed font-normal max-w-xl">
                Aged Himalayan Basmati, stone-ground Sharbati atta, pure desi cow ghee, and fragrant regional spices—hand-selected and fulfilled directly from our physical stores in Solna, Södertälje, and Järfälla.
              </p>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => navigate('/categories')}
                className="py-4 px-8 bg-forest-900 hover:bg-forest-800 text-amber-300 font-black text-xs sm:text-sm rounded-2xl shadow-md hover:shadow-lg transition-all active:scale-[0.98] inline-flex items-center gap-2.5 border border-forest-800"
              >
                <ShoppingBag className="w-4 h-4 text-amber-300" />
                <span>Explore All Departments</span>
                <ArrowRight className="w-4 h-4 text-amber-300" />
              </button>

              <button
                onClick={() => navigate('/branch')}
                className="py-4 px-6 bg-[#f4ede1] hover:bg-[#ebe1cf] text-stone-900 font-bold text-xs sm:text-sm rounded-2xl transition-all border border-[#dfd2bd] inline-flex items-center gap-2 shadow-2xs"
              >
                <MapPin className="w-4 h-4 text-forest-800" />
                <span>Store: {currentBranch.city}</span>
              </button>
            </div>

            {/* Three Editorial Trust Metrics */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-[#e8ded0]">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-emerald-50 text-forest-800 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-forest-800" />
                </div>
                <div className="text-xs">
                  <p className="font-bold text-stone-900">Direct Store Dispatch</p>
                  <p className="text-[11px] text-stone-500">From our physical aisles</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-800 flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4 text-[#c59b27]" />
                </div>
                <div className="text-xs">
                  <p className="font-bold text-stone-900">100% Authentic Brands</p>
                  <p className="text-[11px] text-stone-500">Genuine packaging</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-sky-50 text-sky-800 flex items-center justify-center shrink-0">
                  <Truck className="w-4 h-4 text-sky-700" />
                </div>
                <div className="text-xs">
                  <p className="font-bold text-stone-900">Stockholm Express</p>
                  <p className="text-[11px] text-stone-500">Fast home delivery</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: LAYERED ASYMMETRICAL PHOTOGRAPHY MONTAGE (5 Columns) */}
          <div className="lg:col-span-5 relative">
            
            {/* Primary Foreground Image: Fresh Grocery Courier Bag */}
            <div className="relative aspect-4/3 sm:aspect-5/4 lg:aspect-4/5 rounded-[32px] overflow-hidden shadow-2xl border-2 border-[#e8ded0] bg-stone-100">
              <img
                src="/images/hero/grocery-bag-delivery.jpg"
                alt="Fresh groceries packed in premium delivery bag"
                className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.04] hover:scale-103 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

              {/* Bottom Subtle Overlay Caption */}
              <div className="absolute bottom-3 inset-x-4 text-white text-xs">
                <p className="font-bold font-serif text-sm">Freshly Packed Grocery Bags</p>
                <p className="text-[11px] text-stone-200">Handled with care from store shelf to your doorstep</p>
              </div>
            </div>

            {/* Overlapping Floating Secondary Layer (Top Right Badge) */}
            <div className="absolute -top-3 -right-2 sm:-right-4 bg-[#c59b27] text-stone-950 font-black text-xs px-4 py-2 rounded-2xl shadow-lg border border-[#e6bd48] flex items-center gap-1.5 rotate-1">
              <Sparkles className="w-3.5 h-3.5 text-stone-950" />
              <span>60+ Authentic Staples</span>
            </div>

            {/* Overlapping Floating Tertiary Layer (Bottom Left Store Status) */}
            <div className="absolute -bottom-5 -left-2 sm:-left-6 bg-[#fefdfb]/95 backdrop-blur-md rounded-2xl border border-[#e8ded0] p-3.5 shadow-xl flex items-center gap-3 max-w-[280px]">
              <div className="w-10 h-10 rounded-xl bg-forest-900 text-amber-300 flex items-center justify-center shrink-0 border border-forest-800 shadow-xs">
                <Store className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <p className="text-xs font-bold text-stone-900 font-serif truncate">{currentBranch.name}</p>
                </div>
                <p className="text-[10px] text-stone-500 truncate mt-0.5">{currentBranch.address || currentBranch.city}</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. VERIFIED STORE FULFILLMENT BANNER */}
      <section className="bg-[#fefdfa] rounded-[28px] border border-[#e8ded0] p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-forest-900 text-amber-300 flex items-center justify-center shrink-0 border border-forest-800 shadow-xs">
            <Store className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-stone-900 text-base font-serif">{currentBranch.name}</h2>
              <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                Active Store
              </span>
            </div>
            <p className="text-xs text-stone-500 mt-0.5">
              {currentBranch.address ? `${currentBranch.address}, ${currentBranch.postalCode || ''} ${currentBranch.city}` : `${currentBranch.city}, Sweden`} • Tel: <span className="font-mono text-stone-700 font-bold">{currentBranch.phone || '+46 76 600 00 44'}</span>
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate('/branch')}
          className="text-xs font-bold text-forest-900 hover:text-forest-700 bg-[#f4ede1] hover:bg-[#ede3d4] px-4 py-2.5 rounded-xl transition-all border border-[#dfd5c4] shrink-0"
        >
          Switch Branch
        </button>
      </section>

      {/* 3. TODAY'S OFFERS & SALE SHOWCASE */}
      {specialOffers.length > 0 && (
        <section className="bg-rose-50/50 rounded-[32px] border border-rose-100 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:flex-row sm:items-center justify-between gap-4 border-b border-rose-200 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-rose-950 font-serif tracking-tight leading-none">
                  Today's Special Offers
                </h2>
                <p className="text-xs text-rose-700 mt-1 font-medium">Limited offer: Maximum 2 units per customer on sale items</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {specialOffers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenDetails={setSelectedProduct}
              />
            ))}
          </div>
        </section>
      )}

      {/* 4. EDITORIAL PROMOTIONAL MAGAZINE SPREADS (2 Cards) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Promo A: The Royal Biryani Collection */}
        <div 
          onClick={() => navigate('/category/rice-flour')}
          className="group relative rounded-[28px] overflow-hidden shadow-subtle hover:shadow-card-hover border border-[#e8ded0] h-[260px] sm:h-[280px] cursor-pointer flex flex-col justify-end p-6 sm:p-8"
        >
          <img
            src="/images/categories/rice-flour.jpg"
            alt="Basmati rice and authentic spices"
            className="absolute inset-0 w-full h-full object-cover filter brightness-[0.8] group-hover:scale-106 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent pointer-events-none" />

          <div className="relative z-10 text-white space-y-1.5">
            <span className="text-[10px] uppercase font-black tracking-[0.16em] text-amber-300">
              Pantry Essential
            </span>
            <h3 className="text-xl sm:text-2xl font-black font-serif leading-tight text-white group-hover:text-amber-300 transition-colors">
              The Royal Basmati & Atta Aisle
            </h3>
            <p className="text-xs text-stone-200 line-clamp-2 max-w-sm">
              India Gate Feast Rozzana 5kg, Aashirvaad Superior MP Atta, and Daawat Traditional Basmati.
            </p>
            <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-amber-300">
              <span>Shop Grains & Flours</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>

        {/* Promo B: Authentic Spices & Masalas */}
        <div 
          onClick={() => navigate('/category/spices-masalas')}
          className="group relative rounded-[28px] overflow-hidden shadow-subtle hover:shadow-card-hover border border-[#e8ded0] h-[260px] sm:h-[280px] cursor-pointer flex flex-col justify-end p-6 sm:p-8"
        >
          <img
            src="/images/categories/spices-masalas.jpg"
            alt="Authentic Indian whole spices and ground masalas"
            className="absolute inset-0 w-full h-full object-cover filter brightness-[0.8] group-hover:scale-106 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent pointer-events-none" />

          <div className="relative z-10 text-white space-y-1.5">
            <span className="text-[10px] uppercase font-black tracking-[0.16em] text-amber-300">
              Aromatic Spices
            </span>
            <h3 className="text-xl sm:text-2xl font-black font-serif leading-tight text-white group-hover:text-amber-300 transition-colors">
              Pure Indian Spices & Regional Blends
            </h3>
            <p className="text-xs text-stone-200 line-clamp-2 max-w-sm">
              MDH Deggi Mirch, Everest Turmeric, Shan Biryani mix, and whole aromatic green cardamom.
            </p>
            <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-amber-300">
              <span>Explore Spice Aisle</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>

      </section>

      {/* 4. BEST SELLERS SHOWCASE */}
      <section className="space-y-5">
        <div className="flex items-center justify-between border-b border-[#e8ded0] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#f4ede1] text-[#8a681c] flex items-center justify-center font-bold">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-stone-950 font-serif tracking-tight">
                Most Popular Indian Groceries
              </h2>
              <p className="text-xs text-stone-500">Everyday staples ordered weekly by families across Sweden</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenDetails={setSelectedProduct}
            />
          ))}
        </div>
      </section>

      {/* 5. PROMOTIONAL SPECIAL OFFERS */}
      <section className="space-y-5">
        <div className="flex items-center justify-between border-b border-[#e8ded0] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-800 flex items-center justify-center font-bold">
              <Flame className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-stone-950 font-serif tracking-tight">
                Special Value Offers
              </h2>
              <p className="text-xs text-stone-500">Curated promotional bundle savings in Swedish Kronor</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {specialOffers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenDetails={setSelectedProduct}
            />
          ))}
        </div>
      </section>

      {/* 6. FRESH PRODUCE & INDIAN DAIRY */}
      <section className="space-y-5">
        <div className="flex items-center justify-between border-b border-[#e8ded0] pb-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-stone-950 font-serif tracking-tight">
              Fresh Produce & Authentic Dairy
            </h2>
            <p className="text-xs text-stone-500">Fresh Bhindi, Methi, Alfonso Mangoes, Amul Malai Paneer & Butter</p>
          </div>
          <button
            onClick={() => navigate('/category/dairy-paneer')}
            className="text-xs font-bold text-forest-800 hover:text-forest-900 flex items-center gap-1 group"
          >
            <span>View Dairy</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {freshAndDairy.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenDetails={setSelectedProduct}
            />
          ))}
        </div>
      </section>

      {/* 7. SNACKS, SWEETS & CHAI */}
      <section className="space-y-5">
        <div className="flex items-center justify-between border-b border-[#e8ded0] pb-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-stone-950 font-serif tracking-tight">
              Snacks, Sweets & Chai Time
            </h2>
            <p className="text-xs text-stone-500">Haldiram bhujia, Gulab Jamun, Wagh Bakri CTC tea & Parle-G</p>
          </div>
          <button
            onClick={() => navigate('/category/snacks-sweets')}
            className="text-xs font-bold text-forest-800 hover:text-forest-900 flex items-center gap-1 group"
          >
            <span>View All Snacks</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {snacksAndDrinks.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenDetails={setSelectedProduct}
            />
          ))}
        </div>
      </section>

      {/* Modal for Product Details */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

    </div>
  );
};
