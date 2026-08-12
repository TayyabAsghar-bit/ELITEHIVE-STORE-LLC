import React, { useState, useEffect } from 'react';
import { X, Star, ShoppingBag, Heart, Check } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ProductImage } from './ProductImage';

export const ProductQuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isInWishlist, navigate } = useStore();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && quickViewProduct) {
        setQuickViewProduct(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [quickViewProduct, setQuickViewProduct]);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const inWishlist = isInWishlist(product.id);

  const handleOptionChange = (optionName: string, optionValue: string) => {
    setSelectedOptions((prev) => ({ ...prev, [optionName]: optionValue }));
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedOptions);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setQuickViewProduct(null);
    }, 1200);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-modal-title"
    >
      <div 
        className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-200 relative flex flex-col md:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close product quick view"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Gallery */}
        <div className="md:w-1/2 p-6 bg-slate-50 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-200">
          <div className="relative rounded-2xl overflow-hidden bg-white border border-slate-200">
            <ProductImage
              src={product.images[selectedImageIndex] || product.images[0]}
              alt={product.name}
              aspectRatio="4/5"
            />
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                  className={`w-16 h-16 rounded-xl border-2 overflow-hidden shrink-0 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                    selectedImageIndex === idx ? 'border-slate-900 scale-95' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <ProductImage src={img} alt="" aspectRatio="1/1" showSkeleton={false} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600">
              {product.category}
            </span>
            <h2 id="quickview-modal-title" className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
              {product.name}
            </h2>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-2" aria-label={`Rated ${product.rating} out of 5 stars`}>
              <div className="flex text-amber-400" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-slate-300'}`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-800">{product.rating}</span>
              <span className="text-xs text-slate-500">({product.reviewCount} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mt-4">
              <span className="text-2xl font-black text-slate-900">
                ${product.price.toFixed(2)}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-slate-500 line-through">
                  ${product.compareAtPrice.toFixed(2)}
                </span>
              )}
            </div>

            <p className="text-xs text-slate-600 mt-3 leading-relaxed">
              {product.description}
            </p>

            {/* Variant Options */}
            {product.variantTypes && product.variantTypes.map((vType) => (
              <div key={vType.name} className="mt-4">
                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                  {vType.name}: <span className="text-slate-600 font-medium">{selectedOptions[vType.name] || vType.options[0]}</span>
                </label>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={vType.name}>
                  {vType.options.map((opt) => {
                    const isSelected = (selectedOptions[vType.name] || vType.options[0]) === opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => handleOptionChange(vType.name, opt)}
                        role="radio"
                        aria-checked={isSelected}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                          isSelected
                            ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Quantity Stepper */}
            <div className="mt-5 flex items-center gap-4">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">Qty</span>
              <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-slate-50">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3 py-1.5 text-slate-700 hover:bg-slate-200 font-bold focus-visible:outline-none focus-visible:bg-amber-100"
                >
                  -
                </button>
                <span className="px-3 text-xs font-extrabold text-slate-900">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  aria-label="Increase quantity"
                  className="px-3 py-1.5 text-slate-700 hover:bg-slate-200 font-bold focus-visible:outline-none focus-visible:bg-amber-100"
                >
                  +
                </button>
              </div>
              <span className="text-xs text-emerald-700 font-semibold">
                {product.stock} items in stock
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 pt-4 border-t border-slate-200 space-y-3">
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className={`flex-1 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                  added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white shadow-md'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>Add To Cart</span>
                  </>
                )}
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                className={`p-3.5 rounded-xl border transition-colors flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                  inWishlist
                    ? 'bg-rose-50 border-rose-200 text-rose-600'
                    : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
              </button>
            </div>

            <button
              onClick={() => {
                setQuickViewProduct(null);
                navigate(`/product/${product.slug}`);
              }}
              className="w-full text-center text-xs font-bold text-slate-600 hover:text-slate-900 py-1 focus-visible:outline-none focus-visible:underline"
            >
              View Full Product Specifications & Reviews →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
