import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  CreditCard,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const Footer: React.FC = () => {
  const { navigate, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      showToast('Thank you for subscribing! Check your inbox for 10% off.', 'success');
      setEmail('');
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-12">
      {/* Value Proposition Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 mb-12 border-b border-slate-800">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/60 border border-slate-800">
            <div className="w-12 h-12 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Free Express Shipping</h4>
              <p className="text-xs text-slate-400 mt-0.5">On all US orders over $50</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/60 border border-slate-800">
            <div className="w-12 h-12 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">30-Day Easy Returns</h4>
              <p className="text-xs text-slate-400 mt-0.5">Hassle-free money back guarantee</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/60 border border-slate-800">
            <div className="w-12 h-12 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Tokenized Encrypted Checkout</h4>
              <p className="text-xs text-slate-400 mt-0.5">SSL 256-bit secure bank protection</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/60 border border-slate-800">
            <div className="w-12 h-12 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Dedicated Support</h4>
              <p className="text-xs text-slate-400 mt-0.5">Ready to assist you 24/7</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/home')}>
              <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-900 font-extrabold text-lg flex items-center justify-center">
                EH
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                ELITEHIVE <span className="text-amber-400 font-light text-xs tracking-widest uppercase">STORE</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
              Discover carefully selected lifestyle, technology, home, travel, and personal products designed to bring quality, convenience, and value to everyday living.
            </p>

            {/* Newsletter Subscription */}
            <div className="pt-2">
              <p id="newsletter-label" className="text-xs font-semibold text-slate-200 mb-2">Subscribe for exclusive VIP deals & 10% off</p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium bg-emerald-950/40 p-2.5 rounded-lg border border-emerald-800" role="status">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>You're subscribed! Use code WELCOME10 at checkout.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                  <label htmlFor="footer-newsletter-email" className="sr-only">Email address for newsletter</label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    placeholder="Enter your email address..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    aria-labelledby="newsletter-label"
                    className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400"
                  />
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-1 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <span>Join</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Quick Shop Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-4">Shop Products</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><button onClick={() => navigate('/shop')} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">All Products</button></li>
              <li><button onClick={() => navigate('/shop')} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">Everyday Essentials</button></li>
              <li><button onClick={() => navigate('/shop')} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">Technology Accessories</button></li>
              <li><button onClick={() => navigate('/shop')} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">Home & Lifestyle</button></li>
              <li><button onClick={() => navigate('/shop')} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">Travel Gear</button></li>
              <li><button onClick={() => navigate('/shop')} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">Personal Accessories</button></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-4">Customer Care</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><button onClick={() => navigate('/order-tracking')} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">Track Your Order</button></li>
              <li><button onClick={() => navigate('/contact')} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">Contact Support</button></li>
              <li><button onClick={() => navigate('/faq')} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">Frequently Asked Questions</button></li>
              <li><button onClick={() => navigate('/policy/shipping')} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">Shipping Policy</button></li>
              <li><button onClick={() => navigate('/policy/returns')} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">Return & Refund Policy</button></li>
              <li><button onClick={() => navigate('/account')} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">My Account & Address</button></li>
            </ul>
          </div>

          {/* Corporate Info */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-4">Corporate Info</h4>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>5900 BALCONES DR STE 37643<br />AUSTIN, TX 78731, USA</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                <a href="tel:+447782262750" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">+44 7782 262750</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                <a href="mailto:masoodulhassan00078@gmail.com" className="hover:text-white truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">masoodulhassan00078@gmail.com</a>
              </li>
              <li>
                <button onClick={() => navigate('/about')} className="hover:text-white text-slate-300 font-medium underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">
                  About ELITEHIVE STORE
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar & Legal */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} ELITEHIVE STORE. All Rights Reserved.</p>
          
          <div className="flex flex-wrap gap-4 text-slate-400">
            <button onClick={() => navigate('/policy/privacy')} className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">Privacy Policy</button>
            <span aria-hidden="true">•</span>
            <button onClick={() => navigate('/policy/terms')} className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">Terms of Service</button>
            <span aria-hidden="true">•</span>
            <button onClick={() => navigate('/policy/shipping')} className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">Shipping Info</button>
            <span aria-hidden="true">•</span>
            <button onClick={() => navigate('/admin')} className="hover:text-amber-400 font-semibold text-amber-500/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xs">Admin Portal</button>
          </div>

          {/* Payment Provider Badges */}
          <div className="flex items-center gap-2 text-slate-400">
            <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-500 mr-1">Protected By</span>
            <span className="px-2 py-1 bg-slate-800 rounded-md font-bold text-[10px] text-slate-300">VISA</span>
            <span className="px-2 py-1 bg-slate-800 rounded-md font-bold text-[10px] text-slate-300">Mastercard</span>
            <span className="px-2 py-1 bg-slate-800 rounded-md font-bold text-[10px] text-slate-300">Apple Pay</span>
            <span className="px-2 py-1 bg-slate-800 rounded-md font-bold text-[10px] text-slate-300">PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
