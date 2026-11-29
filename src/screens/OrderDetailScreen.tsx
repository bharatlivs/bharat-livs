import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Store, 
  Truck, 
  CheckCircle2, 
  Clock, 
  Phone, 
  RotateCcw, 
  AlertTriangle,
  Receipt,
  CreditCard,
  ShieldCheck
} from 'lucide-react';
import { useAppStore } from '../stores/useAppStore';
import { useCartStore } from '../stores/useCartStore';
import { useAdminStore } from '../stores/useAdminStore';
import { getProductStock } from '../utils/productUtils';

export const OrderDetailScreen: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const { orders } = useAppStore();
  const { addItem, setCartDrawerOpen, requestBranchSwitch } = useCartStore();
  const { products } = useAdminStore();

  const [reorderFeedback, setReorderFeedback] = useState<string | null>(null);

  const order = orders.find(o => o.id === orderId) || orders.find(o => o.orderNumber === orderId);

  if (!order) {
    return (
      <div className="max-w-md mx-auto p-12 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-[#f8f3e8] border border-[#e8ded0] flex items-center justify-center mx-auto text-[#92722a]">
          <Receipt className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-stone-900 font-serif">Order Not Found</h2>
        <p className="text-xs text-stone-500">
          We could not find any active or past order with reference <strong className="font-mono">{orderId}</strong>.
        </p>
        <button
          onClick={() => navigate('/orders')}
          className="py-2.5 px-6 bg-forest-900 hover:bg-forest-800 text-amber-300 font-bold text-xs rounded-xl transition-all shadow-xs"
        >
          Return to My Orders
        </button>
      </div>
    );
  }

  // Reorder Handler
  const handleReorder = () => {
    setReorderFeedback(null);

    const branchRecord = useAppStore.getState().branches.find(b => b.id === order.branchId);
    if (branchRecord) {
      const allowed = requestBranchSwitch(branchRecord);
      if (!allowed) return;
    }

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
          ? `Added ${addedCount} items to your basket (${outOfStockCount} items currently out of stock).`
          : `Added all ${addedCount} items to your basket!`
      );
      setCartDrawerOpen(true);
    } else {
      setReorderFeedback('None of these items are currently in stock at this branch.');
    }
  };

  const isCancelled = order.status === 'cancelled';

  // Standard steps depending on deliveryType
  const templateSteps = order.deliveryType === 'delivery' ? [
    { status: 'placed', label: 'Order Placed', desc: 'Received & verified' },
    { status: 'confirmed', label: 'Confirmed', desc: 'Accepted by branch' },
    { status: 'preparing', label: 'Packing', desc: 'Fresh groceries packed' },
    { status: 'out_for_delivery', label: 'Out for Delivery', desc: 'Dispatched to address' },
    { status: 'delivered', label: 'Delivered', desc: 'Order completed' }
  ] : [
    { status: 'placed', label: 'Order Placed', desc: 'Received & verified' },
    { status: 'confirmed', label: 'Confirmed', desc: 'Accepted by branch' },
    { status: 'preparing', label: 'Packing', desc: 'Fresh groceries packed' },
    { status: 'ready_for_pickup', label: 'Ready for Pickup', desc: 'At store counter' },
    { status: 'picked_up', label: 'Picked Up', desc: 'Collected by customer' }
  ];

  // Helper to get step status & timestamp
  const getStepData = (stepStatus: string) => {
    const entry = (order.timeline || []).find(t => t.status === stepStatus);
    if (entry) {
      return { completed: entry.completed, timestamp: entry.timestamp, desc: entry.description };
    }
    return { completed: false, timestamp: null, desc: null };
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#e8ded0] pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/orders')}
            className="p-2 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-[#f1e8d8] transition-colors"
            aria-label="Back to orders"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight font-serif">
                Order {order.orderNumber}
              </h1>
              {order.isDemo && (
                <span className="text-[10px] uppercase font-bold text-stone-500 bg-[#f1e8d8] px-2 py-0.5 rounded">
                  Demonstration
                </span>
              )}
            </div>
            <p className="text-xs text-stone-500">
              Placed on {new Date(order.createdAt).toLocaleDateString('sv-SE', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>
        </div>

        {/* Reorder Button */}
        <button
          onClick={handleReorder}
          className="py-2.5 px-4 rounded-xl bg-forest-900 hover:bg-forest-800 text-amber-300 text-xs font-bold border border-forest-800 transition-all flex items-center gap-1.5 shadow-2xs active:scale-95 self-start sm:self-auto"
        >
          <RotateCcw className="w-4 h-4 text-amber-300" />
          <span>Reorder Items</span>
        </button>
      </div>

      {/* Reorder Feedback Banner */}
      {reorderFeedback && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-900 font-semibold flex items-center gap-2.5 shadow-xs animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
          <span>{reorderFeedback}</span>
        </div>
      )}

      {/* Visual Progress Timeline */}
      <div className="bg-[#fefdfb] rounded-3xl border border-[#e8ded0] p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-stone-900 text-base font-serif flex items-center gap-2">
            <Clock className="w-4 h-4 text-forest-800" />
            <span>Order Progress Timeline</span>
          </h2>
          <span className="text-xs text-stone-500 font-medium">
            Fulfillment: <strong className="text-stone-900 capitalize">{order.deliveryType === 'delivery' ? 'Home Delivery' : 'Store Pickup'}</strong>
          </span>
        </div>

        {isCancelled ? (
          /* Cancelled Notice */
          <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200 space-y-2">
            <div className="flex items-center gap-2 text-rose-800 font-bold text-sm">
              <AlertTriangle className="w-5 h-5 text-rose-600" />
              <span>This order has been cancelled</span>
            </div>
            <p className="text-xs text-rose-700">
              Reason: {order.cancellationReason || 'Cancelled by store administration'}.
            </p>
          </div>
        ) : (
          /* Visual Stepper */
          <div className="relative pt-2">
            {/* Desktop Horizontal Stepper */}
            <div className="hidden sm:grid sm:grid-cols-5 gap-2 relative">
              {templateSteps.map((step, idx) => {
                const data = getStepData(step.status);
                const isCurrent = order.status === step.status;

                return (
                  <div key={idx} className="flex flex-col items-center text-center relative z-10 space-y-2">
                    {/* Circle Node */}
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all shadow-xs ${
                      data.completed
                        ? 'bg-forest-900 text-amber-300'
                        : isCurrent
                          ? 'bg-amber-400 text-stone-950 ring-4 ring-amber-100 animate-pulse font-black'
                          : 'bg-[#f0e8d8] text-stone-400 border border-[#e4d8c2]'
                    }`}>
                      {data.completed ? '✓' : idx + 1}
                    </div>

                    {/* Step Title & Timestamp */}
                    <div className="space-y-0.5">
                      <p className={`text-xs font-bold leading-tight ${data.completed || isCurrent ? 'text-stone-900' : 'text-stone-400'}`}>
                        {step.label}
                      </p>
                      <p className="text-[10px] text-stone-500">
                        {data.timestamp || step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile Vertical Stepper */}
            <div className="sm:hidden space-y-5 pl-2 border-l-2 border-[#e8ded0] ml-4">
              {templateSteps.map((step, idx) => {
                const data = getStepData(step.status);
                const isCurrent = order.status === step.status;

                return (
                  <div key={idx} className="relative pl-6 space-y-0.5">
                    <span className={`absolute -left-[13px] top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      data.completed
                        ? 'bg-forest-900 text-amber-300'
                        : isCurrent
                          ? 'bg-amber-400 text-stone-950 ring-2 ring-amber-100 animate-pulse'
                          : 'bg-[#f0e8d8] text-stone-400 border border-[#e4d8c2]'
                    }`}>
                      {data.completed ? '✓' : idx + 1}
                    </span>
                    <p className={`text-xs font-bold ${data.completed || isCurrent ? 'text-stone-900' : 'text-stone-400'}`}>
                      {step.label}
                    </p>
                    <p className="text-[11px] text-stone-500">
                      {data.timestamp ? `Completed at ${data.timestamp}` : step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Two Column Layout: Store Info & Customer/Delivery Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Fulfilling Branch Card */}
        <div className="bg-[#fefdfb] rounded-3xl border border-[#e8ded0] p-5 sm:p-6 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#92722a]">
            <Store className="w-4 h-4 text-forest-800" />
            <span>Fulfilling Branch</span>
          </div>

          <div>
            <h3 className="font-bold text-stone-900 text-base font-serif">{order.branchName}</h3>
            <p className="text-xs text-stone-500 mt-0.5">{order.branchAddress}</p>
          </div>

          <div className="pt-2 border-t border-[#eee5d4] text-xs text-stone-600 space-y-1.5">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#92722a]" />
              <span>Contact store: info@bharatlivs.com</span>
            </div>
            <div className="flex items-center gap-2 text-stone-500">
              <ShieldCheck className="w-3.5 h-3.5 text-forest-800" />
              <span>Direct inventory dispatch from physical store</span>
            </div>
          </div>
        </div>

        {/* Customer & Delivery / Pickup Card */}
        <div className="bg-[#fefdfb] rounded-3xl border border-[#e8ded0] p-5 sm:p-6 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#92722a]">
            {order.deliveryType === 'delivery' ? (
              <Truck className="w-4 h-4 text-forest-800" />
            ) : (
              <Store className="w-4 h-4 text-purple-800" />
            )}
            <span>{order.deliveryType === 'delivery' ? 'Delivery Destination' : 'Pickup Information'}</span>
          </div>

          <div>
            <h3 className="font-bold text-stone-900 text-base font-serif">{order.customer.fullName}</h3>
            <p className="text-xs text-stone-500 mt-0.5">Phone: {order.customer.phone}</p>
          </div>

          <div className="pt-2 border-t border-[#eee5d4] text-xs text-stone-600 space-y-1">
            {order.deliveryType === 'delivery' ? (
              <>
                <p><strong>Address:</strong> {order.customer.address}, {order.customer.postalCode} {order.customer.city}</p>
                {order.customer.doorCode && <p className="text-stone-500">Door code: {order.customer.doorCode}</p>}
                {order.customer.deliveryNotes && <p className="text-stone-500">Notes: {order.customer.deliveryNotes}</p>}
              </>
            ) : (
              <>
                <p><strong>Pickup Counter:</strong> {order.branchName}</p>
                <p className="text-stone-500">Please provide your mobile number at the store counter upon arrival.</p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Purchased Items & Price Breakdown */}
      <div className="bg-[#fefdfb] rounded-3xl border border-[#e8ded0] p-6 sm:p-8 shadow-sm space-y-6">
        <h3 className="font-bold text-stone-900 text-base font-serif">
          Items in this Order ({order.items.length})
        </h3>

        <div className="divide-y divide-[#eee5d4]">
          {order.items.map((item, idx) => (
            <div key={idx} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-b from-[#f8f4ec] to-[#f1e9da] border border-[#e8ded0] p-1 flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/categories/rice-flour.jpg';
                    }}
                  />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-black text-[#92722a] uppercase tracking-wider">{item.brand}</span>
                  <h4 className="font-bold text-stone-900 text-xs sm:text-sm truncate font-serif">{item.name}</h4>
                  <p className="text-xs text-stone-500 font-mono mt-0.5">{item.weight} • {item.quantity} pcs</p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="font-black text-stone-950 text-sm sm:text-base font-serif">
                  {item.priceSek * item.quantity} kr
                </span>
                <span className="text-[11px] text-stone-400 block font-normal">
                  ({item.priceSek} kr / unit)
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing Breakdown */}
        <div className="pt-4 border-t border-[#eee5d4] space-y-2 text-xs sm:text-sm text-stone-600">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-bold text-stone-900">{order.subtotalSek} SEK</span>
          </div>

          <div className="flex justify-between">
            <span>Delivery Fee</span>
            <span>
              {order.deliveryFeeSek === 0 ? (
                <span className="font-bold text-emerald-800">FREE</span>
              ) : (
                `${order.deliveryFeeSek} SEK`
              )}
            </span>
          </div>

          <div className="flex justify-between text-base sm:text-lg font-black text-stone-950 pt-3 border-t border-[#e8ded0] font-serif">
            <span>Total Paid (inkl. moms)</span>
            <span className="text-stone-950 font-serif">{order.totalSek} SEK</span>
          </div>
        </div>

        {/* Payment Receipt Strip */}
        <div className="p-4 bg-[#f8f3e8] rounded-2xl border border-[#e4d8c2] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-700">
          <div className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-forest-800" />
            <span>Payment Method: <strong className="uppercase text-stone-900">{order.paymentMethod}</strong></span>
          </div>
          <span className="text-emerald-900 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            ✓ Payment Authorized
          </span>
        </div>
      </div>

      {/* Demo Disclosure Notice */}
      <div className="text-center text-xs text-stone-400 py-2">
        <p>Demonstration Order • Not a genuine purchase.</p>
        <p className="mt-1">Status updates are stored locally. Cross-device tracking requires a shared backend database.</p>
      </div>
    </div>
  );
};
