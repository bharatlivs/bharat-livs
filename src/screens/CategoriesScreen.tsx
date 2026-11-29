import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, LayoutGrid } from 'lucide-react';
import { CATEGORIES } from '../stores/categories';
import { useAdminStore } from '../stores/useAdminStore';

export const CategoriesScreen: React.FC = () => {
  const navigate = useNavigate();
  const { products } = useAdminStore();

  // Tier 1: Two Anchor Aisles (Rice & Flour, Spices & Masalas)
  const anchorIds = ['rice-flour', 'spices-masalas'];
  const anchorCategories = CATEGORIES.filter(c => anchorIds.includes(c.id));

  // Tier 2: Three Featured Staple Aisles (Lentils & Beans, Snacks & Sweets, Dairy & Paneer)
  const featuredIds = ['lentils-beans', 'snacks-sweets', 'dairy-paneer'];
  const featuredCategories = CATEGORIES.filter(c => featuredIds.includes(c.id));

  // Tier 3: Remaining 7 Specialty Aisles
  const standardCategories = CATEGORIES.filter(c => !anchorIds.includes(c.id) && !featuredIds.includes(c.id));

  return (
    <div className="space-y-12 pb-20">
      
      {/* 1. EDITORIAL HEADER BANNER */}
      <div className="space-y-3 border-b border-[#e8ded0] pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4ede1] border border-[#e2d6c1] text-[10px] sm:text-[11px] font-black uppercase tracking-[0.14em] text-[#8a681c] max-w-full truncate">
          <Sparkles className="w-3.5 h-3.5 text-[#c59b27] shrink-0" />
          <span className="truncate">The Indian Pantry • 12 Verified Departments</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black font-serif tracking-tight text-stone-950 leading-tight">
          Explore Grocery Aisles
        </h1>

        <p className="text-xs sm:text-sm text-stone-600 max-w-2xl leading-relaxed">
          From aged Himalayan Basmati rice and stone-ground atta to whole aromatic spices, namkeens, and ayurvedic wellness—every department is stocked with authentic brands available across Sweden.
        </p>
      </div>

      {/* 2. TIER 1: TWO ANCHOR AISLES (Large Panoramic Cards) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-black text-stone-950 font-serif tracking-tight">
            Essential Kitchen Anchors
          </h2>
          <span className="text-xs text-stone-400 font-medium">Daily Indian Foundations</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {anchorCategories.map((category: any) => {
            const actualCount = products.filter(p => p.categoryId === category.id).length;

            return (
              <div
                key={category.id}
                onClick={() => navigate(`/category/${category.id}`)}
                className="group relative rounded-[32px] overflow-hidden shadow-subtle hover:shadow-card-hover border border-[#e8ded0] cursor-pointer flex flex-col justify-between p-6 sm:p-8 h-[340px] sm:h-[380px]"
              >
                {/* Visual-Dominant Full-Bleed Photograph */}
                <img
                  src={category.imageUrl}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover filter brightness-[0.82] contrast-[1.04] group-hover:scale-108 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-950/45 to-transparent pointer-events-none" />

                {/* Top Badge */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="bg-forest-950/80 backdrop-blur-md text-amber-300 text-[10px] font-black uppercase tracking-[0.16em] px-3 py-1.5 rounded-full border border-amber-300/20">
                    Anchor Aisle
                  </span>
                  <span className="bg-black/60 backdrop-blur-md text-white font-mono text-xs font-bold px-3 py-1 rounded-full border border-white/10">
                    {actualCount} Products
                  </span>
                </div>

                {/* Bottom Editorial Content */}
                <div className="relative z-10 text-white space-y-2">
                  <h3 className="font-black text-2xl sm:text-3xl font-serif text-white group-hover:text-amber-300 transition-colors leading-tight">
                    {category.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-200 line-clamp-2 max-w-lg leading-relaxed font-normal">
                    {category.description}
                  </p>
                  <div className="pt-2 flex items-center gap-2 text-xs font-black text-amber-300 tracking-wide uppercase">
                    <span>Shop Department</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. TIER 2: THREE FEATURED STAPLE AISLES */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-black text-stone-950 font-serif tracking-tight">
            Popular Staple Aisles
          </h2>
          <span className="text-xs text-stone-400 font-medium">Pulses, Savouries & Dairy</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredCategories.map((category: any) => {
            const actualCount = products.filter(p => p.categoryId === category.id).length;

            return (
              <div
                key={category.id}
                onClick={() => navigate(`/category/${category.id}`)}
                className="group relative rounded-[28px] overflow-hidden shadow-subtle hover:shadow-card-hover border border-[#e8ded0] cursor-pointer flex flex-col justify-between p-6 h-[300px] sm:h-[340px]"
              >
                {/* Visual-Dominant Full-Bleed Photograph */}
                <img
                  src={category.imageUrl}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover filter brightness-[0.82] contrast-[1.04] group-hover:scale-108 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-950/40 to-transparent pointer-events-none" />

                {/* Top Badge */}
                <div className="relative z-10 flex items-center justify-end">
                  <span className="bg-black/60 backdrop-blur-md text-white font-mono text-xs font-bold px-3 py-1 rounded-full border border-white/10">
                    {actualCount} Products
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="relative z-10 text-white space-y-1.5">
                  <h3 className="font-black text-xl sm:text-2xl font-serif text-white group-hover:text-amber-300 transition-colors leading-tight">
                    {category.name}
                  </h3>
                  <p className="text-xs text-stone-200 line-clamp-2 leading-relaxed font-normal">
                    {category.description}
                  </p>
                  <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-amber-300">
                    <span>Explore Aisle</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. TIER 3: SEVEN SPECIALTY AISLES (Dominant Photography Grid) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-t border-[#e8ded0] pt-6">
          <div className="flex items-center gap-2">
            <LayoutGrid className="w-4 h-4 text-forest-800" />
            <h2 className="text-lg sm:text-xl font-black text-stone-950 font-serif tracking-tight">
              Speciality Grocery Departments
            </h2>
          </div>
          <span className="text-xs text-stone-400 font-medium">Pickles, Beverages, Oils & Pooja</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {standardCategories.map((category: any) => {
            const actualCount = products.filter(p => p.categoryId === category.id).length;

            return (
              <div
                key={category.id}
                onClick={() => navigate(`/category/${category.id}`)}
                className="group relative rounded-[24px] overflow-hidden shadow-subtle hover:shadow-card-hover border border-[#e8ded0] cursor-pointer flex flex-col justify-between p-4 sm:p-5 h-[240px] sm:h-[270px]"
              >
                {/* Visual-Dominant Full-Bleed Photograph */}
                <img
                  src={category.imageUrl}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover filter brightness-[0.82] contrast-[1.04] group-hover:scale-108 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-950/35 to-transparent pointer-events-none" />

                {/* Top Count Badge */}
                <div className="relative z-10 flex items-center justify-end">
                  <span className="bg-black/60 backdrop-blur-md text-white font-mono text-[11px] font-bold px-2 py-0.5 rounded-full border border-white/10">
                    {actualCount} items
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="relative z-10 text-white space-y-1">
                  <h3 className="font-bold text-base sm:text-lg font-serif text-white group-hover:text-amber-300 transition-colors leading-snug">
                    {category.name}
                  </h3>
                  <div className="pt-1 flex items-center gap-1 text-[11px] font-bold text-amber-300">
                    <span>Shop aisle</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
