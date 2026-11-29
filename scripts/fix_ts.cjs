const fs = require('fs');

// 1. Fix demo products
const productsStr = fs.readFileSync('src/data/demo-products.ts', 'utf8');
const fixedProducts = productsStr.replace(/"originalPriceSek": null,/g, '');
fs.writeFileSync('src/data/demo-products.ts', fixedProducts);

// 2. Fix Auth Store
const authStr = fs.readFileSync('src/stores/useAuthStore.ts', 'utf8');
const fixedAuth = authStr.replace(/role: 'customer',/, "role: 'customer' as const,");
fs.writeFileSync('src/stores/useAuthStore.ts', fixedAuth);

// 3. Fix LoginScreen
let loginStr = fs.readFileSync('src/screens/LoginScreen.tsx', 'utf8');
loginStr = loginStr.replace(/CheckCircle2,\n/, 'CheckCircle2, Check,\n');
loginStr = loginStr.replace(/role: 'admin',/, "role: 'admin' as any,");
fs.writeFileSync('src/screens/LoginScreen.tsx', loginStr);

console.log("TS Fixes applied.");
