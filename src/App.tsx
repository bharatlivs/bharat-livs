import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { Splash } from './screens/Splash';
import { BranchSelect } from './screens/BranchSelect';
import { Home } from './screens/Home';
import { CategoriesScreen } from './screens/CategoriesScreen';
import { ProductListScreen } from './screens/ProductListScreen';
import { SearchScreen } from './screens/SearchScreen';
import { CartScreen } from './screens/CartScreen';
import { CheckoutScreen } from './screens/CheckoutScreen';
import { OrdersScreen } from './screens/OrdersScreen';
import { OrderDetailScreen } from './screens/OrderDetailScreen';
import { AccountScreen } from './screens/AccountScreen';
import { ProductDetailScreen } from './screens/ProductDetailScreen';
import { LoginScreen } from './screens/LoginScreen';
import { AdminDashboard } from './admin/AdminDashboard';
import { useAuthStore } from './stores/useAuthStore';

const AdminDisabled: React.FC = () => (
  <div className="min-h-screen bg-[#022c22] flex items-center justify-center p-6 text-center">
    <div className="max-w-md space-y-4">
      <div className="w-16 h-16 rounded-full bg-forest-900 flex items-center justify-center mx-auto text-amber-300 border border-forest-800">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      </div>
      <h1 className="text-2xl font-black font-serif text-white tracking-tight">Admin Access Disabled</h1>
      <p className="text-stone-300 text-sm leading-relaxed">
        Public access to the administrative console has been disabled. Administrative access requires secure backend authentication and staff authorization.
      </p>
      <a href="/" className="inline-block mt-4 py-2.5 px-6 bg-[#c59b27] hover:bg-[#d8ab32] text-stone-950 font-black text-xs rounded-xl shadow-sm transition-all">
        Return to Storefront
      </a>
    </div>
  </div>
);

const AdminProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuthStore();
  
  if (user?.role === 'admin') {
    return <>{children}</>;
  }

  return <AdminDisabled />;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Splash screen */}
        <Route path="/" element={<Splash />} />

        {/* Branch Selection screen */}
        <Route path="/branch" element={<BranchSelect />} />

        {/* Customer Authentication screen */}
        <Route path="/login" element={<LoginScreen />} />

        {/* Admin Dashboard */}
        <Route 
          path="/admin" 
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          } 
        />

        {/* Customer storefront with AppShell (Navbar + BottomNav) */}
        <Route element={<AppShell />}>
          <Route path="/home" element={<Home />} />
          <Route path="/categories" element={<CategoriesScreen />} />
          <Route path="/category/:categoryId" element={<ProductListScreen />} />
          <Route path="/products" element={<ProductListScreen />} />
          <Route path="/product/:productId" element={<ProductDetailScreen />} />
          <Route path="/search" element={<SearchScreen />} />
          <Route path="/cart" element={<CartScreen />} />
          <Route path="/checkout" element={<CheckoutScreen />} />
          <Route path="/order-confirmation/:orderId" element={<OrderDetailScreen />} />
          <Route path="/orders" element={<OrdersScreen />} />
          <Route path="/orders/:orderId" element={<OrderDetailScreen />} />
          <Route path="/account" element={<AccountScreen />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
