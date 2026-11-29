import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  CheckCircle2, 
  Store, 
  Truck, 
  Clock 
} from 'lucide-react';
import { useAppStore } from '../stores/useAppStore';

export const OrderConfirmationScreen: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const { orders } = useAppStore();

  const order = orders.find(o => o.id === orderId) || orders[0];

  if (!order) {
    return (
      <div className="max-w-md mx-auto p-6 text-center space-y-4 pt-20">
        <h2 className="text-lg font-bold text-slate-800">Order not found</h2>
        <button
          onClick={() => navigate('/home')}
          className="py-2.5 px-6 bg-brand-600 text-white font-bold text-xs rounded-xl"
        >
          Return to Home
        </button>
      </div>
    );
  }

  // Tracking steps
  const steps = [
    { title: 'Order Placed', time: 'Just now', completed: true },
    { title: 'Confirmed by Branch', time: order.branchName, completed: true },
    { title: 'Packing Fresh Groceries', time: 'In progress', completed: false, current: true },
    { title: order.deliveryType === 'delivery' ? 'Out for Delivery' : 'Ready for Pickup', time: order.estimatedDeliveryWindow, completed: false }
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-6 pb-20">
      {/* Success banner */}
      <div className="bg-gradient-to-b from-forest-50 to-white p-6 rounded-3xl border border-forest-100 text-center space-y-3 shadow-xs">
        <div className="w-16 h-16 rounded-full bg-forest-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-forest-600/30">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-forest-700 bg-forest-100 px-3 py-1 rounded-full">
            Payment Confirmed • {order.paymentMethod.toUpperCase()}
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
            Tack för din beställning!
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Your order has been sent directly to <strong className="text-slate-900">{order.branchName}</strong>.
          </p>
        </div>

        <div className="inline-block p-2.5 bg-white rounded-xl border border-slate-200 text-xs">
          <span className="text-slate-400">Order Reference: </span>
          <strong className="text-brand-700 font-mono font-bold text-sm">{order.orderNumber}</strong>
        </div>
      </div>

      {/* Order Tracking Progress */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-brand-600" />
          <span>Live Order Status</span>
        </h3>

        <div className="space-y-4 pl-2 border-l-2 border-forest-500 ml-3">
          {steps.map((step, idx) => (
            <div key={idx} className="relative pl-6">
              <span className={`absolute -left-[17px] top-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold ${
                step.completed 
                  ? 'bg-forest-600 border-forest-600 text-white' 
                  : step.current 
                    ? 'bg-brand-600 border-brand-600 text-white animate-pulse' 
                    : 'bg-white border-slate-300 text-slate-400'
              }`}>
                {step.completed ? '✓' : idx + 1}
              </span>
              <div>
                <p className={`text-xs font-bold ${step.completed || step.current ? 'text-slate-900' : 'text-slate-400'}`}>
                  {step.title}
                </p>
                <p className="text-[11px] text-slate-500">{step.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Branch & Delivery Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
            <Store className="w-4 h-4 text-brand-600" />
            <span>Fulfilling Branch</span>
          </div>
          <p className="text-xs font-semibold text-slate-800">{order.branchName}</p>
          <p className="text-[11px] text-slate-500">{order.branchAddress}</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
            {order.deliveryType === 'delivery' ? (
              <Truck className="w-4 h-4 text-brand-600" />
            ) : (
              <Store className="w-4 h-4 text-forest-600" />
            )}
            <span>
              {order.deliveryType === 'delivery' ? 'Delivery Destination' : 'Store Pickup'}
            </span>
          </div>
          <p className="text-xs font-semibold text-slate-800">{order.customer.fullName}</p>
          <p className="text-[11px] text-slate-500">
            {order.deliveryType === 'delivery' 
              ? `${order.customer.address}, ${order.customer.postalCode} ${order.customer.city}`
              : `Pickup at store counter • ${order.customer.phone}`
            }
          </p>
        </div>
      </div>

      {/* Items list */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Purchased Items ({order.items.length})
        </h3>

        <div className="divide-y divide-slate-100">
          {order.items.map((item, idx) => (
            <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-10 h-10 rounded-lg object-cover bg-slate-50 border border-slate-100"
                />
                <div>
                  <p className="font-bold text-slate-800 line-clamp-1">{item.name}</p>
                  <p className="text-[11px] text-slate-400">{item.weight} • {item.quantity} pcs</p>
                </div>
              </div>
              <span className="font-bold text-slate-900">
                {item.priceSek * item.quantity} kr
              </span>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{order.subtotalSek} kr</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery Fee</span>
            <span>{order.deliveryFeeSek === 0 ? 'FREE' : `${order.deliveryFeeSek} kr`}</span>
          </div>
          <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
            <span>Total Paid (SEK)</span>
            <span className="text-brand-700">{order.totalSek} kr</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          onClick={() => navigate('/orders')}
          className="flex-1 py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-sm transition-all text-center"
        >
          View My Orders History
        </button>
        <button
          onClick={() => navigate('/home')}
          className="flex-1 py-3 px-4 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all text-center"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};
