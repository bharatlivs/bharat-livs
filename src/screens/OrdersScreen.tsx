import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  PackageCheck, 
  Store, 
  ChevronRight, 
  Truck, 
  RotateCcw, 
  ArrowRight, 
  CheckCircle2
} from 'lucide-react';
import { useAppStore } from '../stores/useAppStore';
import { useCartStore } from '../stores/useCartStore';
import { useAdminStore } from '../stores/useAdminStore';
import { Order } from '../types';
import { getProductStock } from '../utils/productUtils';

export const OrdersScreen: React.FC = () => {
  const navigate = useNavigate();
  const { orders } = useAppStore();
  const { addItem, setCartDrawerOpen, requestBranchSwitch } = useCartStore();
  const { products } = useAdminStore();

  const [activeTab, setActiveTab] = useState<'active' | 'past'>('active');
  const [reorderFeedback, setReorderFeedback] = useState<string | null>(null);

  // Filter Active vs Past orders
  const activeOrders = orders.filter(
    o => o.status !== 'delivered' && o.status !== 'picked_up' && o.status !== 'cancelled' && o.status !== 'completed'
  );
  
  const pastOrders = orders.filter(
    o => o.status === 'delivered' || o.status === 'picked_up' || o.status === 'cancelled' || o.status === 'completed'
  );

  const displayedOrders = activeTab === 'active' ? activeOrders : pastOrders;

  // Reorder Handler: Validates current store inventory and prices
  const handleReorder = (order: Order, e: React.MouseEvent) => {
    e.stopPropagation();
    setReorderFeedback(null);

    // 1. Verify branch switch if cart belongs to another branch
    const branchRecord = useAppStore.getState().branches.find(b => b.id === order.branchId);
    if (branchRecord) {
      const allowed = requestBranchSwitch(branchRecord);
      if (!allowed) {
        return;
      }
    }

    // 2. Revalidate stock & add available items to cart
    let addedCount = 0;
    let outOfStockCount = 0;

    order.items.forEach(item => {
      const liveProduct = products.find(p => p.id === item.productId);
      if (liveProduct) {
        const stock = getProductStock(liveProduct, order.branchId);
        if (stock > 0) {
          addItem(liveProduct, order.branchId);
          addedCount++;
        } else {
          outOfStockCount++;
        }
      }
    });

    if (addedCount > 0) {
      setReorderFeedback(
        outOfStockCount > 0 
          ? `Added ${addedCount} items to basket. (${outOfStockCount} items currently out of stock)`
          : `Added all ${addedCount} items to your basket!`
      );
      setCartDrawerOpen(true);
    } else {
      setReorderFeedback('None of the items from this previous order are currently in stock at this branch.');
    }

    setTimeout(() => setReorderFeedback(null), 4000);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'placed':
        return <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700">Order Placed</span>;
      case 'confirmed':
        return <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-800 border border-sky-200">Confirmed</span>;
      case 'preparing':
        return <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200">Preparing Groceries</span>;
      case 'out_for_delivery':
        return <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200 animate-pulse">Out for Delivery</span>;
      case 'ready_for_pickup':
        return <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-900 border border-purple-200 animate-pulse">Ready for Pickup</span>;
      case 'delivered':
      case 'completed':
        return <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">Delivered</span>;
      case 'picked_up':
        return <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">Picked Up</span>;
      case 'cancelled':
        return <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-800 border border-rose-200">Cancelled</span>;
      default:
        return <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700 capitalize">{status}</span>;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#e8ded0] pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight font-serif">
            My Orders
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Track demonstration order progress and review past receipts
          </p>
        </div>
        
        <div className="hidden sm:block text-[11px] text-stone-400 max-w-[200px] text-right">
          Demonstration orders are stored locally. Cross-device tracking requires a connected backend database.
        </div>

        {/* Active vs Past Switcher */}
        <div className="flex bg-[#f0e8d8] p-1 rounded-2xl border border-[#e4d8c2] shrink-0 self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('active')}
            className={`py-2 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === 'active'
                ? 'bg-forest-900 text-amber-300 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <span>Active Orders</span>
            {activeOrders.length > 0 && (
              <span className="w-5 h-5 rounded-full bg-[#881337] text-white text-[10px] font-bold flex items-center justify-center">
                {activeOrders.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('past')}
            className={`py-2 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === 'past'
                ? 'bg-forest-900 text-amber-300 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <span>Past Orders</span>
            <span className="text-stone-400 text-xs font-normal">({pastOrders.length})</span>
          </button>
        </div>
      </div>

      {/* Reorder Toast / Feedback */}
      {reorderFeedback && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-900 font-semibold flex items-center gap-2 shadow-xs animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{reorderFeedback}</span>
        </div>
      )}

      {/* Orders List */}
      {displayedOrders.length === 0 ? (
        <div className="bg-[#fefdfb] rounded-3xl p-12 text-center border border-[#e8ded0] space-y-4 shadow-sm max-w-md mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-[#f8f3e8] border border-[#e8ded0] flex items-center justify-center mx-auto text-[#92722a]">
            <PackageCheck className="w-8 h-8 stroke-[1.5]" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-stone-900 text-base font-serif">
              {activeTab === 'active' ? 'No active orders' : 'No past orders found'}
            </h3>
            <p className="text-xs text-stone-500 leading-relaxed">
              {activeTab === 'active'
                ? 'When you place orders for home delivery or store pickup, track their progress right here.'
                : 'Your delivered and completed grocery orders will be stored here for easy receipt review and 1-tap reordering.'
              }
            </p>
          </div>
          <button
            onClick={() => navigate('/home')}
            className="py-2.5 px-6 bg-forest-900 hover:bg-forest-800 text-amber-300 font-bold text-xs rounded-xl shadow-xs transition-all inline-flex items-center gap-1.5"
          >
            <span>Start Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {displayedOrders.map((order) => {
            const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

            return (
              <div
                key={order.id}
                onClick={() => navigate(`/orders/${order.id}`)}
                className="bg-[#fefdfb] rounded-3xl border border-[#e8ded0] p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-forest-700/40 transition-all duration-200 cursor-pointer space-y-4 group"
              >
                {/* Top Row: Order Number, Status, Amount */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#eee5d4] pb-3.5">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono font-bold text-sm text-stone-900 group-hover:text-forest-800 transition-colors">
                        {order.orderNumber}
                      </span>
                      {getStatusBadge(order.status)}
                      {order.isDemo && (
                        <span className="text-[9px] uppercase font-black text-stone-500 bg-[#f1e8d8] px-1.5 py-0.5 rounded">
                          Demo Order
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-400">
                      Placed on {new Date(order.createdAt).toLocaleDateString('sv-SE', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <div className="text-base sm:text-lg font-black text-stone-950 font-serif">
                      {order.totalSek} <span className="text-xs font-bold text-[#92722a]">SEK</span>
                    </div>
                    <p className="text-[11px] text-stone-500 font-medium">
                      {itemCount} {itemCount === 1 ? 'item' : 'items'} • {order.paymentMethod.toUpperCase()}
                    </p>
                  </div>
                </div>

                {/* Branch Info & Fulfillment Strip */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-600 bg-[#f8f3e8] p-3 rounded-2xl border border-[#e4d8c2]">
                  <div className="flex items-center gap-2">
                    <Store className="w-4 h-4 text-forest-800 shrink-0" />
                    <div>
                      <span className="font-bold text-stone-900 font-serif">{order.branchName}</span>
                      <span className="text-stone-400 ml-1 font-sans">({order.branchAddress})</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 font-medium">
                    {order.deliveryType === 'delivery' ? (
                      <span className="flex items-center gap-1 text-stone-800">
                        <Truck className="w-3.5 h-3.5 text-forest-800" />
                        <span>Home Delivery</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-purple-800 font-bold">
                        <Store className="w-3.5 h-3.5" />
                        <span>Store Pickup</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Purchased Item Thumbnails */}
                <div className="flex items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                    {order.items.slice(0, 5).map((item, idx) => (
                      <div key={idx} className="relative shrink-0">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-b from-[#f8f4ec] to-[#f1e9da] border border-[#e8ded0] p-0.5 flex items-center justify-center overflow-hidden">
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-full h-full object-contain"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/images/categories/rice-flour.jpg';
                            }}
                          />
                        </div>
                        <span className="absolute -bottom-1 -right-1 bg-stone-900 text-white font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                          {item.quantity}
                        </span>
                      </div>
                    ))}
                    {order.items.length > 5 && (
                      <div className="w-12 h-12 rounded-xl bg-[#f0e8d8] border border-[#e4d8c2] flex items-center justify-center text-xs font-bold text-stone-700 shrink-0">
                        +{order.items.length - 5}
                      </div>
                    )}
                  </div>

                  {/* Actions: Reorder & Track */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => handleReorder(order, e)}
                      className="py-2 px-3.5 rounded-xl bg-[#f0e8d8] hover:bg-[#e8deca] text-stone-800 text-xs font-bold border border-[#dfd3bd] transition-colors flex items-center gap-1.5 shadow-2xs active:scale-95"
                      title="Reorder items with real-time stock check"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-forest-800" />
                      <span className="hidden sm:inline">Reorder</span>
                    </button>

                    <button
                      type="button"
                      className="py-2 px-3.5 rounded-xl bg-forest-900 hover:bg-forest-800 text-amber-300 text-xs font-bold transition-colors flex items-center gap-1 shadow-xs"
                    >
                      <span>Track</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
