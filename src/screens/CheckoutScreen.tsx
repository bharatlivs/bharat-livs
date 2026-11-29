import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Store, 
  Truck, 
  CreditCard, 
  Smartphone, 
  Receipt, 
  CheckCircle2, 
  ShieldCheck, 
  AlertCircle,
  Ban,
  Phone
} from 'lucide-react';
import { useCartStore } from '../stores/useCartStore';
import { useAppStore, createInitialTimeline } from '../stores/useAppStore';
import { useAuthStore } from '../stores/useAuthStore';
import { DeliveryType, PaymentMethod, Order } from '../types';

export const CheckoutScreen: React.FC = () => {
  const navigate = useNavigate();
  const { items, getSubtotal, clearCart } = useCartStore();
  const { getSelectedBranch, addOrder } = useAppStore();
  const { user } = useAuthStore();

  const currentBranch = getSelectedBranch();
  const subtotal = getSubtotal();

  // If user hits checkout with empty cart, redirect back
  if (items.length === 0) {
    return (
      <div className="max-w-md mx-auto p-6 text-center space-y-4 pt-20">
        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
          <Truck className="w-8 h-8" />
        </div>
        <h2 className="text-lg font-bold text-slate-900">Your basket is empty</h2>
        <p className="text-xs text-slate-500">Please add grocery items before proceeding to checkout.</p>
        <button
          onClick={() => navigate('/home')}
          className="py-2.5 px-6 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-sm"
        >
          Return to Store
        </button>
      </div>
    );
  }

  // Pre-fill fields from user
  const initialDeliveryType: DeliveryType = currentBranch.deliveryAvailable ? 'delivery' : currentBranch.pickupAvailable ? 'pickup' : 'delivery';
  const [deliveryType, setDeliveryType] = useState<DeliveryType>(initialDeliveryType);
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '+46 7');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [city, setCity] = useState(currentBranch.city || 'Stockholm');
  const [doorCode, setDoorCode] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('swish');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  // Mobile Verification Guard
  if (!user || (!user.isPhoneVerified && !user.emailVerified)) {
    return (
      <div className="max-w-md mx-auto p-6 text-center space-y-4 pt-20">
        <div className="w-16 h-16 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center mx-auto text-rose-600 shadow-sm">
          <Phone className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-black text-stone-900 font-serif tracking-tight">Verification Required</h2>
        <p className="text-sm text-stone-600 leading-relaxed max-w-sm mx-auto">
          To ensure secure deliveries, please verify your mobile number or email address before checking out.
        </p>
        <button
          onClick={() => navigate('/login')}
          className="mt-4 py-3.5 px-8 w-full bg-forest-900 hover:bg-forest-800 text-amber-300 font-bold text-sm rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 border border-forest-800"
        >
          <Smartphone className="w-4 h-4" />
          <span>Verify Account</span>
        </button>
      </div>
    );
  }

  // Calculations
  const isFreeDelivery = currentBranch.freeDeliveryThresholdSek 
    ? subtotal >= currentBranch.freeDeliveryThresholdSek 
    : false;
  const configuredDeliveryFee = currentBranch.deliveryFeeSek ?? 0;
  const deliveryFee = deliveryType === 'pickup' ? 0 : (isFreeDelivery ? 0 : configuredDeliveryFee);
  const total = subtotal + deliveryFee;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    // Rule: Inactive branches CANNOT be checked out from
    if (!currentBranch.isActive) {
      setFormError(`"${currentBranch.name}" is currently inactive. Please switch to an active store branch to complete your order.`);
      return;
    }

    if (deliveryType === 'delivery' && !currentBranch.deliveryAvailable) {
      setFormError('Home delivery is not supported by this branch. Please choose Store Pickup.');
      return;
    }

    if (deliveryType === 'pickup' && !currentBranch.pickupAvailable) {
      setFormError('Store pickup is not supported by this branch. Please choose Home Delivery.');
      return;
    }

    // Validations
    if (!fullName.trim()) {
      setFormError('Please enter your full name');
      return;
    }
    if (!phone.trim() || phone.trim().length < 8) {
      setFormError('Please provide a valid Swedish mobile phone number (+46)');
      return;
    }
    if (deliveryType === 'delivery' && (!address.trim() || !postalCode.trim())) {
      setFormError('Please provide your complete delivery address and postal code');
      return;
    }

    setIsSubmitting(true);

    // Simulate order placement
    setTimeout(() => {
      const orderNumber = `BL-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const orderId = `ord-${Date.now()}`;

      const newOrder: Order = {
        id: orderId,
        orderNumber,
        branchId: currentBranch.id,
        branchName: currentBranch.name,
        branchAddress: currentBranch.address ? `${currentBranch.address}, ${currentBranch.postalCode || ''} ${currentBranch.city || ''}` : 'Details not configured yet',
        customer: {
          fullName,
          email: email || 'customer@example.se',
          phone,
          address: deliveryType === 'delivery' ? address : undefined,
          postalCode: deliveryType === 'delivery' ? postalCode : undefined,
          city: deliveryType === 'delivery' ? city : undefined,
          doorCode: doorCode || undefined,
          deliveryNotes: notes || undefined
        },
        deliveryType,
        paymentMethod,
        paymentStatus: 'paid',
        subtotalSek: subtotal,
        deliveryFeeSek: deliveryFee,
        totalSek: total,
        status: 'confirmed',
        items: items.map(item => ({
          productId: item.product.id,
          name: item.product.name,
          brand: item.product.brand,
          priceSek: item.product.priceSek,
          quantity: item.quantity,
          weight: item.product.weight,
          imageUrl: item.product.imageUrl
        })),
        createdAt: new Date().toISOString(),
        estimatedDeliveryWindow: deliveryType === 'delivery' ? (currentBranch.estimatedDeliveryTime || 'Standard Delivery') : 'Store Pickup',
        timeline: createInitialTimeline(deliveryType) as any,
        isDemo: true
      };

      addOrder(newOrder);
      clearCart();
      setIsSubmitting(false);
      navigate(`/order-confirmation/${orderId}`, { replace: true });
    }, 900);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 space-y-5 pb-16">
      {/* Header */}
      <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
        <button
          onClick={() => navigate(-1)}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-lg font-black text-slate-900">Checkout</h1>
          <p className="text-xs text-slate-500">Completing order from {currentBranch.name}</p>
        </div>
      </div>

      {/* Inactive Branch Alert */}
      {!currentBranch.isActive && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-start gap-3">
          <Ban className="w-5 h-5 text-rose-600 mt-0.5 shrink-0" />
          <div className="space-y-1">
            <h3 className="font-bold text-rose-900 text-sm">Store Branch Currently Inactive</h3>
            <p className="text-xs text-rose-700 leading-relaxed">
              "{currentBranch.name}" is currently inactive and cannot process orders. Please switch to an active branch to complete your order.
            </p>
            <button
              type="button"
              onClick={() => navigate('/branch')}
              className="mt-2 py-1.5 px-3 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold transition-colors inline-block"
            >
              Switch to Active Branch
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmitOrder} className="space-y-5">
        {/* Delivery or Store Pickup Toggle */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Fulfillment Method
          </label>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={!currentBranch.deliveryAvailable}
              onClick={() => setDeliveryType('delivery')}
              className={`p-3.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all text-center ${
                !currentBranch.deliveryAvailable
                  ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed opacity-60'
                  : deliveryType === 'delivery'
                    ? 'border-brand-600 bg-brand-50/70 text-brand-900 font-bold ring-2 ring-brand-500/20'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Truck className={`w-5 h-5 ${deliveryType === 'delivery' ? 'text-brand-600' : 'text-slate-400'}`} />
              <span className="text-xs">Home Delivery</span>
              <span className="text-[10px] text-slate-500 font-normal">
                {!currentBranch.deliveryAvailable
                  ? 'Not Available'
                  : isFreeDelivery
                    ? 'FREE'
                    : currentBranch.deliveryFeeSek !== null && currentBranch.deliveryFeeSek !== undefined
                      ? `${currentBranch.deliveryFeeSek} kr`
                      : 'Fee: Not configured'}
              </span>
            </button>

            <button
              type="button"
              disabled={!currentBranch.pickupAvailable}
              onClick={() => setDeliveryType('pickup')}
              className={`p-3.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all text-center ${
                !currentBranch.pickupAvailable
                  ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed opacity-60'
                  : deliveryType === 'pickup'
                    ? 'border-brand-600 bg-brand-50/70 text-brand-900 font-bold ring-2 ring-brand-500/20'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Store className={`w-5 h-5 ${deliveryType === 'pickup' ? 'text-brand-600' : 'text-slate-400'}`} />
              <span className="text-xs">Store Pickup</span>
              <span className="text-[10px] text-forest-700 font-bold">
                {!currentBranch.pickupAvailable ? 'Not Available' : 'Available'}
              </span>
            </button>
          </div>

          {deliveryType === 'pickup' && (
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 text-xs text-slate-600 space-y-1">
              <p className="font-bold text-slate-900">{currentBranch.name}</p>
              <p>{currentBranch.address || 'Address: Details not configured yet'}{currentBranch.city ? `, ${currentBranch.city}` : ''}</p>
              <p className="text-[11px] text-slate-500">Opening Hours: {currentBranch.openingHours || 'Details not configured yet'}</p>
            </div>
          )}
        </div>

        {/* Customer Information */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Contact Information
          </label>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Priya Sharma"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Swedish Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+46 70 123 45 67"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-600"
                />
                <span className="text-[10px] text-slate-400 mt-0.5 block">Used for SMS order updates and Swish</span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="name@example.se"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-600"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Address if Delivery */}
        {deliveryType === 'delivery' && (
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3 animate-fade-in">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Delivery Address in Sweden
            </label>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Street Address & Apartment No. *
                </label>
                <input
                  type="text"
                  required={deliveryType === 'delivery'}
                  placeholder="e.g. Storgatan 14, Lgh 1201"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Postal Code *
                  </label>
                  <input
                    type="text"
                    required={deliveryType === 'delivery'}
                    placeholder="e.g. 112 34"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required={deliveryType === 'delivery'}
                    placeholder="Stockholm"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Door Code / Intercom (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 1984"
                    value={doorCode}
                    onChange={(e) => setDoorCode(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Driver Note (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="Leave at door"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-forest-500/20 focus:border-forest-600"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Payment Methods */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Payment Method
          </label>

          <div className="space-y-2">
            {/* Swish */}
            <div
              onClick={() => setPaymentMethod('swish')}
              className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                paymentMethod === 'swish'
                  ? 'border-brand-600 bg-brand-50/60 ring-2 ring-brand-500/20'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center font-bold text-xs">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Swish</p>
                  <p className="text-[11px] text-slate-500">Fast Swedish mobile payment</p>
                </div>
              </div>
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === 'swish'}
                onChange={() => setPaymentMethod('swish')}
                className="text-brand-600 focus:ring-brand-500"
              />
            </div>

            {/* Card */}
            <div
              onClick={() => setPaymentMethod('card')}
              className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                paymentMethod === 'card'
                  ? 'border-brand-600 bg-brand-50/60 ring-2 ring-brand-500/20'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-xs">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Credit / Debit Card</p>
                  <p className="text-[11px] text-slate-500">Visa, Mastercard, Maestro</p>
                </div>
              </div>
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === 'card'}
                onChange={() => setPaymentMethod('card')}
                className="text-brand-600 focus:ring-brand-500"
              />
            </div>

            {/* Klarna */}
            <div
              onClick={() => setPaymentMethod('klarna')}
              className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                paymentMethod === 'klarna'
                  ? 'border-brand-600 bg-brand-50/60 ring-2 ring-brand-500/20'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-pink-50 text-pink-600 flex items-center justify-center font-bold text-xs">
                  <Receipt className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Klarna</p>
                  <p className="text-[11px] text-slate-500">Pay in 30 days or direct invoice</p>
                </div>
              </div>
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === 'klarna'}
                onChange={() => setPaymentMethod('klarna')}
                className="text-brand-600 focus:ring-brand-500"
              />
            </div>

            {/* Pay at Pickup (if pickup) */}
            {deliveryType === 'pickup' && (
              <div
                onClick={() => setPaymentMethod('cash_on_pickup')}
                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'cash_on_pickup'
                    ? 'border-brand-600 bg-brand-50/60 ring-2 ring-brand-500/20'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-xs">
                    <Store className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Pay at Store Counter</p>
                    <p className="text-[11px] text-slate-500">Pay when collecting your package</p>
                  </div>
                </div>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'cash_on_pickup'}
                  onChange={() => setPaymentMethod('cash_on_pickup')}
                  className="text-brand-600 focus:ring-brand-500"
                />
              </div>
            )}
          </div>
        </div>

        {/* Order Summary & Pricing */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Order Items ({items.length})
          </label>

          <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.product.id} className="py-2 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 truncate pr-2">
                  <span className="font-bold text-slate-500">{item.quantity}x</span>
                  <span className="text-slate-800 truncate">{item.product.name}</span>
                </div>
                <span className="font-bold text-slate-900 shrink-0">
                  {item.product.priceSek * item.quantity} kr
                </span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-[#eee5d4] space-y-1.5 text-xs text-stone-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-bold text-stone-900">{subtotal} SEK</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span>
                {deliveryFee === 0 ? (
                  <span className="font-bold text-emerald-800">FREE</span>
                ) : (
                  `${deliveryFee} SEK`
                )}
              </span>
            </div>
            <div className="flex justify-between text-base font-black text-stone-900 pt-2 border-t border-[#e8ded0] font-serif">
              <span>Total Price (moms incl.)</span>
              <span className="text-stone-950 font-black">{total} SEK</span>
            </div>
          </div>
        </div>

        {/* Error message */}
        {formError && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 text-xs text-red-700 font-medium animate-shake">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        {/* Demonstration Disclaimer */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
          <div className="space-y-1">
            <h3 className="font-bold text-amber-900 text-sm">Demonstration Checkout</h3>
            <p className="text-xs text-amber-800 leading-relaxed">
              Swish and card payments are simulations. No real payment will be charged, and orders placed here are demonstration orders, not genuine purchases.
            </p>
          </div>
        </div>

        {/* Place Order CTA */}
        <button
          type="submit"
          disabled={isSubmitting || !currentBranch.isActive}
          className="w-full py-4 px-6 bg-forest-900 hover:bg-forest-800 disabled:opacity-50 disabled:cursor-not-allowed text-amber-300 font-black text-sm sm:text-base rounded-2xl shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 border border-forest-800"
        >
          {isSubmitting ? (
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-amber-300 border-t-transparent rounded-full animate-spin" />
              <span>Processing Demo Order...</span>
            </div>
          ) : !currentBranch.isActive ? (
            <div className="flex items-center gap-2">
              <Ban className="w-5 h-5" />
              <span>Branch Inactive • Select Active Branch</span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-amber-300" />
              <span>Place Demo Order • {total} SEK</span>
            </div>
          )}
        </button>

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-forest-600" />
          <span>Simulated checkout preview for BHARAT Livs Sweden</span>
        </div>
      </form>
    </div>
  );
};
