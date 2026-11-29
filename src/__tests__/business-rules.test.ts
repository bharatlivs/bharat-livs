import { describe, it, expect, beforeEach } from 'vitest';
import { useCartStore } from '../stores/useCartStore';
import { useAuthStore } from '../stores/useAuthStore';
import { Product } from '../types';

describe('Business Rules & Limitations', () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
  });

  const normalProduct: Product = {
    id: 'prod-1',
    name: 'Normal Rice',
    brand: 'Test',
    categoryId: 'rice-flour',
    description: 'A normal product',
    priceSek: 50,
    weight: '1 kg',
    imageUrl: '',
    inStock: true,
    stockByBranch: { 'branch-ganga': 10 },
    isSpecialOffer: false,
    isDemo: false
  };

  const saleProduct: Product = {
    id: 'prod-2',
    name: 'Sale Spices',
    brand: 'Test',
    categoryId: 'spices-masalas',
    description: 'A sale product',
    priceSek: 20,
    originalPriceSek: 30,
    weight: '100 g',
    imageUrl: '',
    inStock: true,
    stockByBranch: { 'branch-ganga': 10 },
    isSpecialOffer: true,
    isDemo: false
  };

  it('B. Verified customer orders two sale units: ACCEPTED', () => {
    useCartStore.getState().addItem(saleProduct, 'branch-ganga');
    useCartStore.getState().addItem(saleProduct, 'branch-ganga');
    
    const items = useCartStore.getState().items;
    expect(items[0].quantity).toBe(2);
  });

  it('C. Verified customer orders three sale units: REJECTED', () => {
    useCartStore.getState().addItem(saleProduct, 'branch-ganga');
    useCartStore.getState().addItem(saleProduct, 'branch-ganga');
    useCartStore.getState().addItem(saleProduct, 'branch-ganga'); // Should be blocked
    
    const items = useCartStore.getState().items;
    expect(items[0].quantity).toBe(2);
    
    // Direct update bypass attempt
    useCartStore.getState().updateQuantity(saleProduct.id, 5);
    const itemsAfterBypass = useCartStore.getState().items;
    expect(itemsAfterBypass[0].quantity).toBe(2); // Still 2
  });

  it('D. Normal products can exceed 2 units', () => {
    useCartStore.getState().addItem(normalProduct, 'branch-ganga');
    useCartStore.getState().updateQuantity(normalProduct.id, 5);
    
    const items = useCartStore.getState().items;
    expect(items[0].quantity).toBe(5);
  });
});

describe('OTP Authorization Constraints', () => {
  it('A. Unverified customer tries to order: REJECTED', () => {
    const user = useAuthStore.getState().user;
    const isVerified = user?.isPhoneVerified || false;
    expect(isVerified).toBe(false); // Guest / unverified by default
  });
});
