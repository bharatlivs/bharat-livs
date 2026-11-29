import { create } from 'zustand';
import { Branch, Order, OrderStatus, OrderTimelineEntry } from '../types';
import { DEFAULT_BRANCHES } from '../config/branches';
import { DEMO_ORDERS } from '../data/demo-orders';
import { useNotificationStore } from './useNotificationStore';

interface AppState {
  branches: Branch[];
  selectedBranchId: string;
  hasSelectedBranch: boolean;
  orders: Order[];
  
  // Actions
  setSelectedBranch: (branchId: string) => void;
  getSelectedBranch: () => Branch;
  updateBranch: (branch: Branch) => void;
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus, reason?: string) => void;
  getOrderById: (orderId: string) => Order | undefined;
  resetBranchesToDefault: () => void;
  resetOrdersToDemo: () => void;
}

const STORAGE_BRANCH_KEY = 'bharat_livs_selected_branch_v3';
const STORAGE_BRANCHES_KEY = 'bharat_livs_branches_v3';
const STORAGE_ORDERS_KEY = 'bharat_livs_orders_v3';

// Initial state from localStorage or defaults
const getInitialBranches = (): Branch[] => {
  try {
    const saved = localStorage.getItem(STORAGE_BRANCHES_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0 && parsed[0]?.id?.includes('ganga')) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Error reading branches from storage', e);
  }
  return DEFAULT_BRANCHES;
};

const getInitialSelectedBranchId = (branches: Branch[]): string => {
  try {
    const saved = localStorage.getItem(STORAGE_BRANCH_KEY);
    if (saved) {
      const found = branches.find(b => b.id === saved);
      if (found && found.isActive) {
        return found.id;
      }
    }
  } catch (e) {
    console.warn('Error reading selected branch', e);
  }
  const firstActive = branches.find(b => b.isActive) || branches[0];
  return firstActive?.id || 'branch-ganga';
};

