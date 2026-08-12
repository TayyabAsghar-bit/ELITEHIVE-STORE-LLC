import React, { useState, useEffect } from 'react';
import { 
  Star, 
  ShoppingBag, 
  Heart, 
  Truck, 
  ShieldCheck, 
  RotateCcw, 
  Check, 
  ArrowLeft,
  Share2,
  CheckCircle2,
  MessageSquare,
  ThumbsUp,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  HelpCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/common/ProductCard';
import { ProductImage } from '../components/common/ProductImage';
import { SEOHead } from '../components/common/SEOHead';

export const ProductDetailPage: React.FC = () => {
  const { 
    products, 
    reviews, 
    routeParams, 
    navigate, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    addReview,
    showToast
  } = useStore();

  const slug = routeParams.slug || window.location.pathname.split('/').pop();
  const product = products.find((p) => p.slug === slug || p.id === slug) || products[0];

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'shipping' | 'reviews' | 'faq'>('description');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [added, setAdded] = useState(false);

  // New review form
  const [reviewName, setReviewName] = useState('');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  const inWishlist = isInWishlist(product.id);

  // Get product reviews
  const productReviews = reviews.filter((r) => r.productId === product.id);

  // Initialize selected options on product load
  useEffect(() => {
    if (product.variantTypes) {
      const initialOpts: Record<string, string> = {};
      product.variantTypes.forEach((v) => {
        initialOpts[v.name] = v.options[0];
      });
      setSelectedOptions(initialOpts);
    }
    setSelectedImageIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id]);

  const handleOptionChange = (optionName: string, optionValue: string) => {
    setSelectedOptions((prev) => ({ ...prev, [optionName]: optionValue }));
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedOptions);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedOptions);
    navigate('/checkout');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;
    addReview({
      productId: product.id,
      authorName: reviewName.trim(),
      rating: reviewRating,
      title: reviewTitle.trim() || 'Great product',
      comment: reviewComment.trim(),
      verifiedPurchase: true
    });
    setReviewName('');
    setReviewTitle('');
    setReviewComment('');
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const categorySlug = product.category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SEOHead
        title={`${product.name} — ELITEHIVE STORE`}
        description={product.seoDescription || product.shortDescription || product.description}
        canonicalPath={`/product/${product.slug}`}
        keywords={`${product.name}, ${product.brand || 'ELITEHIVE'}, ${product.category}, buy ${product.name}`}
        ogType="product"
        ogImage={product.images[0]}
        product={product}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Shop', path: '/shop' },
          { name: product.category, path: `/category/${categorySlug}` },
          { name: product.name, path: `/product/${product.slug}` }
        ]}
      />
      
      {/* BREADCRUMB NAVIGATION */}
      <div className="flex items-center gap-2 text-xs text-slate-500 flex-wrap">
        <button onClick={() => navigate('/home')} className="hover:text-slate-900">Home</button>
        <span>/</span>
        <button onClick={() => navigate('/shop')} className="hover:text-slate-900">Shop</button>
        <span>/</span>
        <button onClick={() => navigate('/shop')} className="hover:text-slate-900">{product.category}</button>
        <span>/</span>
        <span className="font-bold text-slate-900 truncate max-w-xs">{product.name}</span>
      </div>

      {/* TOP SECTION: GALLERY + DETAILS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* GALLERY (7 cols on lg) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-3xl overflow-hidden bg-slate-50 border border-slate-200 shadow-xs group">
            <ProductImage
              src={product.images[selectedImageIndex] || product.images[0]}
              alt={product.name}
              aspectRatio="4/3"
              targetWidth={1200}
              loading="eager"
              className="group-hover:scale-105 transition-transform duration-500 cursor-zoom-in"
            />

            {/* Badges Overlay */}
            <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10 pointer-events-none items-start">
              {product.isNewArrival && (
                <span className="px-3 py-1 bg-emerald-600 text-white font-extrabold text-xs uppercase tracking-wider rounded-full shadow-md">
                  NEW
                </span>
              )}
              {product.isBestSeller && (
                <span className="px-3 py-1 bg-amber-500 text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-full shadow-md">
                  BESTSELLER
                </span>
              )}
              {product.badge && !product.isNewArrival && !product.isBestSeller && (
                <span className="px-3 py-1 bg-slate-900 text-white font-extrabold text-xs uppercase tracking-wider rounded-full shadow-md">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Gallery Navigation Arrows */}
            {product.images.length > 1 && (
              <>
                <button
                  onClick={() => setSelectedImageIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1))}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-xs text-slate-900 hover:bg-white flex items-center justify-center shadow-md transition-all opacity-80 hover:opacity-100 z-10"
                  aria-label="Previous Image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setSelectedImageIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-xs text-slate-900 hover:bg-white flex items-center justify-center shadow-md transition-all opacity-80 hover:opacity-100 z-10"
                  aria-label="Next Image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-slate-900/80 text-white text-[11px] font-bold backdrop-blur-xs z-10">
                  {selectedImageIndex + 1} / {product.images.length}
                </div>
              </>
            )}

            <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-white/80 backdrop-blur-xs text-slate-700 text-[10px] font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
              <ZoomIn className="w-3 h-3 text-slate-900" />
              <span>Hover to zoom</span>
            </div>
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-20 h-20 rounded-2xl border-2 overflow-hidden shrink-0 transition-all ${
                    selectedImageIndex === idx ? 'border-slate-900 scale-95 shadow-md' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <ProductImage src={img} alt="" aspectRatio="1/1" targetWidth={200} showSkeleton={false} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* DETAILS (5 cols on lg) */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-widest text-amber-700">
                {product.brand} • {product.category}
              </span>
              <span className="text-xs text-slate-400 font-mono">SKU: {product.sku}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 leading-tight">
              {product.name}
            </h1>

            {/* Rating Stars */}
            <div className="flex items-center gap-2 mt-3">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-slate-300'}`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-800">{product.rating}</span>
              <span className="text-xs text-slate-500">({product.reviewCount} customer reviews)</span>
            </div>

            {/* Price Row */}
            <div className="flex items-baseline gap-3 mt-4 pt-4 border-t border-slate-100">
              <span className="text-3xl font-black text-slate-900">
                ${product.price.toFixed(2)}
              </span>
              {product.compareAtPrice && (
                <>
                  <span className="text-base text-slate-400 line-through">
                    ${product.compareAtPrice.toFixed(2)}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-amber-100 text-amber-900">
                    Save ${(product.compareAtPrice - product.price).toFixed(2)}
                  </span>
                </>
              )}
            </div>

            <p className="text-xs text-slate-600 mt-4 leading-relaxed">
              {product.shortDescription}
            </p>
          </div>

          {/* Variant Selectors */}
          {product.variantTypes && product.variantTypes.map((vType) => (
            <div key={vType.name} className="space-y-2 pt-2">
              <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider">
                {vType.name}: <span className="text-amber-700">{selectedOptions[vType.name] || vType.options[0]}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {vType.options.map((opt) => {
                  const isSelected = (selectedOptions[vType.name] || vType.options[0]) === opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => handleOptionChange(vType.name, opt)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                        isSelected
                          ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Quantity & Inventory Status */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">Quantity</span>
              <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                In Stock ({product.stock} available)
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center border border-slate-300 rounded-xl bg-slate-50 overflow-hidden focus-within:ring-2 focus-within:ring-amber-500">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3 py-2 text-slate-700 hover:bg-slate-200 font-bold focus-visible:outline-none focus-visible:bg-slate-200"
                >
                  -
                </button>
                <span className="px-4 text-xs font-extrabold text-slate-900" aria-label={`Quantity: ${quantity}`}>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  aria-label="Increase quantity"
                  className="px-3 py-2 text-slate-700 hover:bg-slate-200 font-bold focus-visible:outline-none focus-visible:bg-slate-200"
                >
                  +
                </button>
              </div>

              <div className="text-xs text-slate-500 font-medium">
                Total: <strong className="text-slate-900">${(product.price * quantity).toFixed(2)}</strong>
              </div>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="space-y-3 pt-4 border-t border-slate-200">
            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                aria-label={`Add ${quantity} ${product.name} to cart`}
                className={`flex-1 py-4 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                  added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>Add To Cart</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={inWishlist ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
                className={`p-4 rounded-xl border transition-colors flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                  inWishlist ? 'bg-rose-50 border-rose-200 text-rose-600' : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              disabled={product.stock <= 0}
              className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider transition-all shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              Buy Now — Fast Express Checkout
            </button>
          </div>

          {/* VALUE PROPOSITION BOX */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-amber-600" />
              <span>{product.shippingInformation}</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-emerald-600" />
              <span>{product.returnInformation}</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Official 1-Year ELITEHIVE Store Manufacturer Warranty</span>
            </div>
          </div>

        </div>

      </div>

      {/* TABBED INFORMATION SECTION */}
      <div className="pt-10 border-t border-slate-200">
        
        {/* Tab Headers */}
        <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto">
          {[
            { id: 'description', label: 'Features & Overview' },
            { id: 'specs', label: 'Technical Specifications' },
            { id: 'shipping', label: 'Shipping & Returns' },
            { id: 'reviews', label: `Customer Reviews (${productReviews.length})` },
            { id: 'faq', label: 'Product FAQs' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3 text-xs font-bold transition-all border-b-2 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-slate-900 text-slate-900 font-extrabold'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="py-8">
          {activeTab === 'description' && (
            <div className="space-y-6 max-w-3xl">
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Product Description</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{product.description}</p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">Key Highlights</h3>
                <ul className="space-y-2">
                  {product.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="max-w-2xl bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">Technical Specifications</h3>
              <div className="divide-y divide-slate-200 text-xs">
                {Object.entries(product.specifications).map(([key, val]) => (
                  <div key={key} className="py-2.5 flex justify-between">
                    <span className="font-semibold text-slate-500">{key}</span>
                    <span className="font-bold text-slate-900">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-4 max-w-3xl text-xs text-slate-700 leading-relaxed">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <h4 className="font-bold text-slate-900 text-sm">Shipping Information</h4>
                <p>{product.shippingInformation}</p>
                <p>All items undergo multi-point quality check prior to dispatch from our Austin, TX warehouse.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <h4 className="font-bold text-slate-900 text-sm">Return & Exchange Policy</h4>
                <p>{product.returnInformation}</p>
                <p>If you are not completely satisfied, contact us at <strong>masoodulhassan00078@gmail.com</strong> for a prepaid return label.</p>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-8">
              
              {/* Rating Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 rounded-2xl bg-slate-50 border border-slate-200 items-center">
                <div className="text-center md:text-left space-y-1">
                  <span className="text-4xl font-black text-slate-900">{product.rating}</span>
                  <div className="flex justify-center md:justify-start text-amber-400 my-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-slate-300'}`} />
                    ))}
                  </div>
                  <p className="text-xs text-slate-500">Based on {product.reviewCount} customer reviews</p>
                </div>

                <div className="md:col-span-2 space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center gap-3">
                    <span className="w-8 font-semibold">5 ★</span>
                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-400 w-[85%]" />
                    </div>
                    <span className="w-10 text-right">85%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-8 font-semibold">4 ★</span>
                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-400 w-[12%]" />
                    </div>
                    <span className="w-10 text-right">12%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-8 font-semibold">3 ★</span>
                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-400 w-[3%]" />
                    </div>
                    <span className="w-10 text-right">3%</span>
                  </div>
                </div>
              </div>

              {/* Written Reviews List */}
              <div className="space-y-4">
                {productReviews.length === 0 ? (
                  <p className="text-xs text-slate-500 py-4">No reviews written yet. Be the first customer to leave feedback!</p>
                ) : (
                  productReviews.map((rev) => (
                    <div key={rev.id} className="p-5 rounded-2xl border border-slate-200 bg-white space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs text-slate-900">{rev.authorName}</span>
                          {rev.verifiedPurchase && (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                              Verified Purchase
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-400">{rev.date}</span>
                      </div>

                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'text-slate-300'}`} />
                        ))}
                      </div>

                      <h4 className="font-bold text-xs text-slate-900">{rev.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Submit Review Form */}
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 max-w-xl">
                <h3 className="font-extrabold text-sm text-slate-900 mb-3">Write a Customer Review</h3>
                <form onSubmit={handleReviewSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Your Rating</label>
                    <div className="flex gap-1 text-amber-400 cursor-pointer">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          onClick={() => setReviewRating(star)}
                          className={`w-5 h-5 ${star <= reviewRating ? 'fill-current' : 'text-slate-300'}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex M."
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Review Headline</label>
                    <input
                      type="text"
                      placeholder="e.g. Excellent build quality!"
                      value={reviewTitle}
                      onChange={(e) => setReviewTitle(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Detailed Feedback</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Share your experience with this product..."
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors"
                  >
                    Submit Verified Review
                  </button>
                </form>
              </div>

            </div>
          )}

          {activeTab === 'faq' && (
            <div className="space-y-4 max-w-3xl">
              <h3 className="text-base font-bold text-slate-900 mb-4">Frequently Asked Questions</h3>
              {[
                {
                  q: `What is included in the box with ${product.name}?`,
                  a: `You will receive the ${product.name}, quick setup documentation, authentic ELITEHIVE warranty registration card, and appropriate power/charging accessories.`
                },
                {
                  q: 'How fast will my order ship from Austin, TX?',
                  a: 'Orders placed before 2 PM CST ship out the same business day. Delivery within the USA usually takes 2-4 business days.'
                },
                {
                  q: 'What warranty coverage comes with this purchase?',
                  a: 'ELITEHIVE STORE provides a complimentary 1-Year Limited Manufacturer Warranty covering electrical and structural hardware defects.'
                },
                {
                  q: 'How do I return this item if I change my mind?',
                  a: 'We offer hassle-free 30-day returns. Contact masoodulhassan00078@gmail.com with your order number to receive a prepaid shipping label.'
                }
              ].map((faq, idx) => (
                <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/50">
                  <button
                    onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                    className="w-full px-5 py-4 text-left font-bold text-xs sm:text-sm text-slate-900 flex justify-between items-center hover:bg-slate-100/80 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-amber-600 shrink-0" />
                      {faq.q}
                    </span>
                    {openFaqIndex === idx ? (
                      <ChevronUp className="w-4 h-4 text-slate-500" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-500" />
                    )}
                  </button>
                  {openFaqIndex === idx && (
                    <div className="px-5 pb-4 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-200/60 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <div className="pt-12 border-t border-slate-200 pb-16 lg:pb-0">
          <h2 className="text-xl font-black text-slate-900 mb-6">You May Also Like</h2>
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* MOBILE STICKY BOTTOM BUY BAR */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3 shadow-2xl z-30 flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] text-slate-500 font-medium truncate">{product.name}</p>
          <p className="text-sm font-black text-slate-900">${product.price.toFixed(2)}</p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className={`px-3 py-2.5 rounded-xl font-extrabold text-xs transition-all shadow-xs flex items-center gap-1 ${
              added ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-white'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{added ? 'Added!' : 'Add'}</span>
          </button>
          <button
            onClick={handleBuyNow}
            disabled={product.stock <= 0}
            className="px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-xs whitespace-nowrap"
          >
            Buy Now
          </button>
        </div>
      </div>

    </div>
  );
};
