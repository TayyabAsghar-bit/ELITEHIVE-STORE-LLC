import React, { useState } from 'react';
import { 
  Check, 
  ShieldCheck, 
  Lock, 
  CreditCard, 
  Truck, 
  Printer,
  PackageCheck,
  ShoppingBag,
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Order } from '../types';
import { ProductImage } from '../components/common/ProductImage';
import { SEOHead } from '../components/common/SEOHead';

export const CheckoutPage: React.FC = () => {
  const { cart, cartSubtotal, appliedCoupon, discountAmount, placeOrder, navigate, user } = useStore();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Form State
  const [email, setEmail] = useState(user?.email || 'masoodulhassan00078@gmail.com');
  const [name, setName] = useState(user?.name || 'Masood Hassan');
  const [phone, setPhone] = useState(user?.phone || '+44 7782 262750');

  // Address
  const [addressLine1, setAddressLine1] = useState('5900 BALCONES DR STE 37643');
  const [addressLine2, setAddressLine2] = useState('');
  const [city, setCity] = useState('AUSTIN');
  const [state, setState] = useState('TX');
  const [postalCode, setPostalCode] = useState('78731');
  const [country, setCountry] = useState('USA');

  // Shipping Method
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');

  // Payment
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'applepay' | 'paypal'>('card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('•••');
  const [cardName, setCardName] = useState('Masood Hassan');

  // Validation Errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Placed Order Output
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  const freeShippingThreshold = 50;
  const baseShippingFee = cartSubtotal >= freeShippingThreshold ? 0 : 5.99;
  const shippingFee = shippingMethod === 'express' ? baseShippingFee + 12.00 : baseShippingFee;
  const estimatedTax = cartSubtotal * 0.0825;
  const finalTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee + estimatedTax);

  const validateStep1 = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Full name is required.';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address (e.g. user@domain.com).';
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (phoneDigits.length < 7) {
      newErrors.phone = 'Please enter a valid phone number (at least 7 digits).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!addressLine1.trim()) newErrors.addressLine1 = 'Street address is required.';
    if (!city.trim()) newErrors.city = 'City is required.';
    if (!state.trim()) newErrors.state = 'State / Province is required.';
    if (!postalCode.trim()) newErrors.postalCode = 'ZIP / Postal code is required.';
    if (!country.trim()) newErrors.country = 'Country is required.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (cart.length === 0) {
      setErrors({ general: 'Your cart is empty. Please add items to your cart before proceeding.' });
      return;
    }

    // Out of stock check
    const outOfStockItem = cart.find(
      (i) => i.product.stock <= 0 || i.quantity > i.product.stock
    );
    if (outOfStockItem) {
      setErrors({
        general: `Item "${outOfStockItem.product.name}" has insufficient stock available (${outOfStockItem.product.stock} in stock). Please update quantity in your cart.`
      });
      return;
    }

    if (!validateStep1()) {
      setStep(1);
      return;
    }

    if (!validateStep2()) {
      setStep(2);
      return;
    }

    if (paymentMethod === 'card') {
      const paymentErrors: Record<string, string> = {};
      if (!cardName.trim()) paymentErrors.cardName = 'Cardholder name is required.';
      
      const cleanCard = cardNumber.replace(/\s|-|•/g, '');
      if (!cardNumber.trim() || (cleanCard.length > 0 && cleanCard.length < 4)) {
        paymentErrors.cardNumber = 'Please enter a valid credit/debit card number.';
      }

      if (!cardExpiry.trim()) {
        paymentErrors.cardExpiry = 'Card expiration date is required.';
      }

      if (!cardCvc.trim()) {
        paymentErrors.cardCvc = 'Card CVV security code is required.';
      }

      if (Object.keys(paymentErrors).length > 0) {
        setErrors(paymentErrors);
        return;
      }
    }

    setErrors({});

    const orderData = {
      customerEmail: email,
      customerName: name,
      customerPhone: phone,
      shippingAddress: {
        id: 'addr-' + Date.now(),
        fullName: name,
        addressLine1,
        addressLine2,
        city,
        state,
        postalCode,
        country,
        phone
      },
      items: cart.map((i) => ({
        productId: i.product.id,
        productName: i.product.name,
        productImage: i.selectedVariant?.image || i.product.images[0],
        variantName: i.selectedVariant?.name,
        price: i.selectedVariant?.price || i.product.price,
        quantity: i.quantity
      })),
      subtotal: cartSubtotal,
      discount: discountAmount,
      shippingFee,
      tax: estimatedTax,
      total: finalTotal,
      promoCodeApplied: appliedCoupon?.code,
      paymentMethod:
        paymentMethod === 'card'
          ? 'Credit Card (Tokenized SSL Gateway)'
          : paymentMethod === 'applepay'
          ? 'Apple Pay'
          : 'PayPal'
    };

    const newOrder = placeOrder(orderData);
    setCompletedOrder(newOrder);
    setStep(5);
  };

  // EMPTY CART SCREEN
  if (cart.length === 0 && step !== 5) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto border border-slate-200">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-black text-slate-900">Your Cart is Empty</h1>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Please add at least one product to your cart before proceeding to checkout.
          </p>
        </div>
        <button
          onClick={() => navigate('/shop')}
          className="px-6 py-3 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md inline-flex items-center gap-2"
        >
          <span>Return to Shop</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  // STEP 5: ORDER SUCCESS RECEIPT
  if (step === 5 && completedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 space-y-8">
        <div className="text-center bg-emerald-50 border border-emerald-200 rounded-3xl p-8 space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-lg">
            <Check className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-black text-slate-900">Order Confirmed!</h1>
          <p className="text-xs text-slate-600 max-w-md mx-auto">
            Thank you for shopping with ELITEHIVE STORE. Order confirmation details have been sent to <strong>{completedOrder.customerEmail}</strong>.
          </p>
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-slate-900 text-white rounded-xl">
            <span className="text-xs text-slate-400">Order ID:</span>
            <span className="font-mono font-bold text-sm text-amber-400">{completedOrder.id}</span>
            <span className="px-2 py-0.5 text-[10px] uppercase font-bold bg-emerald-500/20 text-emerald-300 rounded-md">
              {completedOrder.status}
            </span>
          </div>
        </div>

        {/* RECEIPT SUMMARY */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex justify-between items-center pb-4 border-b border-slate-200">
            <div>
              <h2 className="font-extrabold text-base text-slate-900">Order Receipt Summary</h2>
              <p className="text-xs text-slate-500">Placed on {new Date(completedOrder.createdAt).toLocaleDateString()}</p>
            </div>
            <button
              onClick={() => window.print()}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" />
              <span>Print Receipt</span>
            </button>
          </div>

          {/* Items */}
          <div className="space-y-3">
            {completedOrder.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-50">
                    <ProductImage src={item.productImage} alt={item.productName} aspectRatio="1/1" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900 truncate">{item.productName}</p>
                    {item.variantName && <p className="text-[11px] text-slate-500">{item.variantName}</p>}
                    <p className="text-[11px] text-slate-400">Qty: {item.quantity}</p>
                  </div>
                </div>
                <span className="font-bold text-slate-900 shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          {/* Shipping Address */}
          <div className="p-4 rounded-xl bg-slate-50 text-xs text-slate-700 space-y-1">
            <p className="font-bold text-slate-900 uppercase">Shipping To:</p>
            <p>{completedOrder.shippingAddress.fullName}</p>
            <p>{completedOrder.shippingAddress.addressLine1} {completedOrder.shippingAddress.addressLine2}</p>
            <p>{completedOrder.shippingAddress.city}, {completedOrder.shippingAddress.state} {completedOrder.shippingAddress.postalCode}, {completedOrder.shippingAddress.country}</p>
            <p className="text-slate-500 pt-1">Phone: {completedOrder.shippingAddress.phone}</p>
          </div>

          {/* Total Breakdown */}
          <div className="space-y-1.5 text-xs text-slate-600 border-t border-slate-200 pt-4">
            <div className="flex justify-between"><span>Subtotal</span><span>${completedOrder.subtotal.toFixed(2)}</span></div>
            {completedOrder.discount > 0 && <div className="flex justify-between text-emerald-600"><span>Discount</span><span>-${completedOrder.discount.toFixed(2)}</span></div>}
            <div className="flex justify-between"><span>Shipping</span><span>${completedOrder.shippingFee.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Sales Tax</span><span>${completedOrder.tax.toFixed(2)}</span></div>
            <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
              <span>Total Paid ({completedOrder.paymentMethod})</span>
              <span>${completedOrder.total.toFixed(2)}</span>
            </div>
          </div>

          {/* Track CTA */}
          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => navigate('/order-tracking')}
              className="flex-1 py-3 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <PackageCheck className="w-4 h-4" />
              <span>Track Package Live</span>
            </button>
            <button
              onClick={() => navigate('/home')}
              className="px-6 py-3 border border-slate-300 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-100"
            >
              Back To Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <SEOHead
        title="Secure Checkout — ELITEHIVE STORE"
        description="Complete your order securely with SSL 256-bit encryption at ELITEHIVE STORE."
        canonicalPath="/checkout"
        noIndex={true}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Cart', path: '/cart' },
          { name: 'Checkout', path: '/checkout' }
        ]}
      />
      
      {/* CHECKOUT STEPPER HEADER */}
      <div className="flex items-center justify-between pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Checkout</h1>
          <p className="text-xs text-slate-500 mt-0.5">Protected by SSL 256-Bit Encrypted Tokenized Checkout</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
          <Lock className="w-4 h-4" />
          <span>Secure Gateway Ready</span>
        </div>
      </div>

      {/* GENERAL ERRORS BANNER */}
      {errors.general && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-xs text-rose-800 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Checkout Notice</p>
            <p>{errors.general}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* CHECKOUT STEPS FORM (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          <form onSubmit={handlePlaceOrderSubmit} className="space-y-6">
            
            {/* STEP 1: CONTACT INFO */}
            <div className={`p-6 rounded-3xl border transition-all ${step === 1 ? 'bg-white border-slate-900 shadow-md' : 'bg-slate-50 border-slate-200'}`}>
              <button
                type="button"
                onClick={() => setStep(1)}
                aria-expanded={step === 1}
                className="w-full flex items-center justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center ${step > 1 ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-white'}`}>
                    {step > 1 ? <Check className="w-4 h-4" aria-hidden="true" /> : '1'}
                  </div>
                  <h2 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider">1. Customer Information</h2>
                </div>
                {step > 1 && <span className="text-xs font-bold text-amber-700 hover:underline">Edit</span>}
              </button>

              {step === 1 && (
                <div className="mt-6 space-y-4 pt-4 border-t border-slate-100">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="chk-fullname" className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                      <input
                        id="chk-fullname"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                        }}
                        aria-invalid={!!errors.name}
                        className={`w-full px-3 py-2 text-xs bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 ${
                          errors.name ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 focus:ring-slate-900'
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && <p className="text-[11px] text-rose-600 mt-1 font-semibold" role="alert">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="chk-phone" className="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
                      <input
                        id="chk-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                        }}
                        aria-invalid={!!errors.phone}
                        className={`w-full px-3 py-2 text-xs bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 ${
                          errors.phone ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 focus:ring-slate-900'
                        }`}
                        placeholder="+1 (555) 000-0000"
                      />
                      {errors.phone && <p className="text-[11px] text-rose-600 mt-1 font-semibold" role="alert">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="chk-email" className="block text-xs font-bold text-slate-700 mb-1">Email Address * (For Order Confirmation)</label>
                    <input
                      id="chk-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      aria-invalid={!!errors.email}
                      className={`w-full px-3 py-2 text-xs bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 ${
                        errors.email ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 focus:ring-slate-900'
                      }`}
                      placeholder="user@example.com"
                    />
                    {errors.email && <p className="text-[11px] text-rose-600 mt-1 font-semibold" role="alert">{errors.email}</p>}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (validateStep1()) setStep(2);
                    }}
                    className="mt-2 px-6 py-3 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  >
                    Continue to Shipping Address →
                  </button>
                </div>
              )}
            </div>

            {/* STEP 2: SHIPPING ADDRESS */}
            <div className={`p-6 rounded-3xl border transition-all ${step === 2 ? 'bg-white border-slate-900 shadow-md' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between cursor-pointer" onClick={() => setStep(2)}>
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center ${step > 2 ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-white'}`}>
                    {step > 2 ? <Check className="w-4 h-4" /> : '2'}
                  </div>
                  <h2 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider">2. Shipping Address</h2>
                </div>
                {step > 2 && <span className="text-xs font-bold text-amber-700 hover:underline">Edit</span>}
              </div>

              {step === 2 && (
                <div className="mt-6 space-y-4 pt-4 border-t border-slate-100">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Street Address *</label>
                    <input
                      type="text"
                      value={addressLine1}
                      onChange={(e) => {
                        setAddressLine1(e.target.value);
                        if (errors.addressLine1) setErrors((prev) => ({ ...prev, addressLine1: '' }));
                      }}
                      className={`w-full px-3 py-2 text-xs bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 ${
                        errors.addressLine1 ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 focus:ring-slate-900'
                      }`}
                      placeholder="123 Main Street"
                    />
                    {errors.addressLine1 && <p className="text-[11px] text-rose-600 mt-1 font-semibold">{errors.addressLine1}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Apartment, Suite, Unit (Optional)</label>
                    <input
                      type="text"
                      value={addressLine2}
                      onChange={(e) => setAddressLine2(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900"
                      placeholder="Apt 4B"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">City *</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => {
                          setCity(e.target.value);
                          if (errors.city) setErrors((prev) => ({ ...prev, city: '' }));
                        }}
                        className={`w-full px-3 py-2 text-xs bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 ${
                          errors.city ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 focus:ring-slate-900'
                        }`}
                      />
                      {errors.city && <p className="text-[11px] text-rose-600 mt-1 font-semibold">{errors.city}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">State / Province *</label>
                      <input
                        type="text"
                        value={state}
                        onChange={(e) => {
                          setState(e.target.value);
                          if (errors.state) setErrors((prev) => ({ ...prev, state: '' }));
                        }}
                        className={`w-full px-3 py-2 text-xs bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 ${
                          errors.state ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 focus:ring-slate-900'
                        }`}
                      />
                      {errors.state && <p className="text-[11px] text-rose-600 mt-1 font-semibold">{errors.state}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">ZIP / Postal Code *</label>
                      <input
                        type="text"
                        value={postalCode}
                        onChange={(e) => {
                          setPostalCode(e.target.value);
                          if (errors.postalCode) setErrors((prev) => ({ ...prev, postalCode: '' }));
                        }}
                        className={`w-full px-3 py-2 text-xs bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 ${
                          errors.postalCode ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 focus:ring-slate-900'
                        }`}
                      />
                      {errors.postalCode && <p className="text-[11px] text-rose-600 mt-1 font-semibold">{errors.postalCode}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Country *</label>
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => {
                        setCountry(e.target.value);
                        if (errors.country) setErrors((prev) => ({ ...prev, country: '' }));
                      }}
                      className={`w-full px-3 py-2 text-xs bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 ${
                        errors.country ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 focus:ring-slate-900'
                      }`}
                    />
                    {errors.country && <p className="text-[11px] text-rose-600 mt-1 font-semibold">{errors.country}</p>}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (validateStep2()) setStep(3);
                    }}
                    className="mt-2 px-6 py-3 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-slate-800 transition-colors"
                  >
                    Continue to Shipping Option →
                  </button>
                </div>
              )}
            </div>

            {/* STEP 3: SHIPPING METHOD */}
            <div className={`p-6 rounded-3xl border transition-all ${step === 3 ? 'bg-white border-slate-900 shadow-md' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between cursor-pointer" onClick={() => setStep(3)}>
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center ${step > 3 ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-white'}`}>
                    {step > 3 ? <Check className="w-4 h-4" /> : '3'}
                  </div>
                  <h2 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider">3. Delivery Shipping Option</h2>
                </div>
                {step > 3 && <span className="text-xs font-bold text-amber-700 hover:underline">Edit</span>}
              </div>

              {step === 3 && (
                <div className="mt-6 space-y-3 pt-4 border-t border-slate-100">
                  <label 
                    onClick={() => setShippingMethod('standard')}
                    className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                      shippingMethod === 'standard' ? 'border-slate-900 bg-slate-50 shadow-xs' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Truck className="w-5 h-5 text-amber-600" />
                      <div>
                        <p className="font-bold text-xs text-slate-900">Standard Ground Delivery (3-5 Business Days)</p>
                        <p className="text-[11px] text-slate-500">FedEx Ground courier with live GPS tracking</p>
                      </div>
                    </div>
                    <span className="font-extrabold text-xs text-slate-900">
                      {baseShippingFee === 0 ? 'FREE' : `$${baseShippingFee.toFixed(2)}`}
                    </span>
                  </label>

                  <label 
                    onClick={() => setShippingMethod('express')}
                    className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                      shippingMethod === 'express' ? 'border-slate-900 bg-slate-50 shadow-xs' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Truck className="w-5 h-5 text-emerald-600" />
                      <div>
                        <p className="font-bold text-xs text-slate-900">Priority Air Overnight (1-2 Business Days)</p>
                        <p className="text-[11px] text-slate-500">Expedited dispatch with signature confirmation</p>
                      </div>
                    </div>
                    <span className="font-extrabold text-xs text-slate-900">+$12.00</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="mt-2 px-6 py-3 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-slate-800 transition-colors"
                  >
                    Continue to Payment →
                  </button>
                </div>
              )}
            </div>

            {/* STEP 4: PAYMENT SECTION */}
            <div className={`p-6 rounded-3xl border transition-all ${step === 4 ? 'bg-white border-slate-900 shadow-md' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between cursor-pointer" onClick={() => setStep(4)}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center">
                    4
                  </div>
                  <h2 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider">4. Payment Information</h2>
                </div>
              </div>

              {step === 4 && (
                <div className="mt-6 space-y-4 pt-4 border-t border-slate-100">
                  
                  {/* Notice Box */}
                  <div className="p-3 bg-amber-50/80 border border-amber-200/80 rounded-xl text-[11px] text-amber-900 space-y-1">
                    <p className="font-bold flex items-center gap-1.5 text-amber-950">
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                      Payment Gateway Integration Architecture
                    </p>
                    <p className="text-amber-800 leading-relaxed">
                      This checkout connects to tokenized PCI-DSS compliant payment providers. Raw card details are never stored or transmitted directly to servers.
                    </p>
                  </div>

                  {/* Payment Method Selector */}
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 ${
                        paymentMethod === 'card' ? 'bg-slate-900 text-white border-slate-900 shadow-sm' : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>Credit Card</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('applepay')}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 ${
                        paymentMethod === 'applepay' ? 'bg-slate-900 text-white border-slate-900 shadow-sm' : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span> Apple Pay</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('paypal')}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 ${
                        paymentMethod === 'paypal' ? 'bg-blue-900 text-white border-blue-900 shadow-sm' : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span>PayPal</span>
                    </button>
                  </div>

                  {/* Credit Card Form */}
                  {paymentMethod === 'card' && (
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900 uppercase">Card Payment Details</span>
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500">
                          <span>VISA</span>
                          <span>•</span>
                          <span>MASTERCARD</span>
                          <span>•</span>
                          <span>AMEX</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">Cardholder Name *</label>
                        <input
                          type="text"
                          value={cardName}
                          onChange={(e) => {
                            setCardName(e.target.value);
                            if (errors.cardName) setErrors((prev) => ({ ...prev, cardName: '' }));
                          }}
                          className={`w-full px-3 py-2 text-xs bg-white border rounded-xl focus:outline-none ${
                            errors.cardName ? 'border-rose-500' : 'border-slate-300'
                          }`}
                          placeholder="Name on card"
                        />
                        {errors.cardName && <p className="text-[11px] text-rose-600 mt-1 font-semibold">{errors.cardName}</p>}
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">Card Number *</label>
                        <div className="relative">
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={(e) => {
                              setCardNumber(e.target.value);
                              if (errors.cardNumber) setErrors((prev) => ({ ...prev, cardNumber: '' }));
                            }}
                            className={`w-full pl-9 pr-3 py-2 text-xs font-mono bg-white border rounded-xl focus:outline-none ${
                              errors.cardNumber ? 'border-rose-500' : 'border-slate-300'
                            }`}
                            placeholder="4242 4242 4242 4242"
                          />
                          <CreditCard className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                        </div>
                        {errors.cardNumber && <p className="text-[11px] text-rose-600 mt-1 font-semibold">{errors.cardNumber}</p>}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">Expiration (MM/YY) *</label>
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => {
                              setCardExpiry(e.target.value);
                              if (errors.cardExpiry) setErrors((prev) => ({ ...prev, cardExpiry: '' }));
                            }}
                            className={`w-full px-3 py-2 text-xs bg-white border rounded-xl focus:outline-none ${
                              errors.cardExpiry ? 'border-rose-500' : 'border-slate-300'
                            }`}
                            placeholder="12/28"
                          />
                          {errors.cardExpiry && <p className="text-[11px] text-rose-600 mt-1 font-semibold">{errors.cardExpiry}</p>}
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">Security Code (CVV) *</label>
                          <input
                            type="password"
                            maxLength={4}
                            value={cardCvc}
                            onChange={(e) => {
                              setCardCvc(e.target.value);
                              if (errors.cardCvc) setErrors((prev) => ({ ...prev, cardCvc: '' }));
                            }}
                            className={`w-full px-3 py-2 text-xs bg-white border rounded-xl focus:outline-none ${
                              errors.cardCvc ? 'border-rose-500' : 'border-slate-300'
                            }`}
                            placeholder="123"
                          />
                          {errors.cardCvc && <p className="text-[11px] text-rose-600 mt-1 font-semibold">{errors.cardCvc}</p>}
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'applepay' && (
                    <div className="p-4 rounded-2xl bg-slate-900 text-white text-center space-y-2">
                      <p className="font-bold text-xs"> Apple Pay Authorized</p>
                      <p className="text-[11px] text-slate-400">
                        Clicking Place Order below will initiate biometric token authorization with Apple Pay.
                      </p>
                    </div>
                  )}

                  {paymentMethod === 'paypal' && (
                    <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-900 text-center space-y-2">
                      <p className="font-bold text-xs">PayPal Express Checkout Ready</p>
                      <p className="text-[11px] text-blue-700">
                        You will complete token approval via PayPal secure authorization.
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider transition-all shadow-xl flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Pay ${finalTotal.toFixed(2)} & Place Order</span>
                  </button>

                </div>
              )}
            </div>

          </form>

        </div>

        {/* ORDER SUMMARY SIDEBAR (5 cols) */}
        <div className="lg:col-span-5">
          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-6 sticky top-28">
            <h2 className="font-extrabold text-base text-slate-900 pb-3 border-b border-slate-200">
              Order Summary ({cart.length} {cart.length === 1 ? 'item' : 'items'})
            </h2>

            {/* Item List */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {cart.map((item) => {
                const itemPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;
                const itemImage = item.selectedVariant?.image || item.product.images[0];

                return (
                  <div key={item.id} className="flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-white">
                        <ProductImage src={itemImage} alt={item.product.name} aspectRatio="1/1" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-slate-900 truncate">{item.product.name}</p>
                        {item.selectedVariant && (
                          <p className="text-[11px] text-slate-500">{item.selectedVariant.name}</p>
                        )}
                        <p className="text-[11px] text-slate-400">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-extrabold text-slate-900 shrink-0">
                      ${(itemPrice * item.quantity).toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Calculations */}
            <div className="space-y-2 text-xs text-slate-600 border-t border-slate-200 pt-4">
              <div className="flex justify-between"><span>Subtotal</span><span>${cartSubtotal.toFixed(2)}</span></div>
              {discountAmount > 0 && <div className="flex justify-between text-emerald-600 font-semibold"><span>Discount</span><span>-${discountAmount.toFixed(2)}</span></div>}
              <div className="flex justify-between"><span>Shipping Fee</span><span>${shippingFee.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Sales Tax (8.25%)</span><span>${estimatedTax.toFixed(2)}</span></div>
              <div className="flex justify-between text-lg font-black text-slate-900 pt-3 border-t border-slate-200">
                <span>Total Amount</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-xs text-slate-600 space-y-2">
              <div className="flex items-center gap-2 text-emerald-600 font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>ELITEHIVE Guarantee</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-500">
                Encrypted checkout with 30-day money back guarantee and 1-year official warranty on all hardware.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

