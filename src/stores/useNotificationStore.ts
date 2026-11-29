import { create } from 'zustand';
import { AppNotification, Order, OrderStatus } from '../types';

interface NotificationState {
  notifications: AppNotification[];
  isNotificationCenterOpen: boolean;
  
  // Actions
  setNotificationCenterOpen: (open: boolean) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
  addNotificationForOrder: (order: Order, status: OrderStatus, customMessage?: string) => void;
  getUnreadCount: () => number;
}

const STORAGE_NOTIFICATIONS_KEY = 'bharat_livs_notifications_v1';

const INITIAL_DEMO_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    orderId: 'ord-demo-kaveri-2',
    orderNumber: 'BL-2026-7819',
    branchName: 'Bharat Livs Kaveri',
    status: 'ready_for_pickup',
    title: 'Ready for Store Pickup',
    message: 'Your order is ready for pickup at Bharat Livs Kaveri (Ängsgatan 1A, Södertälje).',
    timestamp: '10m ago',
    isRead: false
  },
  {
    id: 'notif-2',
    orderId: 'ord-demo-ganga-1',
    orderNumber: 'BL-2026-8421',
    branchName: 'Bharat Livs Ganga',
    status: 'preparing',
    title: 'Groceries Being Prepared',
    message: 'Your groceries are being packed fresh at Bharat Livs Ganga (Solna).',
    timestamp: '15m ago',
    isRead: false
  },
  {
    id: 'notif-3',
    orderId: 'ord-demo-ganga-past-3',
    orderNumber: 'BL-2026-6214',
    branchName: 'Bharat Livs Ganga',
    status: 'delivered',
    title: 'Order Delivered',
    message: 'Your order was successfully delivered. Tack för att du handlar hos oss!',
    timestamp: '3 days ago',
    isRead: true
  }
];

const getInitialNotifications = (): AppNotification[] => {
  try {
    const saved = localStorage.getItem(STORAGE_NOTIFICATIONS_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.warn('Error reading notifications from storage', e);
  }
  return INITIAL_DEMO_NOTIFICATIONS;
};

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: getInitialNotifications(),
  isNotificationCenterOpen: false,

  setNotificationCenterOpen: (open) => set({ isNotificationCenterOpen: open }),

  markAsRead: (id) => {
    const updated = get().notifications.map(n => (n.id === id ? { ...n, isRead: true } : n));
    localStorage.setItem(STORAGE_NOTIFICATIONS_KEY, JSON.stringify(updated));
    set({ notifications: updated });
  },

  markAllAsRead: () => {
    const updated = get().notifications.map(n => ({ ...n, isRead: true }));
    localStorage.setItem(STORAGE_NOTIFICATIONS_KEY, JSON.stringify(updated));
    set({ notifications: updated });
  },

  clearAll: () => {
    localStorage.setItem(STORAGE_NOTIFICATIONS_KEY, JSON.stringify([]));
    set({ notifications: [] });
  },

  addNotificationForOrder: (order, status, customMessage) => {
    const current = get().notifications;
    
    // Deduplication check: do not add duplicate notification for the same order and status
    const existing = current.find(n => n.orderId === order.id && n.status === status);
    if (existing) return;

    let title = 'Order Update';
    let message = customMessage || `Order ${order.orderNumber} status changed to ${status}.`;

    switch (status) {
      case 'confirmed':
        title = 'Order Confirmed';
        message = `Your order ${order.orderNumber} has been confirmed by ${order.branchName}.`;
        break;
      case 'preparing':
        title = 'Groceries Being Prepared';
        message = `Your groceries for order ${order.orderNumber} are now being carefully packed.`;
        break;
      case 'out_for_delivery':
        title = 'Out for Delivery';
        message = `Your order ${order.orderNumber} is on its way to your delivery address.`;
        break;
      case 'delivered':
        title = 'Order Delivered';
        message = `Your order ${order.orderNumber} has been delivered. Tack för ditt köp!`;
        break;
      case 'ready_for_pickup':
        title = 'Ready for Store Pickup';
        message = `Your order ${order.orderNumber} is packed and ready for pickup at ${order.branchName}.`;
        break;
      case 'picked_up':
        title = 'Order Picked Up';
        message = `Order ${order.orderNumber} has been collected. Tack för ditt köp!`;
        break;
      case 'cancelled':
        title = 'Order Cancelled';
        message = `Order ${order.orderNumber} has been cancelled.`;
        break;
    }

    const newNotification: AppNotification = {
      id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      orderId: order.id,
      orderNumber: order.orderNumber,
      branchName: order.branchName,
      status,
      title,
      message,
      timestamp: 'Just now',
      isRead: false
    };

    const updated = [newNotification, ...current];
    localStorage.setItem(STORAGE_NOTIFICATIONS_KEY, JSON.stringify(updated));
    set({ notifications: updated });
  },

  getUnreadCount: () => {
    return get().notifications.filter(n => !n.isRead).length;
  }
}));

// Cross-tab real-time notification synchronization within the same browser session
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_NOTIFICATIONS_KEY && e.newValue) {
      try {
        const updated = JSON.parse(e.newValue);
        if (Array.isArray(updated)) {
          useNotificationStore.setState({ notifications: updated });
        }
      } catch {}
    }
  });
}
