import { create } from 'zustand';
import { Product } from '../types';
import { supabase } from '../config/supabase';

interface AdminState {
  products: Product[];
  isLoading: boolean;
  fetchProducts: () => Promise<void>;
  addProduct: (product: Omit<Product, 'id' | 'isDemo'>) => Promise<void>;
  updateProduct: (product: Product) => Promise<void>;
  updateBranchStock: (productId: string, branchId: string, quantity: number) => Promise<void>;
  deleteProduct: (id: string) => void;
  toggleStockStatus: (id: string) => void;
  resetToDefaultDemoData: () => void;
}

export const useAdminStore = create<AdminState>((set, get) => ({
  products: [],
  isLoading: false,

  fetchProducts: async () => {
    set({ isLoading: true });
    try {
      const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      
      const formattedProducts: Product[] = (data || []).map(p => ({
        id: p.id,
        name: p.name,
        brand: p.brand || '',
        categoryId: p.category_id,
        description: p.description || '',
        priceSek: Number(p.price_sek),
        originalPriceSek: p.original_price_sek ? Number(p.original_price_sek) : undefined,
        weight: p.weight || '',
        imageUrl: p.image_url || '',
        inStock: p.in_stock,
        stockByBranch: {}, // We will ignore branch stock for this quick sync
        isFeatured: p.is_featured,
        isBestSeller: p.is_best_seller,
        isSpecialOffer: p.is_special_offer,
        isDemo: false
      }));
      
      set({ products: formattedProducts });
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  addProduct: async (productData) => {
    const newId = `prod-${Date.now()}`;
    
    const { error } = await supabase.from('products').insert({
      id: newId,
      name: productData.name,
      brand: productData.brand,
      category_id: productData.categoryId,
      description: productData.description,
      price_sek: productData.priceSek,
      original_price_sek: productData.originalPriceSek,
      weight: productData.weight,
      image_url: productData.imageUrl,
      in_stock: productData.inStock,
      is_featured: productData.isFeatured,
      is_best_seller: productData.isBestSeller,
      is_special_offer: productData.isSpecialOffer
    });

    if (error) {
       console.error("Error adding product:", error);
       alert("Failed to save product to database.");
       return;
    }
    
    await get().fetchProducts();
  },

  updateProduct: async (updatedProduct) => {
    const { error } = await supabase.from('products').update({
      name: updatedProduct.name,
      brand: updatedProduct.brand,
      category_id: updatedProduct.categoryId,
      description: updatedProduct.description,
      price_sek: updatedProduct.priceSek,
      original_price_sek: updatedProduct.originalPriceSek || null,
      weight: updatedProduct.weight,
      image_url: updatedProduct.imageUrl,
      in_stock: updatedProduct.inStock,
      is_featured: updatedProduct.isFeatured,
      is_best_seller: updatedProduct.isBestSeller,
      is_special_offer: updatedProduct.isSpecialOffer
    }).eq('id', updatedProduct.id);
    
    if (error) {
       console.error("Error updating product:", error);
       alert("Failed to update product in database.");
       return;
    }
    
    await get().fetchProducts();
  },

  deleteProduct: () => console.log('deleteProduct disabled'),
  toggleStockStatus: () => console.log('toggleStockStatus disabled'),
  resetToDefaultDemoData: () => console.log('reset disabled'),
  updateBranchStock: async () => {
     // Simplified for now
     await get().fetchProducts();
  }
}));
