import React, { useState, useEffect } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, Truck, Tag, Bookmark } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ProductImage } from './ProductImage';

export const CartDrawer: React.FC = () => {
  const { 
    isCartDrawerOpen, 
    setIsCartDrawerOpen, 
    cart, 
    removeFromCart, 
    updateCartQuantity, 
    saveForLater,
    cartSubtotal, 
    cartCount,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    discountAmount,
    navigate
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  // Close drawer on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartDrawerOpen) {
        setIsCartDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartDrawerOpen, setIsCartDrawerOpen]);

  if (!isCartDrawerOpen) return null;

  const freeShippingThreshold = 50;
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);
  const freeShippingProgress = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponError('');
      setCouponInput('');
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Overlay Backdrop */}
      <div 
        onClick={() => setIsCartDrawerOpen(false)}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        aria-hidden="true"
      />

      {/* Drawer Container */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-500" aria-hidden="true" />
            <h2 id="cart-drawer-title" className="font-extrabold text-base text-slate-900">Your Shopping Cart</h2>
            <span className="px-2 py-0.5 rounded-full bg-slate-900 text-white font-bold text-xs" aria-label={`${cartCount} items in cart`}>
              {cartCount}
            </span>
          </div>
          <button
            onClick={() => setIsCartDrawerOpen(false)}
            aria-label="Close cart drawer"
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Meter */}
        <div className="bg-slate-900 text-white px-4 py-3 border-b border-slate-800" role="region" aria-label="Free shipping calculator">
          <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
            <span className="flex items-center gap-1.5 text-amber-400">
              <Truck className="w-4 h-4" aria-hidden="true" />
              {amountToFreeShipping > 0 ? (
                <span>Add <strong>${amountToFreeShipping.toFixed(2)}</strong> more for FREE Shipping!</span>
              ) : (
                <span className="text-emerald-400 font-bold">You qualify for FREE Express Shipping! 🎉</span>
              )}
            </span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden" role="progressbar" aria-valuenow={Math.round(freeShippingProgress)} aria-valuemin={0} aria-valuemax={100} aria-label="Free shipping progress">
            <div 
              className="h-full bg-amber-400 transition-all duration-500 ease-out"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-4" aria-hidden="true">
                <ShoppingBag className="w-10 h-10" />
              </div>
              <h3 className="font-bold text-lg text-slate-900">Your cart is empty</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-xs">
                Explore our curated products and upgrade your everyday lifestyle today.
              </p>
              <button
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigate('/shop');
                }}
                className="mt-6 px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white text-xs font-bold transition-all shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                Start Shopping Now
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const itemPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;
              const itemImage = item.selectedVariant?.image || item.product.images[0];

              return (
                <div key={item.id} className="flex gap-4 p-3 rounded-2xl bg-slate-50/80 border border-slate-200/80 relative">
                  {/* Image */}
                  <div className="w-20 h-20 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-white">
                    <ProductImage
                      src={itemImage}
                      alt={item.product.name}
                      aspectRatio="1/1"
                      targetWidth={200}
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <button
                          onClick={() => {
                            setIsCartDrawerOpen(false);
                            navigate(`/product/${item.product.slug}`);
                          }}
                          className="font-bold text-xs text-slate-900 line-clamp-1 text-left cursor-pointer hover:text-amber-600 focus-visible:outline-none focus-visible:underline"
                        >
                          {item.product.name}
                        </button>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => saveForLater(item.id)}
                            className="text-slate-400 hover:text-amber-600 p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-md"
                            title="Save for later"
                            aria-label={`Save ${item.product.name} for later`}
                          >
                            <Bookmark className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-slate-400 hover:text-rose-500 p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded-md"
                            title="Remove item"
                            aria-label={`Remove ${item.product.name} from cart`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Variant Options */}
                      {item.selectedOptions && (
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {Object.entries(item.selectedOptions).map(([k, v]) => `${k}: ${v}`).join(', ')}
                        </p>
                      )}

                      {item.quantity >= item.product.stock && (
                        <p className="text-[10px] text-amber-800 font-semibold mt-0.5">
                          Max stock reached ({item.product.stock} available)
                        </p>
                      )}
                    </div>

                    {/* Quantity & Line Total */}
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/60">
                      <div className="flex items-center border border-slate-300 rounded-lg bg-white overflow-hidden">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          aria-label={`Decrease quantity for ${item.product.name}`}
                          className="px-2 py-0.5 text-xs font-bold text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:bg-amber-100"
                        >
                          -
                        </button>
                        <span className="px-2 text-xs font-bold text-slate-900">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          aria-label={`Increase quantity for ${item.product.name}`}
                          className="px-2 py-0.5 text-xs font-bold text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:bg-amber-100"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-extrabold text-sm text-slate-900">
                        ${(itemPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Summary & Checkout CTA */}
        {cart.length > 0 && (
          <div className="p-4 sm:p-6 border-t border-slate-200 bg-slate-50 space-y-3">
            
            {/* Promo Code Input */}
            <div>
              {appliedCoupon ? (
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-800 font-medium">
                    <Tag className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    <span>Coupon <strong>{appliedCoupon.code}</strong> applied (-${discountAmount.toFixed(2)})</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    aria-label="Remove promo code"
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-900 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-xs"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promo code (try WELCOME10)"
                    aria-label="Promo code"
                    value={couponInput}
                    onChange={(e) => {
                      setCouponInput(e.target.value);
                      setCouponError('');
                    }}
                    className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponError && <p className="text-[11px] text-rose-700 font-medium mt-1" role="alert">{couponError}</p>}
            </div>

            {/* Calculations */}
            <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-200">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">${cartSubtotal.toFixed(2)}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-semibold text-slate-900">
                  {amountToFreeShipping === 0 ? 'FREE' : '$5.99'}
                </span>
              </div>
              <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
                <span>Total</span>
                <span>${(cartSubtotal - discountAmount + (amountToFreeShipping === 0 ? 0 : 5.99)).toFixed(2)}</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-2 pt-2">
              <button
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigate('/checkout');
                }}
                className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-xs tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <span>Proceed To Checkout</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigate('/cart');
                }}
                className="w-full py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                View Full Cart & Summary
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
