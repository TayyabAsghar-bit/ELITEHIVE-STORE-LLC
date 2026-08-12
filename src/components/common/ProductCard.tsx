import React, { useState } from 'react';
import { Star, Heart, ShoppingBag, Eye, Check } from 'lucide-react';
import { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = React.memo<ProductCardProps>(({ product }) => {
  const { navigate, addToCart, toggleWishlist, isInWishlist, setQuickViewProduct } = useStore();
  const [isHovered, setIsHovered] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const inWishlist = isInWishlist(product.id);
  const secondImage = product.images[1] || product.images[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  const discountPercent = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : null;

  return (
    <div 
      tabIndex={0}
      role="article"
      aria-label={`${product.name}, price $${product.price.toFixed(2)}`}
      onClick={() => navigate(`/product/${product.slug}`)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if ((e.target as HTMLElement).tagName === 'BUTTON') return;
          e.preventDefault();
          navigate(`/product/${product.slug}`);
        }
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col cursor-pointer relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
    >
      {/* IMAGE CONTAINER */}
      <div className="relative overflow-hidden bg-slate-50">
        <ProductImage
          src={product.images[0]}
          hoverSrc={secondImage}
          isHovered={isHovered}
          alt={product.name}
          aspectRatio="4/5"
          className="group-hover:scale-105 transition-transform duration-500"
        />

        {/* BADGES */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none items-start">
          {product.isNewArrival && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-wide uppercase bg-emerald-600 text-white shadow-xs">
              NEW
            </span>
          )}
          {product.isBestSeller && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-wide uppercase bg-amber-500 text-slate-950 shadow-xs">
              BESTSELLER
            </span>
          )}
          {product.badge && !product.isNewArrival && !product.isBestSeller && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-slate-900 text-white shadow-xs">
              {product.badge}
            </span>
          )}
          {discountPercent && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-wide uppercase bg-rose-600 text-white shadow-xs">
              -{discountPercent}%
            </span>
          )}
          {product.stock <= 0 ? (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-700 text-slate-200 shadow-xs">
              Out of Stock
            </span>
          ) : product.stock <= 5 ? (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-600 text-white shadow-xs">
              Only {product.stock} Left
            </span>
          ) : null}
        </div>

        {/* TOP RIGHT ACTION BUTTONS */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-2 z-10">
          <button
            onClick={handleWishlistToggle}
            className={`w-9 h-9 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
              inWishlist 
                ? 'bg-rose-500 text-white' 
                : 'bg-white/90 backdrop-blur-xs text-slate-700 hover:bg-white hover:text-rose-500'
            }`}
            aria-label={inWishlist ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          >
            <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>

          <button
            onClick={handleQuickView}
            className="w-9 h-9 sm:w-9 sm:h-9 rounded-full bg-white/90 backdrop-blur-xs text-slate-700 hover:bg-white hover:text-slate-900 flex items-center justify-center transition-all duration-200 shadow-sm opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 translate-y-0 sm:translate-y-1 sm:group-hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* BOTTOM QUICK ADD OVERLAY */}
        <div className="absolute bottom-2.5 inset-x-2.5 z-10 transition-all duration-300 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 translate-y-0 sm:translate-y-2 sm:group-hover:translate-y-0">
          <button
            onClick={handleQuickAdd}
            disabled={product.stock <= 0}
            aria-label={`Quick add ${product.name} to cart`}
            className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
              product.stock <= 0
                ? 'bg-slate-300 text-slate-600 cursor-not-allowed'
                : isAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white'
            }`}
          >
            {product.stock <= 0 ? (
              <span>Out of Stock</span>
            ) : isAdded ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Added to Cart!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>Quick Add</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Category */}
          <span className="text-[10px] font-semibold tracking-wider text-amber-700 uppercase">
            {product.category}
          </span>

          {/* Title */}
          <h3 className="font-bold text-sm text-slate-900 mt-1 line-clamp-1 group-hover:text-amber-600 transition-colors">
            {product.name}
          </h3>

          {/* Short Description */}
          <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-snug">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          {/* Rating */}
          <div className="flex items-center gap-1" aria-label={`Rating ${product.rating} stars out of 5 (${product.reviewCount} reviews)`}>
            <div className="flex text-amber-400" aria-hidden="true">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="text-xs font-bold text-slate-800">{product.rating}</span>
            <span className="text-[11px] text-slate-500">({product.reviewCount})</span>
          </div>

          {/* Pricing */}
          <div className="text-right">
            {product.compareAtPrice && (
              <span className="text-xs text-slate-500 line-through mr-1.5 font-normal">
                ${product.compareAtPrice.toFixed(2)}
              </span>
            )}
            <span className="text-base font-extrabold text-slate-900">
              ${product.price.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
});
