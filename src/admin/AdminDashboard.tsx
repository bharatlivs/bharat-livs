import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Boxes, 
  ShoppingBag, 
  Store, 
  ArrowLeft, 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  X, 
  RotateCcw
} from 'lucide-react';
import { useAdminStore } from '../stores/useAdminStore';
import { useAppStore } from '../stores/useAppStore';
import { CATEGORIES } from '../data/demo-products';
import { Product, Branch, OrderStatus, Order } from '../types';

type AdminTab = 'analytics' | 'products' | 'inventory' | 'orders' | 'branches';

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AdminTab>('analytics');

  const { products, addProduct, updateProduct, deleteProduct, updateBranchStock, toggleStockStatus, resetToDefaultDemoData } = useAdminStore();
  const { branches, updateBranch, orders, updateOrderStatus } = useAppStore();

  // Search & Filters for Products tab
  const [productSearch, setProductSearch] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('all');

  // Search & Filter for Inventory tab
  const [inventoryBranch, setInventoryBranch] = useState(branches[0]?.id || 'branch-ganga');

  // Search & Filter for Orders tab
  const [orderSearch, setOrderSearch] = useState('');
  const [orderBranchFilter, setOrderBranchFilter] = useState('all');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');
  const [statusChangeConfirm, setStatusChangeConfirm] = useState<{ order: Order; nextStatus: OrderStatus } | null>(null);
  const [cancelReasonInput, setCancelReasonInput] = useState('');

  // Product Add / Edit Modal state
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    categoryId: 'rice-flour' as any,
    priceSek: 49,
    originalPriceSek: 0,
    weight: '1 kg',
    description: '',
    imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
    dietary: ['Vegetarian'] as any
  });

  // Branch Editing State
  const [editingBranch, setEditingBranch] = useState<Branch | null>(null);

  // Analytics Computations
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalSek, 0);
  const totalOrders = orders.length;
  const activeOrders = orders.filter(o => o.status !== 'delivered' && o.status !== 'completed').length;
  const lowStockCount = products.filter(p => {
    return Object.values(p.stockByBranch || {}).some(qty => qty < 10);
  }).length;

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      brand: '',
      categoryId: 'rice-flour',
      priceSek: 49,
      originalPriceSek: 0,
      weight: '1 kg',
      description: '',
      imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
      dietary: ['Vegetarian']
    });
    setIsProductModalOpen(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setFormData({
      name: p.name,
      brand: p.brand,
      categoryId: p.categoryId,
      priceSek: p.priceSek,
      originalPriceSek: p.originalPriceSek || 0,
      weight: p.weight,
      description: p.description,
      imageUrl: p.imageUrl,
      dietary: p.dietary || ['Vegetarian']
    });
    setIsProductModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const { supabase } = await import('../config/supabase');
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('bharatlivsimages')
        .upload(filePath, file, {
           cacheControl: '3600',
           upsert: false
        });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('bharatlivsimages')
        .getPublicUrl(filePath);

      setFormData({ ...formData, imageUrl: data.publicUrl });
    } catch (error: any) {
      alert('Error uploading image: ' + error.message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct({
        ...editingProduct,
        ...formData,
        originalPriceSek: formData.originalPriceSek > 0 ? formData.originalPriceSek : undefined
      });
    } else {
      addProduct({
        ...formData,
        originalPriceSek: formData.originalPriceSek > 0 ? formData.originalPriceSek : undefined,
        inStock: true,
        stockByBranch: { 'branch-1': 25, 'branch-2': 25, 'branch-3': 25 }
      });
    }
    setIsProductModalOpen(false);
  };

  const handleSaveBranch = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingBranch) {
      updateBranch(editingBranch);
      setEditingBranch(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      {/* Top Admin Header */}
      <header className="bg-slate-950 border-b border-slate-800 px-4 py-3 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/home')}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1 text-xs"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Storefront</span>
            </button>
            <div className="h-4 w-px bg-slate-800 hidden sm:block" />
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-brand-500 font-serif">BHARAT LIVS</span>
              <span className="text-[10px] uppercase font-bold bg-brand-950 text-brand-400 border border-brand-800 px-2 py-0.5 rounded-md">
                Admin Console
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => navigate('/contact-sheet')}
              className="px-2.5 py-1 text-emerald-300 hover:text-white bg-emerald-950 hover:bg-emerald-900 border border-emerald-800 rounded-lg flex items-center gap-1.5 transition-colors font-semibold"
              title="View Visual Comparison Contact Sheet"
            >
              <span>Visual Contact Sheet</span>
            </button>

            <button
              onClick={() => {
                if (confirm('Reset catalog products back to default 60 Indian grocery items?')) {
                  resetToDefaultDemoData();
                }
              }}
              className="px-2.5 py-1 text-slate-400 hover:text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center gap-1.5 transition-colors"
              title="Reset products to default demo catalog"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset Demo Catalog</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Area */}
      <div className="max-w-7xl mx-auto w-full p-4 flex-1 flex flex-col md:flex-row gap-6">
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-56 shrink-0 flex md:flex-col gap-1.5 overflow-x-auto pb-2 md:pb-0">
          {[
            { id: 'analytics', label: 'Overview & Stats', icon: LayoutDashboard },
            { id: 'products', label: 'Products Catalog', icon: Package },
            { id: 'inventory', label: 'Branch Inventory', icon: Boxes },
            { id: 'orders', label: 'Customer Orders', icon: ShoppingBag, badge: activeOrders > 0 ? activeOrders : undefined },
            { id: 'branches', label: 'Branches & Delivery', icon: Store }
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as AdminTab)}
                className={`flex items-center justify-between p-3 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-brand-600 text-white shadow-md'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="bg-red-500 text-white text-[10px] font-black px-1.5 py-0.2 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* Content Panel */}
        <main className="flex-1 min-w-0">
          {/* TAB 1: ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6 animate-fade-in">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-800/90 border border-slate-700/80 p-4 rounded-2xl">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Total Revenue</span>
                  <p className="text-2xl font-black text-amber-400 mt-1">{totalRevenue} SEK</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">{totalOrders} lifetime orders</span>
                </div>

                <div className="bg-slate-800/90 border border-slate-700/80 p-4 rounded-2xl">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Active Orders</span>
                  <p className="text-2xl font-black text-brand-400 mt-1">{activeOrders}</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">Needs preparation/dispatch</span>
                </div>

                <div className="bg-slate-800/90 border border-slate-700/80 p-4 rounded-2xl">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Catalog Products</span>
                  <p className="text-2xl font-black text-slate-100 mt-1">{products.length}</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">Across 12 aisles</span>
                </div>

                <div className="bg-slate-800/90 border border-slate-700/80 p-4 rounded-2xl">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Low Stock Items</span>
                  <p className="text-2xl font-black text-rose-400 mt-1">{lowStockCount}</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">Under 10 units at a branch</span>
                </div>
              </div>

              {/* 3 Branches Overview Cards */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                  Branch Status & Activity
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {branches.map(branch => {
                    const branchOrders = orders.filter(o => o.branchId === branch.id);
                    const branchRevenue = branchOrders.reduce((sum, o) => sum + o.totalSek, 0);

                    return (
                      <div key={branch.id} className="bg-slate-800/80 border border-slate-700/80 p-4 rounded-2xl space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-white">{branch.name}</span>
                          <span className="text-[10px] bg-forest-900 text-forest-300 border border-forest-700 px-2 py-0.5 rounded-full">
                            Active
                          </span>
                        </div>
                        <p className="text-xs text-slate-400">{branch.address}, {branch.city}</p>
                        <div className="pt-2 border-t border-slate-700 flex justify-between text-xs">
                          <div>
                            <span className="text-slate-400 block text-[10px]">Orders</span>
                            <span className="font-bold text-slate-200">{branchOrders.length}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-slate-400 block text-[10px]">Revenue</span>
                            <span className="font-bold text-amber-400">{branchRevenue} SEK</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS */}
          {activeTab === 'products' && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex gap-2 w-full sm:w-auto">
                  <div className="relative flex-1 sm:w-64">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search catalog..."
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-400 focus:outline-none focus:border-brand-500"
                    />
                  </div>

                  <select
                    value={selectedCategoryFilter}
                    onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                    className="bg-slate-800 border border-slate-700 text-slate-200 text-xs py-2 px-3 rounded-xl focus:outline-none"
                  >
                    <option value="all">All Aisles</option>
                    {CATEGORIES.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={handleOpenAdd}
                  className="w-full sm:w-auto py-2 px-4 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Product</span>
                </button>
              </div>

              {/* Table */}
              <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
                  <table className="w-full text-left text-xs min-w-[580px]">
                    <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] sticky top-0 z-10">
                      <tr>
                        <th className="p-3">Item</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Price</th>
                        <th className="p-3">Weight</th>
                        <th className="p-3">In Stock</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/60 text-slate-200">
                      {products
                        .filter(p => {
                          const matchesCat = selectedCategoryFilter === 'all' || p.categoryId === selectedCategoryFilter;
                          const matchesQuery = !productSearch || p.name.toLowerCase().includes(productSearch.toLowerCase()) || p.brand.toLowerCase().includes(productSearch.toLowerCase());
                          return matchesCat && matchesQuery;
                        })
                        .map(p => (
                          <tr key={p.id} className="hover:bg-slate-750 transition-colors">
                            <td className="p-3 flex items-center gap-2.5 min-w-[200px]">
                              <img src={p.imageUrl} alt={p.name} className="w-9 h-9 rounded-lg object-cover bg-slate-900 shrink-0" />
                              <div className="min-w-0">
                                <p className="font-bold text-slate-100 truncate">{p.name}</p>
                                <p className="text-[10px] text-brand-400 uppercase">{p.brand}</p>
                              </div>
                            </td>
                            <td className="p-3 whitespace-nowrap text-slate-400">
                              {CATEGORIES.find(c => c.id === p.categoryId)?.name || p.categoryId}
                            </td>
                            <td className="p-3 whitespace-nowrap font-bold text-amber-400">
                              {p.priceSek} SEK
                              {p.originalPriceSek && (
                                <span className="line-through text-slate-500 text-[10px] ml-1.5">{p.originalPriceSek}</span>
                              )}
                            </td>
                            <td className="p-3 whitespace-nowrap text-slate-400">{p.weight}</td>
                            <td className="p-3 whitespace-nowrap">
                              <button
                                onClick={() => toggleStockStatus(p.id)}
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  p.inStock 
                                    ? 'bg-forest-900 text-forest-300 border border-forest-700' 
                                    : 'bg-rose-950 text-rose-400 border border-rose-800'
                                }`}
                              >
                                {p.inStock ? 'Available' : 'Unavailable'}
                              </button>
                            </td>
                            <td className="p-3 whitespace-nowrap text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  onClick={() => handleOpenEdit(p)}
                                  className="p-1.5 text-slate-400 hover:text-amber-400 hover:bg-slate-700 rounded-lg transition-colors"
                                  title="Edit Product"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => {
                                    if (confirm(`Delete ${p.name}?`)) {
                                      deleteProduct(p.id);
                                    }
                                  }}
                                  className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-slate-700 rounded-lg transition-colors"
                                  title="Delete Product"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: INVENTORY */}
          {activeTab === 'inventory' && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-100">Branch Inventory Controller</h3>
                  <p className="text-xs text-slate-400">Adjust on-hand inventory levels per branch</p>
                </div>

                {/* Branch selector */}
                <div className="flex gap-2">
                  {branches.map(b => (
                    <button
                      key={b.id}
                      onClick={() => setInventoryBranch(b.id)}
                      className={`py-1.5 px-3 rounded-xl text-xs font-bold transition-all ${
                        inventoryBranch === b.id
                          ? 'bg-brand-600 text-white'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {b.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Inventory table */}
              <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl overflow-hidden max-h-[600px] overflow-y-auto">
                <table className="w-full text-left text-xs min-w-[580px]">
                  <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] sticky top-0 z-10">
                    <tr>
                      <th className="p-3">Product</th>
                      <th className="p-3">Weight</th>
                      <th className="p-3">Current Stock at {branches.find(b => b.id === inventoryBranch)?.name}</th>
                      <th className="p-3 text-right">Quick Stock Adjustment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/60">
                    {products.map(p => {
                      const currentStock = p.stockByBranch?.[inventoryBranch] ?? 0;

                      return (
                        <tr key={p.id} className="hover:bg-slate-750">
                          <td className="p-3 flex items-center gap-2.5">
                            <img src={p.imageUrl} alt={p.name} className="w-8 h-8 rounded-lg object-cover bg-slate-900 shrink-0" />
                            <div>
                              <p className="font-bold text-slate-200 truncate">{p.name}</p>
                              <p className="text-[10px] text-slate-400">{p.brand}</p>
                            </div>
                          </td>
                          <td className="p-3 text-slate-400">{p.weight}</td>
                          <td className="p-3">
                            <span className={`font-mono font-bold px-2 py-0.5 rounded text-xs ${
                              currentStock === 0 
                                ? 'bg-red-950 text-red-400 border border-red-800' 
                                : currentStock < 10 
                                  ? 'bg-amber-950 text-amber-400 border border-amber-800' 
                                  : 'bg-slate-900 text-slate-200'
                            }`}>
                              {currentStock} in stock
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => updateBranchStock(p.id, inventoryBranch, Math.max(0, currentStock - 5))}
                                className="px-2 py-1 bg-slate-700 hover:bg-slate-600 rounded text-[11px] font-bold"
                              >
                                -5
                              </button>
                              <button
                                onClick={() => updateBranchStock(p.id, inventoryBranch, Math.max(0, currentStock - 1))}
                                className="px-2 py-1 bg-slate-700 hover:bg-slate-600 rounded text-[11px] font-bold"
                              >
                                -1
                              </button>
                              <button
                                onClick={() => updateBranchStock(p.id, inventoryBranch, currentStock + 1)}
                                className="px-2 py-1 bg-brand-700 hover:bg-brand-600 text-white rounded text-[11px] font-bold"
                              >
                                +1
                              </button>
                              <button
                                onClick={() => updateBranchStock(p.id, inventoryBranch, currentStock + 10)}
                                className="px-2 py-1 bg-brand-700 hover:bg-brand-600 text-white rounded text-[11px] font-bold"
                              >
                                +10
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-sm text-slate-100">Customer Order Queue</h3>
                  <p className="text-xs text-slate-400">Manage orders, update status workflow, and notify customers</p>
                </div>

                <button
                  onClick={() => {
                    if (confirm('Reset order queue back to demo sample orders?')) {
                      useAppStore.getState().resetOrdersToDemo();
                    }
                  }}
                  className="px-2.5 py-1 text-slate-400 hover:text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs flex items-center gap-1.5 self-start sm:self-auto"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Demo Orders</span>
                </button>
              </div>

              {/* Filters Toolbar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 bg-slate-800/80 rounded-2xl border border-slate-700">
                {/* Search */}
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search by order #, customer, phone..."
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-brand-500"
                  />
                </div>

                {/* Branch Filter */}
                <select
                  value={orderBranchFilter}
                  onChange={(e) => setOrderBranchFilter(e.target.value)}
                  className="bg-slate-900 border border-slate-700 text-slate-200 text-xs py-2 px-3 rounded-xl focus:outline-none"
                >
                  <option value="all">All Branches</option>
                  {branches.map(b => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>

                {/* Status Filter */}
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="bg-slate-900 border border-slate-700 text-slate-200 text-xs py-2 px-3 rounded-xl focus:outline-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="active">Active Only</option>
                  <option value="placed">Placed</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="preparing">Preparing</option>
                  <option value="out_for_delivery">Out for Delivery</option>
                  <option value="ready_for_pickup">Ready for Pickup</option>
                  <option value="delivered">Delivered</option>
                  <option value="picked_up">Picked Up</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              {/* Order List */}
              {orders.length === 0 ? (
                <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-8 text-center text-slate-400 text-xs">
                  No orders found.
                </div>
              ) : (
                <div className="space-y-3.5">
                  {orders
                    .filter(o => {
                      // Branch filter
                      if (orderBranchFilter !== 'all' && o.branchId !== orderBranchFilter) return false;
                      
                      // Status filter
                      if (orderStatusFilter === 'active') {
                        if (o.status === 'delivered' || o.status === 'picked_up' || o.status === 'cancelled') return false;
                      } else if (orderStatusFilter !== 'all' && o.status !== orderStatusFilter) {
                        return false;
                      }

                      // Query search
                      if (orderSearch.trim()) {
                        const q = orderSearch.toLowerCase().trim();
                        const matchNum = o.orderNumber.toLowerCase().includes(q);
                        const matchName = o.customer.fullName.toLowerCase().includes(q);
                        const matchPhone = o.customer.phone.includes(q);
                        if (!matchNum && !matchName && !matchPhone) return false;
                      }

                      return true;
                    })
                    .map(o => {
                      const isTerminal = o.status === 'delivered' || o.status === 'picked_up' || o.status === 'cancelled';

                      return (
                        <div key={o.id} className="bg-slate-800/90 border border-slate-700/80 p-5 rounded-2xl space-y-3">
                          {/* Top Row */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-700 pb-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono font-bold text-amber-400 text-sm">{o.orderNumber}</span>
                                <span className="text-xs font-bold text-slate-200">• {o.customer.fullName}</span>
                                <span className="text-[11px] text-slate-400">({o.customer.phone})</span>
                                {o.isDemo && (
                                  <span className="text-[9px] uppercase font-bold text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded">
                                    Demo
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-400 mt-0.5">
                                Store: <strong className="text-slate-200">{o.branchName}</strong> • {new Date(o.createdAt).toLocaleDateString('sv-SE', {
                                  month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                                })}
                              </p>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="text-xs text-slate-400">Current Status:</span>
                              <span className={`px-2.5 py-1 rounded-lg text-xs font-bold capitalize ${
                                o.status === 'delivered' || o.status === 'picked_up'
                                  ? 'bg-forest-950 text-forest-300 border border-forest-800'
                                  : o.status === 'cancelled'
                                    ? 'bg-rose-950 text-rose-300 border border-rose-800'
                                    : 'bg-amber-950 text-amber-300 border border-amber-800'
                              }`}>
                                {o.status.replace(/_/g, ' ')}
                              </span>
                            </div>
                          </div>

                          {/* Customer & Fulfillment Details */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase font-bold">Fulfillment</span>
                              <span className="font-semibold capitalize text-white">
                                {o.deliveryType === 'delivery' ? 'Home Delivery' : 'Store Pickup'}
                              </span>
                              {o.customer.address && (
                                <p className="text-[11px] text-slate-400">{o.customer.address}, {o.customer.postalCode} {o.customer.city}</p>
                              )}
                            </div>

                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase font-bold">Payment & Total</span>
                              <span className="font-bold text-amber-400">{o.totalSek} SEK</span>
                              <p className="text-[11px] text-slate-400 uppercase">Paid via {o.paymentMethod}</p>
                            </div>

                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase font-bold">Purchased Items ({o.items.length})</span>
                              <p className="text-[11px] text-slate-300 line-clamp-2">
                                {o.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                              </p>
                            </div>
                          </div>

                          {/* Order Advance Actions (Valid Transitions) */}
                          {!isTerminal && (
                            <div className="pt-2 border-t border-slate-700 flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[11px] text-slate-400 font-semibold mr-1">Advance Status:</span>

                                {o.status === 'placed' && (
                                  <button
                                    onClick={() => setStatusChangeConfirm({ order: o, nextStatus: 'confirmed' })}
                                    className="px-3 py-1.5 bg-sky-700 hover:bg-sky-600 text-white rounded-lg text-xs font-bold transition-colors"
                                  >
                                    Accept & Confirm
                                  </button>
                                )}

                                {o.status === 'confirmed' && (
                                  <button
                                    onClick={() => setStatusChangeConfirm({ order: o, nextStatus: 'preparing' })}
                                    className="px-3 py-1.5 bg-amber-700 hover:bg-amber-600 text-white rounded-lg text-xs font-bold transition-colors"
                                  >
                                    Start Packing (Preparing)
                                  </button>
                                )}

                                {o.status === 'preparing' && o.deliveryType === 'delivery' && (
                                  <button
                                    onClick={() => setStatusChangeConfirm({ order: o, nextStatus: 'out_for_delivery' })}
                                    className="px-3 py-1.5 bg-forest-700 hover:bg-forest-600 text-white rounded-lg text-xs font-bold transition-colors"
                                  >
                                    Dispatch (Out for Delivery)
                                  </button>
                                )}

                                {o.status === 'preparing' && o.deliveryType === 'pickup' && (
                                  <button
                                    onClick={() => setStatusChangeConfirm({ order: o, nextStatus: 'ready_for_pickup' })}
                                    className="px-3 py-1.5 bg-purple-700 hover:bg-purple-600 text-white rounded-lg text-xs font-bold transition-colors"
                                  >
                                    Ready for Store Pickup
                                  </button>
                                )}

                                {o.status === 'out_for_delivery' && (
                                  <button
                                    onClick={() => setStatusChangeConfirm({ order: o, nextStatus: 'delivered' })}
                                    className="px-3 py-1.5 bg-forest-600 hover:bg-forest-500 text-white rounded-lg text-xs font-bold transition-colors"
                                  >
                                    Mark as Delivered
                                  </button>
                                )}

                                {o.status === 'ready_for_pickup' && (
                                  <button
                                    onClick={() => setStatusChangeConfirm({ order: o, nextStatus: 'picked_up' })}
                                    className="px-3 py-1.5 bg-forest-600 hover:bg-forest-500 text-white rounded-lg text-xs font-bold transition-colors"
                                  >
                                    Mark as Picked Up
                                  </button>
                                )}
                              </div>

                              <button
                                onClick={() => {
                                  setCancelReasonInput('');
                                  setStatusChangeConfirm({ order: o, nextStatus: 'cancelled' });
                                }}
                                className="px-2.5 py-1 text-slate-400 hover:text-rose-400 hover:bg-slate-700 rounded text-xs transition-colors"
                              >
                                Cancel Order
                              </button>
                            </div>
                          )}

                          {o.cancellationReason && (
                            <p className="text-[11px] text-rose-400 italic">
                              Cancellation: {o.cancellationReason}
                            </p>
                          )}
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: BRANCHES & DELIVERY */}
          {activeTab === 'branches' && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <h3 className="font-bold text-sm text-slate-100">Configurable Branch Management</h3>
                <p className="text-xs text-slate-400">
                  Update actual branch locations, addresses, phone numbers, delivery fees and free delivery thresholds.
                </p>
              </div>

              <div className="space-y-4">
                {branches.map(b => (
                  <div key={b.id} className="bg-slate-800/90 border border-slate-700/80 p-5 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Store className="w-5 h-5 text-brand-500" />
                        <h4 className="font-bold text-base text-white">{b.name}</h4>
                        <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded">{b.code || b.id}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          b.isActive 
                            ? 'bg-forest-950 text-forest-300 border border-forest-800' 
                            : 'bg-rose-950 text-rose-300 border border-rose-800'
                        }`}>
                          {b.isActive ? 'Active Store' : 'Inactive'}
                        </span>
                      </div>
                      <button
                        onClick={() => setEditingBranch({ ...b })}
                        className="py-1 px-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-xs font-bold transition-colors"
                      >
                        Edit Branch Config
                      </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-300">
                      <div>
                        <span className="text-slate-400 text-[10px] block">Address</span>
                        <span>{b.address || <span className="text-slate-500 italic">Details not configured yet</span>}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 text-[10px] block">Phone</span>
                        <span>{b.phone || <span className="text-slate-500 italic">Details not configured yet</span>}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 text-[10px] block">Opening Hours</span>
                        <span>{b.openingHours || <span className="text-slate-500 italic">Details not configured yet</span>}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 text-[10px] block">Fulfillment Options</span>
                        <span>
                          {b.deliveryAvailable ? '✓ Delivery' : '✗ No Delivery'} • {b.pickupAvailable ? '✓ Pickup' : '✗ No Pickup'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Product Edit / Add Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-slate-700">
              <h3 className="font-bold text-base text-white">
                {editingProduct ? 'Edit Product' : 'Add New Indian Grocery Item'}
              </h3>
              <button onClick={() => setIsProductModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 mb-1">Product Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Brand</label>
                  <input
                    type="text"
                    required
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Aisle Category</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                  >
                    {CATEGORIES.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Price (SEK)</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={formData.priceSek}
                    onChange={(e) => setFormData({ ...formData, priceSek: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Original Price (SEK)</label>
                  <input
                    type="number"
                    min={0}
                    value={formData.originalPriceSek}
                    onChange={(e) => setFormData({ ...formData, originalPriceSek: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Weight / Unit</label>
                  <input
                    type="text"
                    required
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Product Image</label>
                <div className="flex items-center gap-3">
                  <div className="shrink-0 w-12 h-12 rounded-lg bg-slate-900 border border-slate-700 overflow-hidden">
                    {formData.imageUrl && <img src={formData.imageUrl} className="w-full h-full object-cover" alt="Preview" />}
                  </div>
                  <div className="flex-1 space-y-2">
                    <input
                      type="file"
                      accept="image/jpeg, image/png, image/webp"
                      onChange={handleImageUpload}
                      disabled={isUploading}
                      className="block w-full text-xs text-slate-400 file:mr-4 file:py-1.5 file:px-4 file:rounded-full file:border-0 file:text-[10px] file:font-bold file:bg-brand-950 file:text-brand-400 hover:file:bg-brand-900 transition-all cursor-pointer"
                    />
                    <input
                      type="url"
                      placeholder="Or paste an image URL..."
                      value={formData.imageUrl}
                      onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white text-[11px]"
                    />
                  </div>
                </div>
                {isUploading && <p className="text-[10px] text-amber-400 mt-1">Uploading to Supabase Storage...</p>}
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Branch Edit Modal */}
      {editingBranch && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-slate-700">
              <h3 className="font-bold text-base text-white">Configure {editingBranch.name}</h3>
              <button onClick={() => setEditingBranch(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBranch} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3 p-3 bg-slate-900 rounded-xl border border-slate-700">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingBranch.isActive}
                    onChange={(e) => setEditingBranch({ ...editingBranch, isActive: e.target.checked })}
                    className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500"
                  />
                  <span className="font-bold text-white">Branch Active & Open</span>
                </label>

                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingBranch.deliveryAvailable}
                      onChange={(e) => setEditingBranch({ ...editingBranch, deliveryAvailable: e.target.checked })}
                      className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500"
                    />
                    <span className="text-slate-300">Delivery</span>
                  </label>

                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingBranch.pickupAvailable}
                      onChange={(e) => setEditingBranch({ ...editingBranch, pickupAvailable: e.target.checked })}
                      className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500"
                    />
                    <span className="text-slate-300">Pickup</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Branch Name</label>
                <input
                  type="text"
                  required
                  value={editingBranch.name}
                  onChange={(e) => setEditingBranch({ ...editingBranch, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Address (Leave empty for 'Details not configured yet')</label>
                <input
                  type="text"
                  placeholder="Street address..."
                  value={editingBranch.address || ''}
                  onChange={(e) => setEditingBranch({ ...editingBranch, address: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Postal Code</label>
                  <input
                    type="text"
                    placeholder="e.g. 171 69"
                    value={editingBranch.postalCode || ''}
                    onChange={(e) => setEditingBranch({ ...editingBranch, postalCode: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">City</label>
                  <input
                    type="text"
                    placeholder="e.g. Stockholm"
                    value={editingBranch.city || ''}
                    onChange={(e) => setEditingBranch({ ...editingBranch, city: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Phone</label>
                  <input
                    type="text"
                    placeholder="Phone number..."
                    value={editingBranch.phone || ''}
                    onChange={(e) => setEditingBranch({ ...editingBranch, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Opening Hours</label>
                  <input
                    type="text"
                    placeholder="e.g. Mon-Sun: 10:00 - 20:00"
                    value={editingBranch.openingHours || ''}
                    onChange={(e) => setEditingBranch({ ...editingBranch, openingHours: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Delivery Fee (SEK)</label>
                  <input
                    type="number"
                    min={0}
                    placeholder="Leave empty if not set"
                    value={editingBranch.deliveryFeeSek ?? ''}
                    onChange={(e) => setEditingBranch({ 
                      ...editingBranch, 
                      deliveryFeeSek: e.target.value === '' ? null : Number(e.target.value) 
                    })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Free Delivery Threshold (SEK)</label>
                  <input
                    type="number"
                    min={0}
                    placeholder="Leave empty if not set"
                    value={editingBranch.freeDeliveryThresholdSek ?? ''}
                    onChange={(e) => setEditingBranch({ 
                      ...editingBranch, 
                      freeDeliveryThresholdSek: e.target.value === '' ? null : Number(e.target.value) 
                    })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingBranch(null)}
                  className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Order Status Change Confirmation Modal */}
      {statusChangeConfirm && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <h3 className="font-bold text-sm sm:text-base text-white">
                Confirm Status Transition
              </h3>
              <button 
                onClick={() => setStatusChangeConfirm(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              <p>
                Are you sure you want to update order <strong className="font-mono text-amber-400">{statusChangeConfirm.order.orderNumber}</strong>?
              </p>

              <div className="p-3 bg-slate-900 rounded-xl border border-slate-700/80 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-400">Current:</span>
                  <span className="font-bold text-slate-200 capitalize">{statusChangeConfirm.order.status.replace(/_/g, ' ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Next Status:</span>
                  <span className="font-bold text-amber-400 capitalize">{statusChangeConfirm.nextStatus.replace(/_/g, ' ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Customer:</span>
                  <span className="text-slate-200">{statusChangeConfirm.order.customer.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Store Branch:</span>
                  <span className="text-slate-200">{statusChangeConfirm.order.branchName}</span>
                </div>
              </div>

              {statusChangeConfirm.nextStatus === 'cancelled' && (
                <div className="space-y-1 pt-1">
                  <label className="block text-slate-300 font-semibold">Reason for Cancellation</label>
                  <input
                    type="text"
                    placeholder="e.g. Out of stock, customer requested..."
                    value={cancelReasonInput}
                    onChange={(e) => setCancelReasonInput(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                  />
                </div>
              )}

              <p className="text-[11px] text-slate-400">
                A customer notification will be generated and live tracking will update in the customer's portal.
              </p>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStatusChangeConfirm(null)}
                className="flex-1 py-2.5 bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  updateOrderStatus(
                    statusChangeConfirm.order.id, 
                    statusChangeConfirm.nextStatus,
                    statusChangeConfirm.nextStatus === 'cancelled' ? (cancelReasonInput || 'Cancelled by store administration') : undefined
                  );
                  setStatusChangeConfirm(null);
                }}
                className={`flex-1 py-2.5 font-bold text-xs rounded-xl transition-colors ${
                  statusChangeConfirm.nextStatus === 'cancelled'
                    ? 'bg-rose-600 hover:bg-rose-700 text-white'
                    : 'bg-forest-600 hover:bg-forest-500 text-white'
                }`}
              >
                Confirm Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
