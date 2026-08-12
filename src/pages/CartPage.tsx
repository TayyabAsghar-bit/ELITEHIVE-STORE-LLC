import React, { useState } from 'react';
import { ShoppingBag, Trash2, ArrowRight, ArrowLeft, Tag, Truck, ShieldCheck, Bookmark, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductImage } from '../components/common/ProductImage';
import { SEOHead } from '../components/common/SEOHead';

export const CartPage: React.FC = () => {
  const { 
    cart, 
    removeFromCart, 
    updateCartQuantity, 
    saveForLater,
    savedForLater,
    moveToCartFromSaved,
    removeFromSaved,
    cartSubtotal, 
    appliedCoupon, 
    applyCoupon, 
    removeCoupon, 
    discountAmount, 
    navigate 
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const freeShippingThreshold = 50;
  const shippingFee = cartSubtotal >= freeShippingThreshold || cartSubtotal === 0 ? 0 : 5.99;
  const estimatedTax = cartSubtotal * 0.0825; // 8.25% TX tax rate
  const finalTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee + estimatedTax);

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

  if (cart.length === 0 && savedForLater.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h1 className="text-3xl font-black text-slate-900">Your Shopping Cart Is Empty</h1>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          Looking for quality everyday essentials? Explore our full catalog and upgrade your lifestyle today.
        </p>
        <div>
          <button
            onClick={() => navigate('/shop')}
            className="px-8 py-3.5 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md"
          >
            Explore All Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <SEOHead
        title="Shopping Cart — ELITEHIVE STORE"
        description="Review your selected items, apply promo codes, and proceed to checkout at ELITEHIVE STORE."
        canonicalPath="/cart"
        noIndex={true}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Cart', path: '/cart' }
        ]}
      />
      
      {/* Top Header */}
      <div className="flex items-center justify-between pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Shopping Cart</h1>
          <p className="text-xs text-slate-500 mt-1">Review your items before proceeding to secure checkout</p>
        </div>
        <button
          onClick={() => navigate('/shop')}
          className="text-xs font-bold text-slate-700 hover:text-slate-900 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continue Shopping</span>
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="p-8 rounded-3xl bg-amber-50/50 border border-amber-200 text-center space-y-3">
          <ShoppingBag className="w-8 h-8 text-amber-600 mx-auto" />
          <h2 className="text-lg font-bold text-slate-900">Your cart is currently empty</h2>
          <p className="text-xs text-slate-600 max-w-sm mx-auto">
            You have items saved for later below, or you can browse products in our shop.
          </p>
          <button
            onClick={() => navigate('/shop')}
            className="px-6 py-2.5 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-bold text-xs rounded-xl transition-colors"
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LINE ITEMS (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => {
              const itemPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;
              const itemImage = item.selectedVariant?.image || item.product.images[0];
              const isAtMaxStock = item.quantity >= item.product.stock;

              return (
                <div 
                  key={item.id} 
                  className="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-slate-50">
                      <ProductImage
                        src={itemImage}
                        alt={item.product.name}
                        aspectRatio="1/1"
                      />
                    </div>
                    <div>
                      <h3 
                        onClick={() => navigate(`/product/${item.product.slug}`)}
                        className="font-bold text-sm text-slate-900 cursor-pointer hover:text-amber-600 line-clamp-1"
                      >
                        {item.product.name}
                      </h3>
                      {item.selectedOptions && (
                        <p className="text-xs text-slate-500 mt-0.5">
                          {Object.entries(item.selectedOptions).map(([k, v]) => `${k}: ${v}`).join(', ')}
                        </p>
                      )}
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs font-bold text-slate-900">
                          ${itemPrice.toFixed(2)} each
                        </span>
                        {isAtMaxStock && (
                          <span className="text-[10px] px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full font-bold">
                            Stock Limit ({item.product.stock})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between w-full sm:w-auto gap-4 sm:gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                    {/* Quantity Stepper */}
                    <div className="flex items-center border border-slate-300 rounded-xl bg-slate-50 overflow-hidden focus-within:ring-2 focus-within:ring-amber-500">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        aria-label={`Decrease quantity of ${item.product.name}`}
                        className="px-3 py-1 text-slate-700 hover:bg-slate-200 font-bold text-xs focus-visible:outline-none focus-visible:bg-slate-200"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs font-extrabold text-slate-900" aria-label={`Quantity: ${item.quantity}`}>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        aria-label={`Increase quantity of ${item.product.name}`}
                        className="px-3 py-1 text-slate-700 hover:bg-slate-200 font-bold text-xs focus-visible:outline-none focus-visible:bg-slate-200"
                      >
                        +
                      </button>
                    </div>

                    <span className="font-extrabold text-base text-slate-900 w-20 text-right">
                      ${(itemPrice * item.quantity).toFixed(2)}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => saveForLater(item.id)}
                        className="text-slate-400 hover:text-amber-600 p-2 rounded-lg hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                        title="Save for later"
                        aria-label={`Save ${item.product.name} for later`}
                      >
                        <Bookmark className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-slate-400 hover:text-rose-500 p-2 rounded-lg hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                        title="Remove item"
                        aria-label={`Remove ${item.product.name} from cart`}
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ORDER SUMMARY (4 cols) */}
          <div className="lg:col-span-4">
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-6 sticky top-28 shadow-xs">
              <h2 className="font-extrabold text-base text-slate-900 pb-3 border-b border-slate-200">
                Order Summary
              </h2>

              {/* Promo Coupon Form */}
              <div>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
                    <div className="flex items-center gap-1.5 text-emerald-800 font-medium">
                      <Tag className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                      <span>Code <strong>{appliedCoupon.code}</strong> applied</span>
                    </div>
                    <button onClick={removeCoupon} className="font-bold text-emerald-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-xs">
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="space-y-2">
                    <label htmlFor="cart-promo-code" className="sr-only">Promo Code</label>
                    <div className="flex gap-2">
                      <input
                        id="cart-promo-code"
                        type="text"
                        placeholder="Promo code (e.g. WELCOME10)"
                        value={couponInput}
                        onChange={(e) => {
                          setCouponInput(e.target.value);
                          setCouponError('');
                        }}
                        className="flex-1 px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-slate-900"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                      >
                        Apply
                      </button>
                    </div>
                    {couponError && <p className="text-xs text-rose-600" role="alert">{couponError}</p>}
                  </form>
                )}
              </div>

              {/* Price Calculations */}
              <div className="space-y-2.5 text-xs text-slate-600 border-t border-slate-200 pt-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-900">${cartSubtotal.toFixed(2)}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Discount ({appliedCoupon.code})</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  <span className="font-bold text-slate-900">
                    {shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Sales Tax (8.25%)</span>
                  <span className="font-bold text-slate-900">${estimatedTax.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-lg font-black text-slate-900 pt-3 border-t border-slate-200">
                  <span>Grand Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => navigate('/checkout')}
                className="w-full py-4 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <span>Proceed To Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Security Badges */}
              <div className="flex items-center justify-center gap-4 text-slate-400 text-[11px] pt-2">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  256-Bit SSL Encrypted
                </span>
                <span className="flex items-center gap-1">
                  <Truck className="w-4 h-4 text-amber-500" />
                  30-Day Guarantee
                </span>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* SAVED FOR LATER SECTION */}
      {savedForLater.length > 0 && (
        <div className="pt-8 border-t border-slate-200 space-y-4">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-amber-600" />
            <h2 className="text-xl font-extrabold text-slate-900">Saved For Later ({savedForLater.length})</h2>
          </div>
          <p className="text-xs text-slate-500">Items you have set aside. Move them back to your cart whenever you are ready.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedForLater.map((item) => {
              const itemPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;
              const itemImage = item.selectedVariant?.image || item.product.images[0];

              return (
                <div key={item.id} className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center gap-4 justify-between">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-slate-50">
                      <ProductImage src={itemImage} alt={item.product.name} aspectRatio="1/1" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-xs text-slate-900 truncate">{item.product.name}</h4>
                      {item.selectedOptions && (
                        <p className="text-[11px] text-slate-500 truncate">
                          {Object.entries(item.selectedOptions).map(([k, v]) => `${k}: ${v}`).join(', ')}
                        </p>
                      )}
                      <span className="text-xs font-bold text-slate-900 block mt-0.5">${itemPrice.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 shrink-0">
                    <button
                      onClick={() => moveToCartFromSaved(item.id)}
                      className="px-3 py-1.5 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white text-[11px] font-bold rounded-lg transition-colors flex items-center gap-1"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      Move to Cart
                    </button>
                    <button
                      onClick={() => removeFromSaved(item.id)}
                      className="text-[11px] text-slate-400 hover:text-rose-600 text-center py-0.5"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
};
