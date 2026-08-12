import React, { useState } from 'react';
import { 
  HelpCircle, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Package, 
  ShoppingBag, 
  Truck, 
  RotateCcw, 
  CreditCard, 
  User, 
  MapPin, 
  Mail, 
  Phone,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SEOHead } from '../components/common/SEOHead';

type FaqCategory = 'all' | 'products' | 'orders' | 'shipping' | 'returns' | 'payments' | 'account' | 'tracking';

interface FaqItem {
  id: string;
  category: FaqCategory;
  categoryLabel: string;
  q: string;
  a: string;
}

const FAQ_DATA: FaqItem[] = [
  // PRODUCTS
  {
    id: 'prod-1',
    category: 'products',
    categoryLabel: 'Products',
    q: 'How are products selected for ELITEHIVE STORE?',
    a: 'Our products are carefully evaluated based on material quality, practical everyday utility, and reliable performance. We focus on offering items that combine functional design with durable construction.'
  },
  {
    id: 'prod-2',
    category: 'products',
    categoryLabel: 'Products',
    q: 'Are all products sold on ELITEHIVE STORE brand new?',
    a: 'Yes, every product in our store is 100% brand new, authentic, and shipped in its original manufacturer packaging.'
  },
  {
    id: 'prod-3',
    category: 'products',
    categoryLabel: 'Products',
    q: 'How can I ensure I choose the right product or variant?',
    a: 'Detailed specifications, dimensions, color options, and usage guidance are provided on every product page. If you have specific questions before buying, our support team is happy to help.'
  },

  // ORDERS
  {
    id: 'ord-1',
    category: 'orders',
    categoryLabel: 'Orders',
    q: 'How do I place an order on ELITEHIVE STORE?',
    a: 'Browse our catalog, add your desired items to the shopping cart, and click Checkout. Follow the on-screen steps to enter your shipping address and payment details to complete your order.'
  },
  {
    id: 'ord-2',
    category: 'orders',
    categoryLabel: 'Orders',
    q: 'Will I receive an order confirmation email?',
    a: 'Yes. Upon successful checkout, an automated confirmation receipt containing your Order ID (e.g. EH-89201) and order summary is immediately sent to your billing email.'
  },
  {
    id: 'ord-3',
    category: 'orders',
    categoryLabel: 'Orders',
    q: 'Can I modify or cancel my order after it has been placed?',
    a: 'If you need to adjust your shipping address or request an order cancellation, please contact customer support as soon as possible with your Order ID. Once an order enters fulfillment, modifications may be limited.'
  },

  // SHIPPING
  {
    id: 'ship-1',
    category: 'shipping',
    categoryLabel: 'Shipping',
    q: 'How are shipping rates calculated?',
    a: 'Shipping charges are displayed at checkout based on your selected delivery method, destination address, and package weight.'
  },
  {
    id: 'ship-2',
    category: 'shipping',
    categoryLabel: 'Shipping',
    q: 'Where do orders ship from?',
    a: 'Orders are processed and dispatched from our primary US fulfillment center located in Austin, Texas.'
  },
  {
    id: 'ship-3',
    category: 'shipping',
    categoryLabel: 'Shipping',
    q: 'What should I do if my shipping status is delayed?',
    a: 'In rare cases of carrier delays, tracking updates may take up to 24-48 hours to reflect in the carrier network. If your package remains stalled beyond expected timelines, reach out to our team.'
  },

  // RETURNS
  {
    id: 'ret-1',
    category: 'returns',
    categoryLabel: 'Returns',
    q: 'What is the return policy at ELITEHIVE STORE?',
    a: 'Items in original, unused condition with complete packaging are eligible for return. Please review our full Returns Policy page for complete steps and criteria.'
  },
  {
    id: 'ret-2',
    category: 'returns',
    categoryLabel: 'Returns',
    q: 'How do I initiate a return or exchange request?',
    a: 'To begin a return, email customer support at masoodulhassan00078@gmail.com with your Order ID and reason for return. Our team will provide instructions and return routing.'
  },
  {
    id: 'ret-3',
    category: 'returns',
    categoryLabel: 'Returns',
    q: 'How are refunds processed once a return is received?',
    a: 'Once your returned package is received and inspected, eligible refunds are credited back to the original payment method used during checkout.'
  },

  // PAYMENTS
  {
    id: 'pay-1',
    category: 'payments',
    categoryLabel: 'Payments',
    q: 'Which payment options are accepted?',
    a: 'We accept major debit and credit cards (Visa, Mastercard, American Express, Discover), PayPal, Apple Pay, and Google Pay for secure payment convenience.'
  },
  {
    id: 'pay-2',
    category: 'payments',
    categoryLabel: 'Payments',
    q: 'Is my payment information kept secure?',
    a: 'Yes. Payment transactions are processed through encrypted, PCI-compliant payment gateways. Your sensitive payment credentials are never stored in plain text.'
  },
  {
    id: 'pay-3',
    category: 'payments',
    categoryLabel: 'Payments',
    q: 'What should I do if my payment is declined at checkout?',
    a: 'Please double-check that your billing address matches the address registered with your card issuer. Alternatively, try another payment method or contact your bank.'
  },

  // ACCOUNT
  {
    id: 'acc-1',
    category: 'account',
    categoryLabel: 'Account',
    q: 'Do I need to create an account to place an order?',
    a: 'No, guest checkout is fully supported. Creating an optional account allows you to view order history, save addresses, and track shipments faster.'
  },
  {
    id: 'acc-2',
    category: 'account',
    categoryLabel: 'Account',
    q: 'How do I reset my account password?',
    a: 'Click on the "Account" link in the header menu and select "Forgot Password". Enter your email address to receive password reset instructions.'
  },
  {
    id: 'acc-3',
    category: 'account',
    categoryLabel: 'Account',
    q: 'Can I update my stored profile or default address?',
    a: 'Yes. Log into your account dashboard, navigate to "Addresses" or "Profile", and update your preferred contact and shipping details.'
  },

  // ORDER TRACKING
  {
    id: 'trk-1',
    category: 'tracking',
    categoryLabel: 'Order Tracking',
    q: 'How do I track my order status?',
    a: 'Visit our dedicated "Order Tracking" page from the main menu or footer. Enter your Order Number (e.g. EH-89201) and billing email address to view current milestones.'
  },
  {
    id: 'trk-2',
    category: 'tracking',
    categoryLabel: 'Order Tracking',
    q: 'Where can I find my Order ID?',
    a: 'Your Order ID is a unique reference starting with "EH-" sent in your email order receipt right after purchase. Registered users can also find it in Account > Order History.'
  },
  {
    id: 'trk-3',
    category: 'tracking',
    categoryLabel: 'Order Tracking',
    q: 'Why hasn’t my carrier tracking number updated yet?',
    a: 'Carrier tracking numbers are generated when shipping labels are printed. Initial carrier scan events usually update when the package arrives at the regional sorting hub.'
  }
];

