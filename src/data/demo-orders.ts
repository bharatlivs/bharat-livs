import { Order } from '../types';

/**
 * SEED DEMO ORDERS
 * Realistic demonstration orders for testing customer tracking,
 * active vs past order history, status transitions, and re-ordering.
 * Clearly identified as demonstration data.
 */
export const DEMO_ORDERS: Order[] = [
  // 1. Active Home Delivery Order (Bharat Livs Ganga, Solna) - In "preparing"
  {
    id: 'ord-demo-ganga-1',
    orderNumber: 'BL-2026-8421',
    branchId: 'branch-ganga',
    branchName: 'Bharat Livs Ganga',
    branchAddress: 'Arvid Tydéns allé 10, 171 69 Solna',
    customer: {
      fullName: 'Aarav Patel',
      email: 'aarav.patel@example.se',
      phone: '+46 70 812 34 56',
      address: 'Råsundavägen 82, Lgh 1302',
      postalCode: '169 57',
      city: 'Solna',
      doorCode: '1428',
      deliveryNotes: 'Ring bell upon arrival'
    },
    deliveryType: 'delivery',
    paymentMethod: 'swish',
    paymentStatus: 'paid',
    subtotalSek: 398,
    deliveryFeeSek: 0,
    totalSek: 398,
    status: 'preparing',
    items: [
      {
        productId: 'prod-001',
        name: 'India Gate Feast Rozzana Basmati Rice',
        brand: 'India Gate',
        priceSek: 179,
        quantity: 1,
        weight: '5 kg',
        imageUrl: '/images/products/prod-001.jpg'
      },
      {
        productId: 'prod-002',
        name: 'Aashirvaad Superior MP Sharbati Atta',
        brand: 'Aashirvaad',
        priceSek: 129,
        quantity: 1,
        weight: '5 kg',
        imageUrl: '/images/products/prod-002.jpg'
      },
      {
        productId: 'prod-023',
        name: "Haldiram's Bikaneri Bhujia",
        brand: "Haldiram's",
        priceSek: 45,
        quantity: 2,
        weight: '400 g',
        imageUrl: '/images/products/prod-023.jpg'
      }
    ],
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(), // 45 mins ago
    updatedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    estimatedDeliveryWindow: 'Today, within 1 - 2 hours',
    timeline: [
      {
        status: 'placed',
        title: 'Order Placed',
        description: 'Payment verified via Swish',
        timestamp: '45 mins ago',
        completed: true
      },
      {
        status: 'confirmed',
        title: 'Order Confirmed',
        description: 'Accepted by Bharat Livs Ganga (Solna)',
        timestamp: '30 mins ago',
        completed: true
      },
      {
        status: 'preparing',
        title: 'Packing Groceries',
        description: 'Store associate is packing fresh groceries',
        timestamp: '15 mins ago',
        completed: true
      },
      {
        status: 'out_for_delivery',
        title: 'Out for Delivery',
        description: 'Dispatched with driver to Solna',
        timestamp: 'Pending dispatch',
        completed: false
      },
      {
        status: 'delivered',
        title: 'Delivered',
        description: 'Delivered to your address',
        timestamp: 'Pending delivery',
        completed: false
      }
    ],
    isDemo: true
  },

  // 2. Active Store Pickup Order (Bharat Livs Kaveri, Södertälje) - In "ready_for_pickup"
  {
    id: 'ord-demo-kaveri-2',
    orderNumber: 'BL-2026-7819',
    branchId: 'branch-kaveri',
    branchName: 'Bharat Livs Kaveri',
    branchAddress: 'Ängsgatan 1A, 151 34 Södertälje',
    customer: {
      fullName: 'Sunita Mehra',
      email: 'sunita.m@example.se',
      phone: '+46 76 123 98 76'
    },
    deliveryType: 'pickup',
    paymentMethod: 'card',
    paymentStatus: 'paid',
    subtotalSek: 268,
    deliveryFeeSek: 0,
    totalSek: 268,
    status: 'ready_for_pickup',
    items: [
      {
        productId: 'prod-034',
        name: 'Amul Pure Desi Ghee Tin',
        brand: 'Amul',
        priceSek: 169,
        quantity: 1,
        weight: '1 L',
        imageUrl: '/images/products/prod-034.jpg'
      },
      {
        productId: 'prod-051',
        name: 'Amul Malai Fresh Paneer Block',
        brand: 'Amul',
        priceSek: 49,
        quantity: 2,
        weight: '400 g',
        imageUrl: '/images/products/prod-051.jpg'
      }
    ],
    createdAt: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    estimatedDeliveryWindow: 'Ready for Collection',
    timeline: [
      {
        status: 'placed',
        title: 'Order Placed',
        description: 'Payment authorized via Card',
        timestamp: '1h 30m ago',
        completed: true
      },
      {
        status: 'confirmed',
        title: 'Order Confirmed',
        description: 'Accepted by Bharat Livs Kaveri',
        timestamp: '1h 10m ago',
        completed: true
      },
      {
        status: 'preparing',
        title: 'Order Packed',
        description: 'All items verified and bagged',
        timestamp: '25m ago',
        completed: true
      },
      {
        status: 'ready_for_pickup',
        title: 'Ready for Store Pickup',
        description: 'Available at store counter, Ängsgatan 1A, Södertälje',
        timestamp: '10m ago',
        completed: true
      },
      {
        status: 'picked_up',
        title: 'Picked Up',
        description: 'Customer collected groceries',
        timestamp: 'Awaiting customer arrival',
        completed: false
      }
    ],
    isDemo: true
  },

  // 3. Past Completed Delivery Order (Bharat Livs Ganga) - In "delivered"
  {
    id: 'ord-demo-ganga-past-3',
    orderNumber: 'BL-2026-6214',
    branchId: 'branch-ganga',
    branchName: 'Bharat Livs Ganga',
    branchAddress: 'Arvid Tydéns allé 10, 171 69 Solna',
    customer: {
      fullName: 'Aarav Patel',
      email: 'aarav.patel@example.se',
      phone: '+46 70 812 34 56',
      address: 'Råsundavägen 82, Lgh 1302',
      postalCode: '169 57',
      city: 'Solna'
    },
    deliveryType: 'delivery',
    paymentMethod: 'swish',
    paymentStatus: 'paid',
    subtotalSek: 175,
    deliveryFeeSek: 0,
    totalSek: 175,
    status: 'delivered',
    items: [
      {
        productId: 'prod-009',
        name: 'Tata Sampann Unpolished Toor Dal',
        brand: 'Tata Sampann',
        priceSek: 45,
        quantity: 2,
        weight: '1 kg',
        imageUrl: '/images/products/prod-009.jpg'
      },
      {
        productId: 'prod-015',
        name: 'MDH Deggi Mirch Powder',
        brand: 'MDH',
        priceSek: 24,
        quantity: 1,
        weight: '100 g',
        imageUrl: '/images/products/prod-015.jpg'
      },
      {
        productId: 'prod-029',
        name: 'Wagh Bakri Premium CTC Leaf Tea',
        brand: 'Wagh Bakri',
        priceSek: 59,
        quantity: 1,
        weight: '500 g',
        imageUrl: '/images/products/prod-029.jpg'
      }
    ],
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000 + 3 * 3600 * 1000).toISOString(),
    estimatedDeliveryWindow: 'Delivered',
    timeline: [
      {
        status: 'placed',
        title: 'Order Placed',
        timestamp: '3 days ago',
        completed: true
      },
      {
        status: 'confirmed',
        title: 'Confirmed by Branch',
        timestamp: '3 days ago',
        completed: true
      },
      {
        status: 'preparing',
        title: 'Packed',
        timestamp: '3 days ago',
        completed: true
      },
      {
        status: 'out_for_delivery',
        title: 'Out for Delivery',
        timestamp: '3 days ago',
        completed: true
      },
      {
        status: 'delivered',
        title: 'Delivered Successfully',
        description: 'Tack för att du handlar hos Bharat Livs!',
        timestamp: '3 days ago',
        completed: true
      }
    ],
    isDemo: true
  },

  // 4. Past Cancelled Order (Bharat Livs Järfälla)
  {
    id: 'ord-demo-jarfalla-past-4',
    orderNumber: 'BL-2026-5109',
    branchId: 'branch-jarfalla',
    branchName: 'Bharat Livs Järfälla',
    branchAddress: 'Järfälla, Sweden',
    customer: {
      fullName: 'Vikram Singh',
      email: 'vikram.s@example.se',
      phone: '+46 76 600 00 45',
      address: 'Järfällavägen 12',
      postalCode: '177 41',
      city: 'Järfälla'
    },
    deliveryType: 'delivery',
    paymentMethod: 'klarna',
    paymentStatus: 'pending',
    subtotalSek: 119,
    deliveryFeeSek: 0,
    totalSek: 119,
    status: 'cancelled',
    items: [
      {
        productId: 'prod-002',
        name: 'Aashirvaad Superior MP Sharbati Atta',
        brand: 'Aashirvaad',
        priceSek: 119,
        quantity: 1,
        weight: '5 kg',
        imageUrl: '/images/products/prod-002.jpg'
      }
    ],
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString(),
    estimatedDeliveryWindow: 'Cancelled',
    cancellationReason: 'Cancelled upon customer request before packing',
    timeline: [
      {
        status: 'placed',
        title: 'Order Placed',
        timestamp: '7 days ago',
        completed: true
      },
      {
        status: 'cancelled',
        title: 'Order Cancelled',
        description: 'Cancelled upon customer request before packing',
        timestamp: '7 days ago',
        completed: true
      }
    ],
    isDemo: true
  }
];
