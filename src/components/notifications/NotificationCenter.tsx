import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bell, 
  X, 
  CheckCheck, 
  Package, 
  Clock, 
  Store, 
  Truck, 
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import { useNotificationStore } from '../../stores/useNotificationStore';
import { AppNotification } from '../../types';

export const NotificationCenter: React.FC = () => {
  const navigate = useNavigate();
  const { 
    notifications, 
    isNotificationCenterOpen, 
    setNotificationCenterOpen, 
    markAsRead, 
    markAllAsRead, 
    clearAll 
  } = useNotificationStore();

  if (!isNotificationCenterOpen) return null;

  const handleNotificationClick = (notif: AppNotification) => {
    markAsRead(notif.id);
    setNotificationCenterOpen(false);
    navigate(`/orders/${notif.orderId}`);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Store className="w-4 h-4 text-sky-600" />;
      case 'preparing':
        return <Package className="w-4 h-4 text-amber-600" />;
      case 'out_for_delivery':
      case 'delivered':
        return <Truck className="w-4 h-4 text-forest-600" />;
      case 'ready_for_pickup':
      case 'picked_up':
        return <Store className="w-4 h-4 text-purple-600" />;
      case 'cancelled':
        return <AlertTriangle className="w-4 h-4 text-rose-600" />;
      default:
        return <Clock className="w-4 h-4 text-slate-500" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={() => setNotificationCenterOpen(false)}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity duration-300"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-forest-50 text-forest-700">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-extrabold text-slate-900 text-base font-serif">Notifications</h2>
                <p className="text-[11px] text-slate-500">Order updates & store announcements</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {notifications.some(n => !n.isRead) && (
                <button
                  onClick={markAllAsRead}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-forest-700 hover:bg-slate-100 transition-colors text-xs font-semibold flex items-center gap-1"
                  title="Mark all as read"
                >
                  <CheckCheck className="w-4 h-4" />
                  <span className="hidden sm:inline">Mark read</span>
                </button>
              )}
              <button
                onClick={() => setNotificationCenterOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Notification List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {/* Optional Push Notification Banner */}
            {typeof window !== 'undefined' && 'Notification' in window && Notification.permission !== 'granted' && (
              <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center justify-between gap-3 text-xs">
                <div>
                  <p className="font-bold text-slate-800">Browser Push Alerts</p>
                  <p className="text-[11px] text-slate-500">Get order status updates even when the app is closed</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    if (Notification.permission === 'default') {
                      await Notification.requestPermission();
                    }
                  }}
                  className="py-1 px-2.5 bg-forest-700 hover:bg-forest-800 text-white rounded-lg text-[11px] font-bold shrink-0 transition-colors"
                >
                  Enable
                </button>
              </div>
            )}

            {notifications.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3 text-slate-400">
                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center">
                  <Bell className="w-8 h-8 stroke-[1.5]" />
                </div>
                <h3 className="font-bold text-slate-800 text-sm">No notifications yet</h3>
                <p className="text-xs text-slate-500 max-w-xs">
                  Updates about your orders from Bharat Livs Ganga, Kaveri, and Järfälla will appear here.
                </p>
              </div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => handleNotificationClick(notif)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex gap-3.5 items-start ${
                    !notif.isRead
                      ? 'bg-forest-50/40 border-forest-200/80 hover:bg-forest-50/70 shadow-2xs'
                      : 'bg-white border-slate-200/70 hover:bg-slate-50'
                  }`}
                >
                  <div className="p-2 rounded-xl bg-white shadow-2xs border border-slate-100 shrink-0 mt-0.5">
                    {getStatusIcon(notif.status)}
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-bold text-slate-900 text-xs truncate">
                        {notif.title}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium shrink-0">
                        {notif.timestamp}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 leading-snug">
                      {notif.message}
                    </p>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] font-mono text-slate-400">
                        {notif.orderNumber}
                      </span>
                      <span className="text-[11px] font-bold text-forest-700 flex items-center gap-0.5">
                        <span>Track order</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>

                  {!notif.isRead && (
                    <span className="w-2 h-2 rounded-full bg-forest-600 shrink-0 mt-1.5" />
                  )}
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="p-4 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between text-xs text-slate-500">
              <span>{notifications.length} notifications</span>
              <button
                onClick={clearAll}
                className="text-slate-400 hover:text-red-600 font-medium transition-colors"
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
