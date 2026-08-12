import React from 'react';
import { Heart, ShoppingBag, ArrowRight, ArrowLeft, Trash2, ShieldCheck, UserCheck, Smartphone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/common/ProductCard';
import { ProductImage } from '../components/common/ProductImage';
import { SEOHead } from '../components/common/SEOHead';

export const WishlistPage: React.FC = () => {
  const { 
    wishlistIds, 
    products, 
    toggleWishlist, 
    moveWishlistToCart, 
    moveAllWishlistToCart, 
    user, 
    navigate 
  } = useStore();

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  if (savedProducts.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto shadow-inner">
          <Heart className="w-10 h-10 fill-current" />
        </div>
        <h1 className="text-3xl font-black text-slate-900">Your Wishlist Is Empty</h1>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          Save your favorite products while exploring our catalog and access them anytime on any device.
        </p>
        <div>
          <button
            onClick={() => navigate('/shop')}
            className="px-8 py-3.5 bg-slate-900 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl hover:bg-amber-500 hover:text-slate-950 transition-colors shadow-md"
          >
            Explore Catalog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <SEOHead
        title="Saved Wishlist — ELITEHIVE STORE"
        description="View your saved products at ELITEHIVE STORE. Move items to cart anytime."
        canonicalPath="/wishlist"
        noIndex={true}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Wishlist', path: '/wishlist' }
        ]}
      />
      
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Saved Wishlist</h1>
          <p className="text-xs text-slate-500 mt-1">You have <strong>{savedProducts.length}</strong> saved items</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/shop')}
            className="px-4 py-2.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </button>

          <button
            onClick={moveAllWishlistToCart}
            className="px-6 py-2.5 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Move All To Cart</span>
          </button>
        </div>
      </div>

      {/* Persistence Sync Banner */}
      <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-800 font-medium">
          {user ? (
            <>
              <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Wishlist synchronized to account (<strong>{user.email}</strong>).</span>
            </>
          ) : (
            <>
              <Smartphone className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Wishlist saved locally in guest browser memory. Sign in to synchronize across all devices.</span>
            </>
          )}
        </div>
        {!user && (
          <button
            onClick={() => navigate('/login')}
            className="px-3 py-1 bg-amber-200/80 hover:bg-amber-300 text-amber-900 font-bold rounded-lg transition-colors shrink-0 text-[11px]"
          >
            Sign In To Sync
          </button>
        )}
      </div>

      {/* Grid of Wishlist Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {savedProducts.map((product) => {
          const discountPercent = product.compareAtPrice && product.compareAtPrice > product.price
            ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
            : 0;

          return (
            <div key={product.id} className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow">
              <div className="space-y-3">
                <div className="relative rounded-xl overflow-hidden bg-slate-50 border border-slate-100">
                  <ProductImage
                    src={product.images[0]}
                    hoverSrc={product.images[1]}
                    alt={product.name}
                    aspectRatio="4/5"
                    className="cursor-pointer hover:scale-105 transition-transform duration-300"
                    onClick={() => navigate(`/product/${product.slug}`)}
                  />
                  {discountPercent > 0 && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 bg-rose-500 text-white font-extrabold text-[10px] uppercase tracking-wider rounded-md z-10 pointer-events-none">
                      -{discountPercent}% OFF
                    </span>
                  )}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-2 right-2 p-2 bg-white/90 hover:bg-rose-50 text-rose-500 rounded-full shadow-sm transition-colors z-10"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
                    {product.category}
                  </span>
                  <h3
                    onClick={() => navigate(`/product/${product.slug}`)}
                    className="font-bold text-sm text-slate-900 cursor-pointer hover:text-amber-600 line-clamp-1 mt-0.5"
                  >
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                    {product.shortDescription}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-base font-black text-slate-900">${product.price.toFixed(2)}</span>
                    {product.compareAtPrice && (
                      <span className="text-xs text-slate-400 line-through">${product.compareAtPrice.toFixed(2)}</span>
                    )}
                  </div>
                  <span className={`text-[11px] font-bold ${product.stock > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => moveWishlistToCart(product.id)}
                    disabled={product.stock <= 0}
                    className="py-2.5 px-3 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Move to Cart</span>
                  </button>
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="py-2.5 px-3 border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 font-bold text-xs rounded-xl transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
