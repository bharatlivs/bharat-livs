import { create } from 'zustand';
import { Product } from '../types';
import { DEMO_PRODUCTS } from '../data/demo-products';

interface AdminState {
  products: Product[];
  
  // Actions
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  updateBranchStock: (productId: string, branchId: string, quantity: number) => void;
  toggleStockStatus: (productId: string) => void;
  resetToDefaultDemoData: () => void;
}

const STORAGE_ADMIN_PRODUCTS_KEY = 'bharat_livs_admin_products_v3';

const getInitialProducts = (): Product[] => {
  try {
    const saved = localStorage.getItem(STORAGE_ADMIN_PRODUCTS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0 && parsed[0]?.imageUrl?.startsWith('/images/products')) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Error reading admin products from storage', e);
  }
  return DEMO_PRODUCTS;
};

export const useAdminStore = create<AdminState>((set, get) => ({
  products: getInitialProducts(),

  addProduct: (productData) => {
    const newId = `prod-${Date.now()}`;
    const newProduct: Product = {
      ...productData,
      id: newId,
      isDemo: false // real newly added product
    };
    const updated = [newProduct, ...get().products];
    localStorage.setItem(STORAGE_ADMIN_PRODUCTS_KEY, JSON.stringify(updated));
    set({ products: updated });
  },

  updateProduct: (updatedProduct: Product) => {
    const updated = get().products.map(p => (p.id === updatedProduct.id ? updatedProduct : p));
    localStorage.setItem(STORAGE_ADMIN_PRODUCTS_KEY, JSON.stringify(updated));
    set({ products: updated });
  },

  deleteProduct: (productId: string) => {
    const updated = get().products.filter(p => p.id !== productId);
    localStorage.setItem(STORAGE_ADMIN_PRODUCTS_KEY, JSON.stringify(updated));
    set({ products: updated });
  },

  updateBranchStock: (productId: string, branchId: string, quantity: number) => {
    const updated = get().products.map(p => {
      if (p.id === productId) {
        return {
          ...p,
          stockByBranch: {
            ...p.stockByBranch,
            [branchId]: Math.max(0, quantity)
          },
          inStock: quantity > 0
        };
      }
      return p;
    });
    localStorage.setItem(STORAGE_ADMIN_PRODUCTS_KEY, JSON.stringify(updated));
    set({ products: updated });
  },

  toggleStockStatus: (productId: string) => {
    const updated = get().products.map(p => {
      if (p.id === productId) {
        return { ...p, inStock: !p.inStock };
      }
      return p;
    });
    localStorage.setItem(STORAGE_ADMIN_PRODUCTS_KEY, JSON.stringify(updated));
    set({ products: updated });
  },

  resetToDefaultDemoData: () => {
    localStorage.setItem(STORAGE_ADMIN_PRODUCTS_KEY, JSON.stringify(DEMO_PRODUCTS));
    set({ products: DEMO_PRODUCTS });
  }
}));
