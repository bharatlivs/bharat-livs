export interface Branch {
  id: string;
  name: string;
  code?: string;
  address?: string;
  postalCode?: string;
  city?: string;
  country?: string;
  phone?: string;
  email?: string;
  openingHours?: string;
  deliveryAvailable: boolean;
  pickupAvailable: boolean;
  deliveryFeeSek?: number | null;
  freeDeliveryThresholdSek?: number | null;
  estimatedDeliveryTime?: string;
  isActive: boolean;
  badge?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export type CategoryId =
  | 'rice-flour'
  | 'lentils-beans'
  | 'spices-masalas'
  | 'snacks-sweets'
  | 'beverages'
  | 'oils-ghee'
  | 'pickles-chutneys'
  | 'frozen-ready-meals'
  | 'fruits-vegetables'
  | 'dairy-paneer'
  | 'household-pooja'
  | 'personal-care';

export interface Category {
  id: CategoryId;
  name: string;
  displayName: string;
  swedishName?: string;
  description: string;
  icon: string;
  imageUrl: string;
  itemCount?: number;
}

export interface Product {
  id: string;
  name: string;
  swedishName?: string;
  brand: string;
  categoryId: CategoryId;
  description: string;
  priceSek: number;
  originalPriceSek?: number;
  weight: string; // e.g., "1 kg", "5 kg", "500 g", "1 L"
  imageUrl: string;
  inStock: boolean;
  stockByBranch: Record<string, number>; // branchId -> stock
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isSpecialOffer?: boolean;
  dietary?: ('Vegetarian' | 'Vegan' | 'Gluten-Free' | 'Halal')[];
  originCountry?: string;
  isDemo?: boolean; // explicit flag distinguishing demo products
}

export interface CartItem {
  product: Product;
  quantity: number;
  branchId: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  brand: string;
  priceSek: number;
  quantity: number;
  weight: string;
  imageUrl: string;
}

export type DeliveryType = 'delivery' | 'pickup';
export type PaymentMethod = 'swish' | 'card' | 'klarna' | 'cash_on_pickup';

export type OrderStatus =
  | 'placed'
  | 'confirmed'
  | 'preparing'
  | 'out_for_delivery'
  | 'delivered'
  | 'ready_for_pickup'
  | 'picked_up'
  | 'cancelled'
  | 'pending'    // alias for placed
  | 'completed'; // alias for delivered/picked_up

export interface OrderTimelineEntry {
  status: OrderStatus;
  title: string;
  description?: string;
  timestamp: string;
  completed: boolean;
}

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string; // Swedish mobile e.g. +46 70 123 45 67
  address?: string;
  postalCode?: string;
  city?: string;
  doorCode?: string;
  deliveryNotes?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  branchId: string;
  branchName: string;
  branchAddress: string;
  customer: CustomerDetails;
  deliveryType: DeliveryType;
  paymentMethod: PaymentMethod;
  paymentStatus: 'paid' | 'pending';
  subtotalSek: number;
  deliveryFeeSek: number;
  totalSek: number;
  status: OrderStatus;
  items: OrderItem[];
  createdAt: string;
  updatedAt?: string;
  estimatedDeliveryWindow?: string;
  timeline: OrderTimelineEntry[];
  isDemo?: boolean;
  cancellationReason?: string;
}

export interface AppNotification {
  id: string;
  orderId: string;
  orderNumber: string;
  branchName: string;
  status: OrderStatus;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}

export interface CustomerUser {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  isPhoneVerified?: boolean;
  role: 'customer' | 'admin';
  createdAt: string;
  emailVerified: boolean;
}

export type AuthViewMode = 'login' | 'signup' | 'forgot-password' | 'verification-sent';
