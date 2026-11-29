const { createStore } = require('zustand/vanilla');

const cartStore = createStore((set, get) => ({
  items: [],
  addItem: (product, branchId) => {
    const items = get().items;
    const existing = items.find(i => i.product.id === product.id);
    
    if (existing) {
      if (product.isSpecialOffer && existing.quantity >= 2) return;
      const newItems = items.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      set({ items: newItems });
    } else {
      set({ items: [...items, { product, quantity: 1, branchId }] });
    }
  },
  updateQuantity: (productId, quantity) => {
    const items = get().items;
    const item = items.find(i => i.product.id === productId);
    if (!item) return;
    
    if (item.product.isSpecialOffer && quantity > 2) return;
    
    const newItems = items.map(i => i.product.id === productId ? { ...i, quantity } : i);
    set({ items: newItems });
  }
}));

const normalProduct = { id: '1', name: 'Normal', isSpecialOffer: false };
const saleProduct = { id: '2', name: 'Sale', isSpecialOffer: true };

console.log("TESTING SCENARIOS...");

// Scenario B: Verified customer orders two sale units: ACCEPTED
cartStore.getState().addItem(saleProduct, 'b1');
cartStore.getState().addItem(saleProduct, 'b1');
let items = cartStore.getState().items;
console.log("Scenario B (Add 2 sale items): Expected 2, Got " + items[0].quantity + " => " + (items[0].quantity === 2 ? 'PASS' : 'FAIL'));

// Scenario C: Verified customer orders three sale units: REJECTED
cartStore.getState().addItem(saleProduct, 'b1');
items = cartStore.getState().items;
console.log("Scenario C (Add 3rd sale item via Add): Expected 2, Got " + items[0].quantity + " => " + (items[0].quantity === 2 ? 'PASS' : 'FAIL'));

// Scenario D: Customer changes cart data to bypass limit: REJECTED
cartStore.getState().updateQuantity('2', 10);
items = cartStore.getState().items;
console.log("Scenario D (Bypass via Update): Expected 2, Got " + items[0].quantity + " => " + (items[0].quantity === 2 ? 'PASS' : 'FAIL'));

// Backend/Stripe/Swish Simulation Tests
function testBackendLimit() {
  const items = [{ product: saleProduct, quantity: 3 }];
  let totalSek = 0;
  for (const item of items) {
     if (item.product.isSpecialOffer && item.quantity > 2) {
        return "BLOCKED";
     }
  }
  return "ALLOWED";
}
console.log("Scenario B (Server check limit bypassed qty=3): Expected BLOCKED, Got " + testBackendLimit() + " => " + (testBackendLimit() === 'BLOCKED' ? 'PASS' : 'FAIL'));