const getInitialOrders = (): Order[] => {
  try {
    const saved = localStorage.getItem(STORAGE_ORDERS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Error reading orders from storage', e);
  }
  return DEMO_ORDERS;
};

// Generates initial timeline for a new order
export const createInitialTimeline = (deliveryType: 'delivery' | 'pickup'): OrderTimelineEntry[] => {
  const now = new Date().toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' });
  
  if (deliveryType === 'delivery') {
    return [
      { status: 'placed', title: 'Order Placed', timestamp: now, completed: true },
      { status: 'confirmed', title: 'Order Confirmed', timestamp: 'Pending', completed: false },
      { status: 'preparing', title: 'Packing Groceries', timestamp: 'Pending', completed: false },
      { status: 'out_for_delivery', title: 'Out for Delivery', timestamp: 'Pending', completed: false },
      { status: 'delivered', title: 'Delivered', timestamp: 'Pending', completed: false },
    ];
  }

  return [
    { status: 'placed', title: 'Order Placed', timestamp: now, completed: true },
    { status: 'confirmed', title: 'Order Confirmed', timestamp: 'Pending', completed: false },
    { status: 'preparing', title: 'Packing Groceries', timestamp: 'Pending', completed: false },
    { status: 'ready_for_pickup', title: 'Ready for Store Pickup', timestamp: 'Pending', completed: false },
    { status: 'picked_up', title: 'Picked Up', timestamp: 'Pending', completed: false },
  ];
};

export const useAppStore = create<AppState>((set, get) => ({
  branches: getInitialBranches(),
  selectedBranchId: getInitialSelectedBranchId(getInitialBranches()),
  hasSelectedBranch: !!localStorage.getItem(STORAGE_BRANCH_KEY),
  orders: getInitialOrders(),

  setSelectedBranch: (branchId: string) => {
    const { branches } = get();
    const branch = branches.find(b => b.id === branchId);
    if (branch && !branch.isActive) return;

    localStorage.setItem(STORAGE_BRANCH_KEY, branchId);
    set({ selectedBranchId: branchId, hasSelectedBranch: true });
  },

  getSelectedBranch: () => {
    const { branches, selectedBranchId } = get();
    const found = branches.find(b => b.id === selectedBranchId);
    if (found) return found;

    const firstActive = branches.find(b => b.isActive);
    return firstActive || branches[0] || DEFAULT_BRANCHES[0];
  },

  updateBranch: (updatedBranch: Branch) => {
    set(state => {
      const newBranches = state.branches.map(b => (b.id === updatedBranch.id ? updatedBranch : b));
      localStorage.setItem(STORAGE_BRANCHES_KEY, JSON.stringify(newBranches));

      let newSelectedId = state.selectedBranchId;
      if (updatedBranch.id === state.selectedBranchId && !updatedBranch.isActive) {
        const nextActive = newBranches.find(b => b.isActive);
        if (nextActive) {
          newSelectedId = nextActive.id;
          localStorage.setItem(STORAGE_BRANCH_KEY, nextActive.id);
        }
      }

      return { branches: newBranches, selectedBranchId: newSelectedId };
    });
  },

  resetBranchesToDefault: () => {
    localStorage.setItem(STORAGE_BRANCHES_KEY, JSON.stringify(DEFAULT_BRANCHES));
    set({
      branches: DEFAULT_BRANCHES,
      selectedBranchId: DEFAULT_BRANCHES[0].id
    });
  },

  addOrder: (order: Order) => {
    const newOrders = [order, ...get().orders];
    localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(newOrders));
    set({ orders: newOrders });

    // Generate placement notification
    useNotificationStore.getState().addNotificationForOrder(
      order,
      order.status,
      `Your order ${order.orderNumber} has been received by ${order.branchName}.`
    );
  },

  updateOrderStatus: (orderId: string, status: OrderStatus, reason?: string) => {
    const currentOrders = get().orders;
    const targetOrder = currentOrders.find(o => o.id === orderId);
    if (!targetOrder) return;

    const timestamp = new Date().toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' });

    // Update timeline
    let updatedTimeline = [...(targetOrder.timeline || [])];

    if (status === 'cancelled') {
      updatedTimeline.push({
        status: 'cancelled',
        title: 'Order Cancelled',
        description: reason || 'Cancelled by store administration',
        timestamp,
        completed: true
      });
    } else {
      // Mark matching step and all prior steps as completed
      let foundStep = false;
      updatedTimeline = updatedTimeline.map(step => {
        if (step.status === status) {
          foundStep = true;
          return { ...step, timestamp, completed: true };
        }
        if (!foundStep) {
          return { ...step, completed: true };
        }
        return step;
      });

      // If status wasn't in template, append
      if (!foundStep) {
        updatedTimeline.push({
          status,
          title: status.replace(/_/g, ' ').toUpperCase(),
          timestamp,
          completed: true
        });
      }
    }

    const updatedOrder: Order = {
      ...targetOrder,
      status,
      updatedAt: new Date().toISOString(),
      cancellationReason: status === 'cancelled' ? (reason || 'Cancelled by administration') : targetOrder.cancellationReason,
      timeline: updatedTimeline
    };

    const newOrders = currentOrders.map(o => (o.id === orderId ? updatedOrder : o));
    localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(newOrders));
    set({ orders: newOrders });

    // Generate notification for customer
    useNotificationStore.getState().addNotificationForOrder(updatedOrder, status);
  },

  getOrderById: (orderId: string) => {
    return get().orders.find(o => o.id === orderId);
  },

  resetOrdersToDemo: () => {
    localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(DEMO_ORDERS));
    set({ orders: DEMO_ORDERS });
  }
}));

// Cross-tab real-time synchronization within the same browser session
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_ORDERS_KEY && e.newValue) {
      try {
        const updated = JSON.parse(e.newValue);
        if (Array.isArray(updated)) {
          useAppStore.setState({ orders: updated });
        }
      } catch {}
    }
    if (e.key === STORAGE_BRANCHES_KEY && e.newValue) {
      try {
        const updated = JSON.parse(e.newValue);
        if (Array.isArray(updated)) {
          useAppStore.setState({ branches: updated });
        }
      } catch {}
    }
  });
}
