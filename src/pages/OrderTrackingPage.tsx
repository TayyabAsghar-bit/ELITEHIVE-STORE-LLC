import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Truck, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  AlertCircle, 
  ArrowRight, 
  PackageCheck, 
  ShieldCheck, 
  Mail, 
  FileText, 
  RefreshCw, 
  CreditCard,
  HelpCircle,
  Sparkles,
  Building,
  Phone
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Order, OrderStatus } from '../types';
import { ProductImage } from '../components/common/ProductImage';
import { SEOHead } from '../components/common/SEOHead';

// The 6 exact required timeline steps
const TIMELINE_STEPS: OrderStatus[] = [
  'Placed',
  'Payment Confirmed',
  'Processing',
  'Shipped',
  'Out for Delivery',
  'Delivered'
];

export const OrderTrackingPage: React.FC = () => {
  const { getOrderByNumberAndEmail, navigate, routeParams } = useStore();

  const [orderNumberInput, setOrderNumberInput] = useState('EH-89201');
  const [emailInput, setEmailInput] = useState('masoodulhassan00078@gmail.com');
  
  // Search state: null = not searched yet, Order object = found, false = searched & not found
  const [searchedOrder, setSearchedOrder] = useState<Order | null | false>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [validationError, setValidationError] = useState('');

  // Auto-search if routeParams or URL state passed an orderId
  useEffect(() => {
    if (routeParams?.orderId && routeParams?.email) {
      setOrderNumberInput(routeParams.orderId);
      setEmailInput(routeParams.email);
      executeSearch(routeParams.orderId, routeParams.email);
    }
  }, [routeParams]);

  const executeSearch = (ordNum: string, emailStr: string) => {
    setValidationError('');
    
    // Validation
    if (!ordNum.trim()) {
      setValidationError('Please enter your Order Number.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailStr.trim() || !emailRegex.test(emailStr.trim())) {
      setValidationError('Please enter a valid billing email address (e.g. name@example.com).');
      return;
    }

    setIsLoading(true);

    // Realistic simulated API network lookup delay
    setTimeout(() => {
      const found = getOrderByNumberAndEmail(ordNum, emailStr);
      setIsLoading(false);
      if (found) {
        setSearchedOrder(found);
      } else {
        setSearchedOrder(false);
      }
    }, 600);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeSearch(orderNumberInput, emailInput);
  };

  const handleQuickFill = (ordNum: string, emailStr: string) => {
    setOrderNumberInput(ordNum);
    setEmailInput(emailStr);
    executeSearch(ordNum, emailStr);
  };

  // Helper to determine step index
  const getStepIndex = (status: OrderStatus): number => {
    const idx = TIMELINE_STEPS.indexOf(status);
    return idx >= 0 ? idx : 0;
  };

  // Helper to generate realistic timestamps for milestones
  const getMilestoneTimestamp = (order: Order, stepIdx: number, currentIdx: number): string => {
    const createdDate = new Date(order.createdAt);
    if (isNaN(createdDate.getTime())) return 'Recorded';

    if (stepIdx > currentIdx) {
      return 'Pending';
    }

    // Generate offsets in hours from creation
    const hourOffsets = [0, 0.5, 3, 24, 48, 72];
    const milestoneDate = new Date(createdDate.getTime() + hourOffsets[stepIdx] * 3600 * 1000);

    return milestoneDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <SEOHead
        title="Track Order Status — ELITEHIVE STORE"
        description="Check real-time package tracking status, shipment progress, courier tracking details, and estimated delivery dates for your ELITEHIVE STORE orders."
        canonicalPath="/order-tracking"
        keywords="track order ELITEHIVE, shipment status, order tracking"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Order Tracking', path: '/order-tracking' }
        ]}
      />
      
      {/* BRAND HERO HEADER */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="w-14 h-14 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-xl mx-auto shadow-md border-2 border-amber-300">
          <Truck className="w-7 h-7" />
        </div>
        <div className="space-y-1">
          <span className="px-3 py-1 rounded-full bg-slate-900 text-amber-400 font-mono text-[10px] uppercase font-bold tracking-widest">
            ELITEHIVE STORE
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Order Tracking Portal</h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-lg mx-auto">
          Enter your ELITEHIVE Order Number and billing email address below to view real-time shipping milestones, package contents, and delivery estimates.
        </p>
      </div>

      {/* TRACKING SEARCH FORM */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-lg max-w-2xl mx-auto space-y-6">
        <form onSubmit={handleSearchSubmit} className="space-y-4 text-xs">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-extrabold text-slate-800 mb-1.5">
                Order Number *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="e.g. EH-89201"
                  value={orderNumberInput}
                  onChange={(e) => {
                    setOrderNumberInput(e.target.value);
                    setValidationError('');
                  }}
                  className="w-full pl-9 pr-3.5 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900 font-mono font-bold text-xs text-slate-900"
                />
                <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              </div>
            </div>

            <div>
              <label className="block font-extrabold text-slate-800 mb-1.5">
                Billing Email Address *
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="masoodulhassan00078@gmail.com"
                  value={emailInput}
                  onChange={(e) => {
                    setEmailInput(e.target.value);
                    setValidationError('');
                  }}
                  className="w-full pl-9 pr-3.5 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900 text-xs text-slate-900"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              </div>
            </div>
          </div>

          {/* Validation Error Inline Banner */}
          {validationError && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs flex items-center gap-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span className="font-semibold">{validationError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Locating Order in System...</span>
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                <span>Track Order Status</span>
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Test Chips */}
        <div className="pt-4 border-t border-slate-100 space-y-2">
          <p className="text-[11px] font-bold text-slate-500 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Try sample demo orders:</span>
          </p>
          <div className="flex flex-wrap gap-2 text-xs">
            <button
              type="button"
              onClick={() => handleQuickFill('EH-89201', 'masoodulhassan00078@gmail.com')}
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-mono font-bold text-[11px] transition-colors border border-slate-200 flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>EH-89201 (Shipped)</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickFill('EH-74319', 'masoodulhassan00078@gmail.com')}
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-mono font-bold text-[11px] transition-colors border border-slate-200 flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>EH-74319 (Delivered)</span>
            </button>
          </div>
        </div>
      </div>

      {/* --------------------------------------------------------- */}
      {/* STATE 1: LOADING STATE */}
      {/* --------------------------------------------------------- */}
      {isLoading && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-md text-center space-y-4 max-w-2xl mx-auto animate-in fade-in">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto border border-amber-200 animate-pulse">
            <RefreshCw className="w-6 h-6 animate-spin" />
          </div>
          <div className="space-y-1">
            <h3 className="font-extrabold text-base text-slate-900">Querying Fulfillment Database</h3>
            <p className="text-xs text-slate-500">
              Retrieving live status for Order #{orderNumberInput}...
            </p>
          </div>
          <div className="w-full max-w-md mx-auto h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-amber-500 animate-pulse w-3/4 rounded-full" />
          </div>
        </div>
      )}

      {/* --------------------------------------------------------- */}
      {/* STATE 2: EMPTY / INITIAL STATE (BEFORE ANY SEARCH) */}
      {/* --------------------------------------------------------- */}
      {!isLoading && searchedOrder === null && (
        <div className="max-w-2xl mx-auto bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 text-xs space-y-4 text-slate-600">
          <div className="flex items-start gap-3">
            <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-2">
              <h3 className="font-extrabold text-slate-900 text-sm">Where can I find my Order Number?</h3>
              <p className="leading-relaxed">
                Your Order Number is a 7-character ID (starting with <strong>EH-</strong>) sent to your billing email address in your order confirmation receipt right after purchase.
              </p>
              <ul className="list-disc pl-4 space-y-1 text-slate-500 text-[11px]">
                <li>Check your inbox for subject line: "Order Confirmation #EH-..."</li>
                <li>Registered users can also log in to their <button onClick={() => navigate('/account')} className="text-slate-900 font-bold underline">My Account Dashboard</button> to view all past orders.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------- */}
      {/* STATE 3: INVALID ORDER / ERROR STATE (NOT FOUND) */}
      {/* --------------------------------------------------------- */}
      {!isLoading && searchedOrder === false && (
        <div className="bg-white p-8 rounded-3xl border border-rose-200/80 shadow-md max-w-2xl mx-auto space-y-6 text-center animate-in fade-in">
          <div className="w-16 h-16 rounded-full bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto">
            <AlertCircle className="w-8 h-8" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-xl font-black text-slate-900">Order Not Found</h2>
            <p className="text-xs text-slate-600 leading-relaxed max-w-md mx-auto">
              We could not find an order matching Order ID <strong className="text-slate-900 font-mono">{orderNumberInput}</strong> and email <strong className="text-slate-900">{emailInput}</strong>.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left text-xs space-y-2 max-w-md mx-auto">
            <span className="font-extrabold text-slate-900 block">Troubleshooting Tips:</span>
            <ul className="list-disc pl-4 space-y-1 text-slate-600 text-[11px]">
              <li>Verify you typed the exact Order ID including the <strong>EH-</strong> prefix (e.g. EH-89201).</li>
              <li>Check that you entered the email address used during checkout.</li>
              <li>If you recently placed the order in the last 2 minutes, allow a moment for records to sync.</li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button
              onClick={() => handleQuickFill('EH-89201', 'masoodulhassan00078@gmail.com')}
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs uppercase rounded-xl transition-all shadow-xs"
            >
              Try Sample Order EH-89201
            </button>
            <button
              onClick={() => navigate('/contact')}
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl transition-all"
            >
              Contact Customer Support
            </button>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------- */}
      {/* STATE 4: FOUND STATE — DETAILED ORDER & TIMELINE */}
      {/* --------------------------------------------------------- */}
      {!isLoading && searchedOrder && (
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/90 shadow-xl space-y-10 animate-in fade-in duration-300">
          
          {/* HEADER BAR */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-amber-400 font-mono font-bold text-[10px] uppercase">
                  Verified Order
                </span>
                <span className="text-xs text-slate-400">•</span>
                <span className="text-xs text-slate-500">
                  Placed on {new Date(searchedOrder.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Order #{searchedOrder.id}
              </h2>
            </div>

            <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Current Status</span>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className={`w-2.5 h-2.5 rounded-full animate-ping ${
                    searchedOrder.status === 'Delivered' ? 'bg-emerald-500' : 'bg-amber-500'
                  }`} />
                  <span className="font-extrabold text-slate-900 text-sm">{searchedOrder.status}</span>
                </div>
              </div>
              <div className="border-l border-slate-200 pl-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Est. Delivery</span>
                <span className="font-bold text-slate-900 text-xs block mt-0.5">
                  {searchedOrder.estimatedDelivery 
                    ? new Date(searchedOrder.estimatedDelivery).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                    : '2-4 Business Days'}
                </span>
              </div>
            </div>
          </div>

          {/* --------------------------------------------------------- */}
          {/* ORDER TIMELINE STEPPER (6 REQUIRED STEPS) */}
          {/* --------------------------------------------------------- */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-black text-sm uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-500" />
                <span>Fulfillment Milestone Timeline</span>
              </h3>
              <span className="text-xs font-mono text-slate-500">
                Step {getStepIndex(searchedOrder.status) + 1} of {TIMELINE_STEPS.length}
              </span>
            </div>

            {/* Desktop / Tablet Timeline Horizontal Stepper */}
            <div className="hidden md:block relative pt-2">
              
              {/* Connecting Background Line */}
              <div className="absolute top-7 left-8 right-8 h-1 bg-slate-100 -z-0" />
              
              {/* Active Progress Line */}
              <div 
                className="absolute top-7 left-8 h-1 bg-slate-900 transition-all duration-500 -z-0"
                style={{
                  width: `${(getStepIndex(searchedOrder.status) / (TIMELINE_STEPS.length - 1)) * 90}%`
                }}
              />

              <div className="grid grid-cols-6 gap-2 relative z-10 text-center">
                {TIMELINE_STEPS.map((step, idx) => {
                  const currentIdx = getStepIndex(searchedOrder.status);
                  const isCompleted = idx < currentIdx;
                  const isCurrent = idx === currentIdx;

                  return (
                    <div key={step} className="flex flex-col items-center space-y-2 group">
                      
                      {/* Step Circle */}
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold transition-all shadow-xs ${
                        isCurrent
                          ? 'bg-amber-500 text-slate-950 ring-4 ring-amber-200 scale-110'
                          : isCompleted
                          ? 'bg-slate-900 text-white'
                          : 'bg-white text-slate-400 border-2 border-slate-200'
                      }`}>
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        ) : isCurrent ? (
                          <Truck className="w-5 h-5 text-slate-950" />
                        ) : (
                          <span>{idx + 1}</span>
                        )}
                      </div>

                      {/* Step Label */}
                      <div>
                        <p className={`text-[11px] font-extrabold leading-tight ${
                          isCurrent ? 'text-amber-700 font-black' : isCompleted ? 'text-slate-900' : 'text-slate-400'
                        }`}>
                          {step}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {getMilestoneTimestamp(searchedOrder, idx, currentIdx)}
                        </p>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mobile Vertical Timeline Stepper */}
            <div className="md:hidden space-y-4 pl-2">
              {TIMELINE_STEPS.map((step, idx) => {
                const currentIdx = getStepIndex(searchedOrder.status);
                const isCompleted = idx < currentIdx;
                const isCurrent = idx === currentIdx;

                return (
                  <div key={step} className="flex items-start gap-4 relative">
                    {idx < TIMELINE_STEPS.length - 1 && (
                      <div className={`absolute left-4 top-8 bottom-0 w-0.5 ${
                        idx < currentIdx ? 'bg-slate-900' : 'bg-slate-200'
                      }`} />
                    )}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                      isCurrent
                        ? 'bg-amber-500 text-slate-950 ring-4 ring-amber-200'
                        : isCompleted
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-400 border'
                    }`}>
                      {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                    </div>
                    <div className="pt-1">
                      <p className={`text-xs font-extrabold ${isCurrent ? 'text-amber-700' : isCompleted ? 'text-slate-900' : 'text-slate-400'}`}>
                        {step}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {getMilestoneTimestamp(searchedOrder, idx, currentIdx)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* --------------------------------------------------------- */}
          {/* CARRIER & SHIPPING INFO SUMMARY */}
          {/* --------------------------------------------------------- */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 rounded-3xl bg-slate-50 border border-slate-200 text-xs">
            
            {/* Delivery Address */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm">
                <MapPin className="w-4 h-4 text-amber-600" />
                <span>Shipping Address</span>
              </div>
              <div className="space-y-0.5 text-slate-600 leading-relaxed pl-6">
                <p className="font-bold text-slate-900">{searchedOrder.shippingAddress.fullName}</p>
                <p>{searchedOrder.shippingAddress.addressLine1}</p>
                {searchedOrder.shippingAddress.addressLine2 && <p>{searchedOrder.shippingAddress.addressLine2}</p>}
                <p>
                  {searchedOrder.shippingAddress.city}, {searchedOrder.shippingAddress.state} {searchedOrder.shippingAddress.postalCode}, {searchedOrder.shippingAddress.country}
                </p>
                <p className="text-slate-500 font-mono pt-1">Phone: {searchedOrder.shippingAddress.phone}</p>
              </div>
            </div>

            {/* Carrier Tracking Reference */}
            <div className="space-y-2 md:border-l md:border-slate-200 md:pl-6">
              <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm">
                <Truck className="w-4 h-4 text-amber-600" />
                <span>Carrier Dispatch Reference</span>
              </div>
              <div className="space-y-1.5 pl-6">
                <div>
                  <span className="text-slate-400 font-medium">Logistics Provider:</span>
                  <p className="font-bold text-slate-900">{searchedOrder.carrier || 'FedEx Express'}</p>
                </div>
                <div>
                  <span className="text-slate-400 font-medium">Carrier Tracking Number:</span>
                  <p className="font-mono font-bold text-slate-900 text-xs">{searchedOrder.trackingNumber || 'EH-TRK-9842109'}</p>
                </div>
                <div>
                  <span className="text-slate-400 font-medium">Payment Method:</span>
                  <p className="font-bold text-slate-900">{searchedOrder.paymentMethod} ({searchedOrder.paymentStatus})</p>
                </div>
              </div>
            </div>

          </div>

          {/* --------------------------------------------------------- */}
          {/* PACKAGE CONTENTS (PRODUCTS DISPLAY) */}
          {/* --------------------------------------------------------- */}
          <div className="space-y-4">
            <h3 className="font-black text-sm uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <PackageCheck className="w-4 h-4 text-amber-500" />
              <span>Package Contents ({searchedOrder.items.length} {searchedOrder.items.length === 1 ? 'Item' : 'Items'})</span>
            </h3>

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden bg-white">
              {searchedOrder.items.map((item, idx) => (
                <div key={idx} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  
                  <div className="flex items-center gap-4 min-w-0">
                    {/* Using ProductImage component to guarantee no logo fallback issues */}
                    <div className="w-16 h-16 rounded-2xl overflow-hidden border border-slate-200 shrink-0 bg-slate-50">
                      <ProductImage 
                        src={item.productImage} 
                        alt={item.productName} 
                        aspectRatio="1/1"
                      />
                    </div>

                    <div className="space-y-1 min-w-0">
                      <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 truncate">
                        {item.productName}
                      </h4>
                      {item.variantName && (
                        <p className="text-[11px] font-medium text-slate-500">
                          Variant: <strong className="text-slate-700">{item.variantName}</strong>
                        </p>
                      )}
                      <p className="text-[11px] font-mono text-slate-500">
                        Qty: <strong className="text-slate-900 font-extrabold">{item.quantity}</strong> × ${item.price.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0 font-extrabold text-sm text-slate-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* --------------------------------------------------------- */}
          {/* FINANCIAL BREAKDOWN SUMMARY */}
          {/* --------------------------------------------------------- */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 pt-4 border-t border-slate-200">
            
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 text-xs text-amber-900 space-y-1 max-w-sm">
              <span className="font-bold flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Real-time Carrier Synchronization</span>
              </span>
              <p className="text-[11px] text-amber-800 leading-relaxed">
                Carrier status updates automatically as package checkpoints are scanned in transit.
              </p>
            </div>

            <div className="w-full sm:w-72 bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>${searchedOrder.subtotal.toFixed(2)}</span>
              </div>
              {searchedOrder.discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>VIP Promo Discount</span>
                  <span>-${searchedOrder.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Standard Shipping</span>
                <span>{searchedOrder.shippingFee === 0 ? 'FREE' : `$${searchedOrder.shippingFee.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Estimated Tax</span>
                <span>${searchedOrder.tax.toFixed(2)}</span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between font-black text-sm text-slate-900">
                <span>Total Amount Paid</span>
                <span>${searchedOrder.total.toFixed(2)}</span>
              </div>
            </div>

          </div>

          {/* CONTACT SUPPORT FOOTER ACTION */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2 text-slate-600">
              <Phone className="w-4 h-4 text-amber-600" />
              <span>Questions regarding this package? Call <strong>+44 7782 262750</strong> or email <strong>masoodulhassan00078@gmail.com</strong></span>
            </div>
            <button
              onClick={() => navigate('/contact')}
              className="px-5 py-2.5 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shrink-0 cursor-pointer"
            >
              Contact Support
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
