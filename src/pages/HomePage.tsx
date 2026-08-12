import React from 'react';
import { 
  ArrowRight, 
  Truck, 
  ShieldCheck, 
  RotateCcw, 
  Headphones, 
  Star, 
  Zap, 
  Sparkles, 
  CheckCircle2, 
  ShoppingBag,
  Award
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/common/ProductCard';
import { ProductImage } from '../components/common/ProductImage';
import { SEOHead } from '../components/common/SEOHead';

export const HomePage: React.FC = () => {
  const { products, navigate, setFilters } = useStore();

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 8);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 6);
  const newArrivals = products.filter((p) => p.isNewArrival || p.badge === 'Popular' || p.badge === 'Handcrafted').slice(0, 6);

  const categories = [
    {
      name: 'Technology Accessories',
      itemCount: '12 Items',
      image: 'https://images.unsplash.com/photo-1622445268465-843d31fc3876?auto=format&fit=crop&w=600&q=80',
      description: 'Docks, wireless audio & high-speed chargers'
    },
    {
      name: 'Everyday Essentials',
      itemCount: '18 Items',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
      description: 'Backpacks, insulated bottles & RFID wallets'
    },
    {
      name: 'Home & Lifestyle',
      itemCount: '15 Items',
      image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80',
      description: 'Aroma diffusers, smart dispensers & decor'
    },
    {
      name: 'Travel',
      itemCount: '10 Items',
      image: 'https://images.unsplash.com/photo-1565026057447-b88e3f29042b?auto=format&fit=crop&w=600&q=80',
      description: 'Carry-on luggage, packing cubes & adapters'
    },
    {
      name: 'Personal Accessories',
      itemCount: '14 Items',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
      description: 'Minimalist watches, sunglasses & toiletry kits'
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      <SEOHead
        title="ELITEHIVE STORE — Curated Tech Accessories, EDC Gear & Home Essentials"
        description="Discover ELITEHIVE STORE's curated catalog of luxury MagSafe charging docks, urban EDC backpacks, travel organizers, and minimalist home decor."
        canonicalPath="/"
        keywords="ELITEHIVE, tech accessories, EDC gear, MagSafe dock, everyday carry, travel luggage, modern home essentials"
        breadcrumbs={[{ name: 'Home', path: '/' }]}
      />
      
      {/* SECTION 1 — SMART HERO */}
      <section className="relative bg-slate-900 text-white overflow-hidden py-16 sm:py-24 border-b border-slate-800">
        {/* Subtle Background Accent Gradient */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-amber-400 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Curated Everyday Living Essentials</span>
              </div>

              <h1 className="text-3xl sm:text-5xl xl:text-6xl font-black text-white tracking-tight leading-[1.1]">
                Smart Products. <br className="hidden sm:inline" />
                <span className="text-amber-400">Better Everyday.</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Discover carefully selected products designed to bring quality, convenience, and functional value to your daily routine — backed by 30-day money-back guarantee.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={() => navigate('/shop')}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider transition-all duration-200 shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2 active:scale-95"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Shop Now</span>
                </button>

                <button
                  onClick={() => {
                    setFilters((f) => ({ ...f, sortBy: 'featured' }));
                    navigate('/shop');
                  }}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                >
                  <span>Explore Featured</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Social Proof Stats */}
              <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-center lg:text-left">
                <div>
                  <p className="text-xl sm:text-2xl font-black text-white">12,500+</p>
                  <p className="text-[11px] text-slate-400 font-medium">Happy Customers</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-black text-amber-400">4.9 ★</p>
                  <p className="text-[11px] text-slate-400 font-medium">Average Rating</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-black text-white">24h</p>
                  <p className="text-[11px] text-slate-400 font-medium">Fast Dispatch</p>
                </div>
              </div>
            </div>

            {/* Right Visual Product Card Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden bg-slate-800 border border-slate-700/80 shadow-2xl p-4 sm:p-6 space-y-4">
                <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-700">
                  <ProductImage
                    src="https://images.unsplash.com/photo-1622445268465-843d31fc3876?auto=format&fit=crop&w=800&q=80"
                    alt="HiveCharge Dock"
                    aspectRatio="4/3"
                    targetWidth={800}
                    loading="eager"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 bg-amber-500 text-slate-950 font-extrabold text-[10px] rounded-full uppercase tracking-wide z-10">
                    Flagship Pick
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-extrabold text-base text-white">HiveCharge Pro 3-in-1 Dock</h3>
                    <p className="text-xs text-slate-400">Official 15W MagSafe Fast Wireless Dock</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400 line-through">$69.99</p>
                    <p className="text-lg font-black text-amber-400">$49.99</p>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/product/hivecharge-pro-3-in-1-magsafe-dock')}
                  className="w-full py-3 bg-white hover:bg-slate-100 text-slate-950 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2"
                >
                  <span>View Flagship Product</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Immediate Trust Badges Bar */}
        <div className="mt-12 bg-slate-950/80 border-t border-slate-800 py-4 px-4">
          <div className="max-w-7xl mx-auto flex flex-wrap justify-center lg:justify-between items-center gap-6 text-slate-300 text-xs font-medium">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-amber-400" />
              <span>Free & Fast Express Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Tokenized Encrypted Checkout</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-blue-400" />
              <span>30-Day Money-Back Returns</span>
            </div>
            <div className="flex items-center gap-2">
              <Headphones className="w-4 h-4 text-purple-400" />
              <span>24/7 Dedicated Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-amber-700 text-xs font-bold uppercase tracking-widest">
              <Zap className="w-4 h-4" />
              <span>Curated Selection</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              Featured Products
            </h2>
          </div>

          <button
            onClick={() => navigate('/shop')}
            className="text-xs font-extrabold text-slate-900 hover:text-amber-600 flex items-center gap-1 transition-colors self-start sm:self-auto"
          >
            <span>View All Catalog ({products.length})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 3 — CATEGORY DISCOVERY */}
      <section className="bg-slate-50 py-16 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold text-amber-700 uppercase tracking-widest">
              Explore Collections
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              Shop By Category
            </h2>
            <p className="text-xs text-slate-500 mt-2">
              Discover organized merchandise tailor-made for tech enthusiasts, commuters, homeowners, and travelers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.name}
                onClick={() => {
                  setFilters((f) => ({ ...f, category: cat.name }));
                  navigate('/shop');
                }}
                className="group relative rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div className="overflow-hidden bg-slate-100">
                  <ProductImage
                    src={cat.image}
                    alt={cat.name}
                    aspectRatio="4/3"
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 bg-white flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-xs text-slate-900 group-hover:text-amber-600 transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{cat.description}</p>
                  </div>
                  <span className="text-[10px] font-bold text-amber-700 mt-3 inline-block uppercase tracking-wider">
                    Browse Category →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — BEST SELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-amber-700 text-xs font-bold uppercase tracking-widest">
              <Award className="w-4 h-4" />
              <span>Customer Favorites</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              Best Sellers
            </h2>
          </div>

          <button
            onClick={() => {
              setFilters((f) => ({ ...f, sortBy: 'bestselling' }));
              navigate('/shop');
            }}
            className="text-xs font-extrabold text-slate-900 hover:text-amber-600 flex items-center gap-1 transition-colors"
          >
            <span>See Best Seller Rankings</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 5 — PROMOTIONAL BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-slate-900 text-white overflow-hidden p-8 sm:p-12 lg:p-16 border border-slate-800 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="relative z-10 max-w-xl text-center lg:text-left space-y-4">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 font-bold text-xs uppercase tracking-wider border border-amber-500/30">
              Limited VIP Promotion
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
              Upgrade Your Everyday
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Discover products selected for quality, practicality, and modern living. Apply coupon code <strong className="text-amber-400">WELCOME10</strong> at checkout for 10% off your entire order.
            </p>
            <div className="pt-2">
              <button
                onClick={() => navigate('/shop')}
                className="px-8 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg shadow-amber-500/20 inline-flex items-center gap-2"
              >
                <span>Shop Best Sellers</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Banner Visual */}
          <div className="relative z-10 flex gap-4 overflow-hidden rounded-2xl border border-slate-700/80 p-2 bg-slate-800/80">
            <img
              src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80"
              alt="Everyday Carry"
              className="w-36 h-36 object-cover rounded-xl border border-slate-700"
            />
            <img
              src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&q=80"
              alt="ApexSound Earbuds"
              className="w-36 h-36 object-cover rounded-xl border border-slate-700 hidden sm:block"
            />
          </div>
        </div>
      </section>

      {/* SECTION 6 — NEW ARRIVALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-amber-700 text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-4 h-4" />
              <span>Just Added</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              New Arrivals
            </h2>
          </div>

          <button
            onClick={() => {
              setFilters((f) => ({ ...f, sortBy: 'newest' }));
              navigate('/shop');
            }}
            className="text-xs font-extrabold text-slate-900 hover:text-amber-600 flex items-center gap-1 transition-colors"
          >
            <span>Explore New Products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 7 — REVIEWS SHOWCASE */}
      <section className="bg-slate-900 text-white py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
              Verified Buyer Feedback
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
              Loved By Thousands Of Shoppers
            </h2>
            <div className="flex items-center justify-center gap-1 text-amber-400 mt-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
              <span className="text-sm font-bold text-white ml-2">4.9 / 5 Overall Satisfaction</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-800 border border-slate-700/80 space-y-3">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <h4 className="font-bold text-sm text-white">"Exceeded my expectations"</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                The HiveCharge MagSafe dock feels like something Apple would build. High quality materials, fast charging, and lightning quick delivery to Texas!
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-slate-400 border-t border-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Marcus V. — Verified Buyer</span>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-800 border border-slate-700/80 space-y-3">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <h4 className="font-bold text-sm text-white">"Best travel backpack ever"</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Took the EliteCarry 24L on a 4-day trip across Europe. The clamshell opening and dedicated laptop pouch made airport security zero stress.
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-slate-400 border-t border-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Sarah J. — Verified Buyer</span>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-800 border border-slate-700/80 space-y-3">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <h4 className="font-bold text-sm text-white">"Fast shipping & great customer service"</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Had a question about international plug adapters. Customer service replied in under 20 minutes via email. Highly reliable store.
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-slate-400 border-t border-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>David K. — Verified Buyer</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
