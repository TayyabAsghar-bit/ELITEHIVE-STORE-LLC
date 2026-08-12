import React from 'react';
import { Truck, Phone, Mail, ShieldCheck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const TopBar: React.FC = () => {
  const { navigate } = useStore();

  return (
    <div className="bg-slate-900 text-slate-200 text-xs py-2 px-3 sm:px-4 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1.5 sm:gap-2 text-center sm:text-left">
        <div className="flex items-center gap-2 sm:gap-4 flex-wrap justify-center sm:justify-start">
          <span className="flex items-center gap-1.5 text-amber-400 font-medium text-[11px] sm:text-xs">
            <Truck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>FREE Express Shipping on orders over $50</span>
          </span>
          <span className="hidden md:inline text-slate-600" aria-hidden="true">|</span>
          <span className="hidden md:flex items-center gap-1 text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>30-Day Risk-Free Guarantee</span>
          </span>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-4 text-slate-300 flex-wrap justify-center">
          <a
            href="tel:+447782262750"
            aria-label="Call customer support at +44 7782 262750"
            className="flex items-center gap-1 hover:text-white transition-colors py-1 text-[11px] sm:text-xs rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <Phone className="w-3 h-3 text-amber-400 shrink-0" aria-hidden="true" />
            <span>+44 7782 262750</span>
          </a>
          <a
            href="mailto:masoodulhassan00078@gmail.com"
            aria-label="Email customer support at masoodulhassan00078@gmail.com"
            className="hidden lg:flex items-center gap-1 hover:text-white transition-colors py-1 text-xs rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <Mail className="w-3 h-3 text-amber-400 shrink-0" aria-hidden="true" />
            <span>masoodulhassan00078@gmail.com</span>
          </a>
          <button
            onClick={() => navigate('/order-tracking')}
            className="hover:text-amber-400 transition-colors font-medium underline underline-offset-2 py-1 text-[11px] sm:text-xs rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            Track Order
          </button>
          <span className="text-slate-700" aria-hidden="true">|</span>
          <button
            onClick={() => navigate('/admin')}
            className="text-amber-400 font-bold hover:text-amber-300 transition-colors flex items-center gap-1 py-1 text-[11px] sm:text-xs rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <span>Admin</span>
          </button>
        </div>
      </div>
    </div>
  );
};
