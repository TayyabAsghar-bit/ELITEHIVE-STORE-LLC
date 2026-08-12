import React from 'react';
import { ShieldCheck, Sparkles, Truck, ShoppingBag, HeartHandshake, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SEOHead } from '../components/common/SEOHead';

export const AboutPage: React.FC = () => {
  const { navigate } = useStore();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12 sm:space-y-16">
      <SEOHead
        title="About Us — ELITEHIVE STORE"
        description="Discover the story behind ELITEHIVE STORE. Dedicated to delivering curated premium tech accessories, EDC gear, and everyday lifestyle essentials."
        canonicalPath="/about"
        keywords="About ELITEHIVE, ELITEHIVE STORE story, premium e-commerce store, quality tech accessories"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' }
        ]}
      />
      
      {/* BRAND HERO SECTION */}
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <span className="px-3.5 py-1.5 bg-amber-100 text-amber-900 rounded-full font-extrabold text-[11px] uppercase tracking-wider inline-flex items-center gap-1.5 border border-amber-200">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>About ELITEHIVE STORE</span>
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
          Curated Quality & Effortless Shopping
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
          ELITEHIVE STORE is dedicated to delivering a refined online shopping experience. We offer a thoughtfully selected collection of high-quality products designed for daily convenience, functional design, and dependable utility.
        </p>
      </div>

      {/* CORE VALUE PILLARS (QUALITY, PRODUCT SELECTION, CUSTOMER EXPERIENCE, SIMPLE SHOPPING, RELIABLE SERVICE) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Pillar 1: Quality */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:border-slate-300 transition-all space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center font-bold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-base text-slate-900">Uncompromising Quality</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            We focus on products built with durable materials, practical engineering, and clean design. Every item is reviewed for structural integrity and real-world performance before joining our store.
          </p>
        </div>

        {/* Pillar 2: Product Selection */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:border-slate-300 transition-all space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-emerald-400 flex items-center justify-center font-bold">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-base text-slate-900">Thoughtful Selection</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Our catalog features essential electronics, home organization goods, lifestyle accessories, and travel gear. We prioritize catalog depth and quality over clutter.
          </p>
        </div>

        {/* Pillar 3: Customer Experience */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:border-slate-300 transition-all space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center font-bold">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-base text-slate-900">Customer Experience</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Your satisfaction guides our operation. We provide attentive support, transparent communication, and clear product information so you can shop with total confidence.
          </p>
        </div>

        {/* Pillar 4: Simple Shopping */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:border-slate-300 transition-all space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-blue-400 flex items-center justify-center font-bold">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-base text-slate-900">Simple Shopping</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            From intuitive site search and category filters to quick checkout options and transparent pricing, we eliminate unnecessary friction from your online purchase.
          </p>
        </div>

        {/* Pillar 5: Reliable Service */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:border-slate-300 transition-all space-y-3 md:col-span-2 lg:col-span-2">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-purple-400 flex items-center justify-center font-bold">
            <Truck className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-base text-slate-900">Reliable Order Fulfillment</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            We handle order processing with care and precision. Every order includes tracking details and dispatch updates so you can follow your package from our warehouse to your doorway.
          </p>
        </div>

      </div>

      {/* COMMITMENTS SUMMARY LIST */}
      <div className="bg-slate-50 p-8 sm:p-10 rounded-3xl border border-slate-200/80 space-y-6">
        <div className="max-w-xl space-y-2">
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">Our Guiding Standards</span>
          <h2 className="text-2xl font-black text-slate-900">What You Can Expect From Us</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-700">
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 block mb-0.5">Clear Product Specifications</span>
              <p className="text-slate-500">Accurate dimensions, materials, and features detailed on every product page.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 block mb-0.5">Encrypted Checkout Security</span>
              <p className="text-slate-500">Standard SSL encryption safeguards all customer billing and shipping details.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 block mb-0.5">Real-Time Order Tracking</span>
              <p className="text-slate-500">Track package fulfillment milestones using your Order ID and email address.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 block mb-0.5">Responsive Support Desk</span>
              <p className="text-slate-500">Direct phone and email contact options for quick resolution of any questions.</p>
            </div>
          </div>
        </div>

        <div className="pt-2 flex justify-center sm:justify-start">
          <button
            onClick={() => navigate('/shop')}
            className="px-8 py-3.5 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Browse Products Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
};