export const FaqPage: React.FC = () => {
  const { navigate } = useStore();
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openItemIds, setOpenItemIds] = useState<string[]>(['prod-1', 'ship-1', 'trk-1']);

  const toggleAccordion = (id: string) => {
    setOpenItemIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const categories: { key: FaqCategory; label: string; icon: React.ReactNode }[] = [
    { key: 'all', label: 'All FAQs', icon: <HelpCircle className="w-4 h-4" /> },
    { key: 'products', label: 'Products', icon: <Package className="w-4 h-4" /> },
    { key: 'orders', label: 'Orders', icon: <ShoppingBag className="w-4 h-4" /> },
    { key: 'shipping', label: 'Shipping', icon: <Truck className="w-4 h-4" /> },
    { key: 'returns', label: 'Returns', icon: <RotateCcw className="w-4 h-4" /> },
    { key: 'payments', label: 'Payments', icon: <CreditCard className="w-4 h-4" /> },
    { key: 'account', label: 'Account', icon: <User className="w-4 h-4" /> },
    { key: 'tracking', label: 'Order Tracking', icon: <MapPin className="w-4 h-4" /> }
  ];

  const filteredFaqs = FAQ_DATA.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = 
      item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const faqSchemaLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': FAQ_DATA.slice(0, 15).map(item => ({
      '@type': 'Question',
      'name': item.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': item.a
      }
    }))
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <SEOHead
        title="Frequently Asked Questions (FAQ) — ELITEHIVE STORE"
        description="Find answers to common questions regarding ELITEHIVE STORE orders, shipping rates, return policies, payment options, and account management."
        canonicalPath="/faq"
        keywords="ELITEHIVE FAQ, customer help, order shipping questions, returns policy FAQ"
        customJsonLd={faqSchemaLd}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'FAQ', path: '/faq' }
        ]}
      />
      
      {/* PAGE HEADER */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-xl mx-auto shadow-md border border-amber-300">
          <HelpCircle className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <span className="px-3 py-1 rounded-full bg-slate-900 text-amber-400 font-mono text-[10px] uppercase font-bold tracking-widest">
            HELP & SUPPORT CENTER
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-lg mx-auto">
          Find clear answers regarding products, order management, shipping procedures, returns, payment options, accounts, and order tracking.
        </p>
      </div>

      {/* SEARCH BAR & CATEGORY TABS */}
      <div className="space-y-6">
        
        {/* Search Input */}
        <div className="relative max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Search questions (e.g. tracking, returns, payment, shipping)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-300 rounded-2xl shadow-sm text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 font-medium"
          />
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-3.5 text-xs font-bold text-slate-400 hover:text-slate-600"
            >
              Clear
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 text-xs">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-3.5 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-amber-400 shadow-md scale-105'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

      </div>

      {/* FAQ ACCORDION LIST */}
      <div className="space-y-4 max-w-4xl mx-auto">
        {filteredFaqs.length === 0 ? (
          <div className="p-8 bg-white rounded-3xl border border-slate-200 text-center space-y-3">
            <HelpCircle className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="font-extrabold text-sm text-slate-900">No matching questions found</h3>
            <p className="text-xs text-slate-500">
              Try searching with a different term or clear your filter to view all topics.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
              className="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl"
            >
              Reset Search Filters
            </button>
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isOpen = openItemIds.includes(faq.id);
            return (
              <div 
                key={faq.id} 
                className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden transition-all hover:border-slate-300"
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full px-5 py-4 text-left font-extrabold text-xs sm:text-sm text-slate-900 flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] uppercase font-mono tracking-wider shrink-0">
                      {faq.categoryLabel}
                    </span>
                    <span className="truncate">{faq.q}</span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-amber-600 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100/80 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* STILL HAVE QUESTIONS CARD */}
      <div className="max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2 text-amber-400 font-extrabold text-xs">
            <Sparkles className="w-4 h-4" />
            <span>Dedicated Customer Desk</span>
          </div>
          <h3 className="text-lg font-black text-white">Have a specific question not listed here?</h3>
          <p className="text-xs text-slate-300 max-w-md">
            Our support representatives are ready to assist you with order inquiries, product guidance, and shipping updates.
          </p>
        </div>

        <button
          onClick={() => navigate('/contact')}
          className="px-6 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shrink-0 flex items-center gap-2 cursor-pointer shadow-md"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Contact Customer Support</span>
        </button>
      </div>

    </div>
  );
};
