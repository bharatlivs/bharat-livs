import { create } from 'zustand';
import { Branch, CartItem, Product } from '../types';
import { useAppStore } from './useAppStore';

interface CartState {
  items: CartItem[];
  cartBranchId: string | null;
  pendingBranchSwitch: Branch | null;
  isCartDrawerOpen: boolean;

  // Actions
  addItem: (product: Product, branchId: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setCartDrawerOpen: (open: boolean) => void;
  
  // Branch change with warning logic
  requestBranchSwitch: (targetBranch: Branch) => boolean; // returns true if switched directly, false if needs confirmation
  confirmBranchSwitch: () => void;
  cancelBranchSwitch: () => void;
  revalidateCartForBranch: (targetBranchId: string) => void;

  // Computed getters
  getItemQuantity: (productId: string) => number;
  getSubtotal: () => number;
  getTotalItemsCount: () => number;
}

const STORAGE_CART_KEY = 'bharat_livs_cart_items_v2';
const STORAGE_CART_BRANCH_KEY = 'bharat_livs_cart_branch_v2';

const getInitialCartItems = (): CartItem[] => {
  try {
    const saved = localStorage.getItem(STORAGE_CART_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.warn('Error reading cart from storage', e);
  }
  return [];
};

const getInitialCartBranch = (): string | null => {
  try {
    return localStorage.getItem(STORAGE_CART_BRANCH_KEY);
  } catch (e) {
    return null;
  }
};

export const useCartStore = create<CartState>((set, get) => ({
  items: getInitialCartItems(),
  cartBranchId: getInitialCartBranch(),
  pendingBranchSwitch: null,
  isCartDrawerOpen: false,

  setCartDrawerOpen: (open: boolean) => set({ isCartDrawerOpen: open }),

  addItem: (product: Product, branchId: string) => {
    const { items, cartBranchId } = get();

    // Verify branch is active
    const selectedBranch = useAppStore.getState().branches.find(b => b.id === branchId);
    if (selectedBranch && !selectedBranch.isActive) {
      alert('This store branch is currently inactive and not accepting orders.');
      return;
    }

    // Strict cross-branch isolation:
    // If cart has items from a different branch, do not allow adding without switching
    if (items.length > 0 && cartBranchId && cartBranchId !== branchId) {
      console.warn('Cannot mix items from different branches in the same cart');
      return;
    }

    const existingIndex = items.findIndex(item => item.product.id === product.id);
    let newItems: CartItem[];

    if (existingIndex > -1) {
      const existingItem = items[existingIndex];
      // BUSINESS RULE: Sale products limited to 2 units per order.
      if (product.isSpecialOffer && existingItem.quantity >= 2) {
        return;
      }
      
      newItems = items.map((item, idx) =>
        idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      newItems = [...items, { product, quantity: 1, branchId }];
    }

    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(newItems));
    localStorage.setItem(STORAGE_CART_BRANCH_KEY, branchId);
    set({ items: newItems, cartBranchId: branchId });
  },

  removeItem: (productId: string) => {
    const { items } = get();
    const newItems = items.filter(item => item.product.id !== productId);
    const newBranchId = newItems.length === 0 ? null : get().cartBranchId;

    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(newItems));
    if (newItems.length === 0) {
      localStorage.removeItem(STORAGE_CART_BRANCH_KEY);
    }
    set({ items: newItems, cartBranchId: newBranchId });
  },

  updateQuantity: (productId: string, quantity: number) => {
    const { items } = get();
    const itemIndex = items.findIndex(i => i.product.id === productId);
    
    if (itemIndex === -1) return;
    const product = items[itemIndex].product;
    
    // BUSINESS RULE: Sale products limited to 2 units per order.
    if (product.isSpecialOffer && quantity > 2) {
       return;
    }

    if (quantity <= 0) {
      get().removeItem(productId);
      return;
    }

    const newItems = items.map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    );

    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(newItems));
    set({ items: newItems });
  },

  clearCart: () => {
    localStorage.removeItem(STORAGE_CART_KEY);
    localStorage.removeItem(STORAGE_CART_BRANCH_KEY);
    set({ items: [], cartBranchId: null });
  },

  requestBranchSwitch: (targetBranch: Branch) => {
    // 1. Inactive branch check
    if (!targetBranch.isActive) {
      alert(`"${targetBranch.name}" is currently inactive. Please choose an active branch.`);
      return false;
    }

    const { items, cartBranchId } = get();

    // 2. If current cart is empty or already in the target branch, switch directly
    if (items.length === 0 || cartBranchId === targetBranch.id) {
      useAppStore.getState().setSelectedBranch(targetBranch.id);
      set({ cartBranchId: targetBranch.id, pendingBranchSwitch: null });
      return true;
    }

    // 3. Cart contains products from another branch: warn the customer
    set({ pendingBranchSwitch: targetBranch });
    return false;
  },

  confirmBranchSwitch: () => {
    const { pendingBranchSwitch } = get();
    if (!pendingBranchSwitch) return;

    // Clear cart and switch branch
    localStorage.removeItem(STORAGE_CART_KEY);
    localStorage.setItem(STORAGE_CART_BRANCH_KEY, pendingBranchSwitch.id);
    useAppStore.getState().setSelectedBranch(pendingBranchSwitch.id);

    set({
      items: [],
      cartBranchId: pendingBranchSwitch.id,
      pendingBranchSwitch: null
    });
  },

  cancelBranchSwitch: () => {
    set({ pendingBranchSwitch: null });
  },

  revalidateCartForBranch: (targetBranchId: string) => {
    const { items } = get();
    if (items.length === 0) return;

    // Revalidate each item against the target branch stock
    const revalidatedItems = items.map(item => {
      const branchStock = item.product.stockByBranch?.[targetBranchId] ?? (item.product.inStock ? 10 : 0);
      return {
        ...item,
        branchId: targetBranchId,
        quantity: Math.min(item.quantity, Math.max(0, branchStock))
      };
    }).filter(item => item.quantity > 0);

    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(revalidatedItems));
    set({ items: revalidatedItems, cartBranchId: targetBranchId });
  },

  getItemQuantity: (productId: string) => {
    const { items } = get();
    const item = items.find(i => i.product.id === productId);
    return item ? item.quantity : 0;
  },

  getSubtotal: () => {
    const { items } = get();
    return items.reduce((sum, item) => sum + item.product.priceSek * item.quantity, 0);
  },

  getTotalItemsCount: () => {
    const { items } = get();
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }
}));
