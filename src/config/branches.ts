import { Branch } from '../types';

/**
 * VERIFIED BHARAT LIVS BRANCH RECORDS
 * Three physical branches operating in Sweden:
 * - Bharat Livs Ganga (Solna)
 * - Bharat Livs Kaveri (Södertälje)
 * - Bharat Livs Järfälla (Järfälla)
 *
 * NOTE:
 * - Järfälla street address is not yet verified; displays "Details not configured yet".
 * - Opening hours & delivery charges are not yet verified; displays "Please contact store".
 * - All details are independently configurable per branch via the Admin Dashboard.
 */
export const DEFAULT_BRANCHES: Branch[] = [
  {
    id: 'branch-ganga',
    code: 'BL-GANGA',
    name: 'Bharat Livs Ganga',
    city: 'Solna',
    postalCode: '171 69',
    address: 'Arvid Tydéns allé 10',
    country: 'Sweden',
    phone: '+46 76 600 00 44',
    email: 'info@bharatlivs.com',
    openingHours: '', // unverified -> shows "Please contact store"
    deliveryAvailable: true,
    pickupAvailable: true,
    deliveryFeeSek: null, // unverified -> shows "Please contact store"
    freeDeliveryThresholdSek: null,
    estimatedDeliveryTime: '',
    isActive: true,
    badge: 'Solna'
  },
  {
    id: 'branch-kaveri',
    code: 'BL-KAVERI',
    name: 'Bharat Livs Kaveri',
    city: 'Södertälje',
    postalCode: '151 34',
    address: 'Ängsgatan 1A',
    country: 'Sweden',
    phone: '+46 76 600 00 46',
    email: 'info@bharatlivs.com',
    openingHours: '', // unverified -> shows "Please contact store"
    deliveryAvailable: true,
    pickupAvailable: true,
    deliveryFeeSek: null,
    freeDeliveryThresholdSek: null,
    estimatedDeliveryTime: '',
    isActive: true,
    badge: 'Södertälje'
  },
  {
    id: 'branch-jarfalla',
    code: 'BL-JARFALLA',
    name: 'Bharat Livs Järfälla',
    city: 'Järfälla',
    postalCode: '',
    address: '', // unverified -> shows "Details not configured yet"
    country: 'Sweden',
    phone: '+46 76 600 00 45',
    email: 'info@bharatlivs.com',
    openingHours: '', // unverified -> shows "Please contact store"
    deliveryAvailable: true,
    pickupAvailable: true,
    deliveryFeeSek: null,
    freeDeliveryThresholdSek: null,
    estimatedDeliveryTime: '',
    isActive: true,
    badge: 'Järfälla'
  }
];

export const APP_CONFIG = {
  appName: 'BHARAT Livs',
  tagline: 'Authentic Indian Grocery Supermarket',
  country: 'Sweden',
  currency: 'SEK',
  currencySymbol: 'kr',
  supportEmail: 'info@bharatlivs.com',
  paymentMethods: [
    { id: 'swish', name: 'Swish', description: 'Fast Swedish Mobile Payment', icon: 'smartphone' },
    { id: 'card', name: 'Credit / Debit Card', description: 'Visa, Mastercard, Maestro', icon: 'credit-card' },
    { id: 'klarna', name: 'Klarna', description: 'Pay in 30 days or invoice', icon: 'receipt' },
    { id: 'cash_on_pickup', name: 'Pay at Store Pickup', description: 'Card or cash at counter', icon: 'store' }
  ]
};
