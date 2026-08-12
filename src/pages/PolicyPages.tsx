import React, { useState } from 'react';
import { ShieldCheck, Truck, RotateCcw, FileText, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SEOHead } from '../components/common/SEOHead';

interface PolicyPagesProps {
  pageType: 'privacy' | 'shipping' | 'returns' | 'terms' | 'faq';
}

export const PolicyPages: React.FC<PolicyPagesProps> = ({ pageType }) => {
  const { navigate } = useStore();

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What is the estimated delivery time for my order?',
      a: 'Standard orders dispatched from our Austin, TX warehouse typically arrive within 3 to 5 business days across the contiguous United States. Priority Expedited Shipping options arrive in 1 to 2 business days.'
    },
    {
      q: 'How can I track my shipment?',
      a: 'Once your order is handed over to the courier (FedEx / UPS), you will receive a tracking link via email. You can also visit our "Track Order" page and input your Order ID (e.g. EH-89201) and billing email address.'
    },
    {
      q: 'What is your return & refund policy?',
      a: 'We offer a 30-day satisfaction guarantee on all items. If you are not completely satisfied, contact us at masoodulhassan00078@gmail.com for a prepaid return shipping label.'
    },
    {
      q: 'Is my payment information secure on ELITEHIVE STORE?',
      a: 'Yes. All payments on ELITEHIVE STORE are encrypted using 256-bit SSL protocols. We do not store raw credit card numbers on our servers; payments are securely tokenized.'
    },
    {
      q: 'Do you offer warranty coverage on electronics and accessories?',
      a: 'All hardware and accessories sold through ELITEHIVE STORE come standard with an official 1-year manufacturer defect warranty.'
    }
  ];

  const policyTitleMap = {
    privacy: 'Privacy Policy',
    shipping: 'Shipping & Delivery Policy',
    returns: 'Return & Refund Policy',
    terms: 'Terms of Service',
    faq: 'Frequently Asked Questions'
  };

  const policyPathMap = {
    privacy: '/privacy',
    shipping: '/shipping-policy',
    returns: '/returns',
    terms: '/terms',
    faq: '/faq'
  };

  const title = policyTitleMap[pageType] || 'Policy Document';
  const canonicalPath = policyPathMap[pageType] || '/privacy';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <SEOHead
        title={`${title} — ELITEHIVE STORE`}
        description={`Read the official ${title} for ELITEHIVE STORE. Transparency, customer security, and quality service guarantees.`}
        canonicalPath={canonicalPath}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: title, path: canonicalPath }
        ]}
      />
      
      {/* PAGE HEADER */}
      <div className="border-b border-slate-200 pb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-700">Official Policy Document</span>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight mt-1">
          {pageType === 'privacy' && 'Privacy Policy'}
          {pageType === 'shipping' && 'Shipping & Delivery Policy'}
          {pageType === 'returns' && 'Return & Refund Policy'}
          {pageType === 'terms' && 'Terms of Service'}
          {pageType === 'faq' && 'Frequently Asked Questions (FAQ)'}
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Last Updated: January 2026 • ELITEHIVE STORE Compliance Desk
        </p>
      </div>

      {/* PRIVACY POLICY */}
      {pageType === 'privacy' && (
        <div className="space-y-6 text-xs text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-sm font-bold text-slate-900">1. Information Collection</h2>
            <p>
              ELITEHIVE STORE respects customer data privacy. When you place an order or create an account, we collect necessary transactional information including name, email address, telephone number, shipping address, and payment credentials.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-bold text-slate-900">2. How We Use Your Data</h2>
            <p>
              Your information is exclusively used to fulfill purchases, communicate shipping tracking updates, verify customer service inquiries, and improve our website experience. We do not sell or rent personal information to third-party data brokers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-bold text-slate-900">3. Payment Security & Encryption</h2>
            <p>
              Financial transactions are handled through tokenized PCI-DSS compliant payment gateways using 256-Bit SSL encryption. Credit card numbers are never stored in plain text on our servers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-bold text-slate-900">4. Contact Privacy Officer</h2>
            <p>
              For data access or erasure requests, contact us at <strong>masoodulhassan00078@gmail.com</strong> or write to 5900 BALCONES DR STE 37643, AUSTIN, TX 78731, USA.
            </p>
          </section>
        </div>
      )}

      {/* SHIPPING POLICY */}
      {pageType === 'shipping' && (
        <div className="space-y-6 text-xs text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-sm font-bold text-slate-900">1. Order Processing Time</h2>
            <p>
              All orders are processed within 24 to 48 business hours from our central fulfillment center in Austin, TX. Orders placed on weekends or national holidays will be processed on the next business day.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-bold text-slate-900">2. Shipping Rates & Delivery Timeframes</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Standard Shipping ($5.99 or FREE over $50):</strong> 3 to 5 business days.</li>
              <li><strong>Priority Express Air ($12.00 surcharge):</strong> 1 to 2 business days.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-bold text-slate-900">3. Order Tracking</h2>
            <p>
              You will receive an automated dispatch notification with carrier tracking number (FedEx / UPS) as soon as your package is scanned at the hub.
            </p>
          </section>
        </div>
      )}

      {/* RETURNS POLICY */}
      {pageType === 'returns' && (
        <div className="space-y-6 text-xs text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-sm font-bold text-slate-900">1. 30-Day Money-Back Guarantee</h2>
            <p>
              We want you to be 100% satisfied with your ELITEHIVE STORE purchase. If you are not completely satisfied, you may return any item in original condition within 30 days of delivery for a full refund.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-bold text-slate-900">2. Return Process</h2>
            <p>
              To initiate a return, email <strong>masoodulhassan00078@gmail.com</strong> with your Order ID. We will issue a prepaid shipping label and return instructions.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-bold text-slate-900">3. Refund Timeline</h2>
            <p>
              Once the returned item is inspected at our Austin center, your refund will be processed back to your original payment method within 3-5 business days.
            </p>
          </section>
        </div>
      )}

      {/* TERMS OF SERVICE */}
      {pageType === 'terms' && (
        <div className="space-y-6 text-xs text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-sm font-bold text-slate-900">1. Agreement to Terms</h2>
            <p>
              By accessing and purchasing from ELITEHIVE STORE (https://elitehivestore.com), you agree to be bound by these Terms of Service and all applicable local and federal laws.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-bold text-slate-900">2. Product Availability & Pricing</h2>
            <p>
              All product prices are quoted in USD. ELITEHIVE STORE reserves the right to adjust pricing, promotional offers, or stock quantities without prior notice.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-bold text-slate-900">3. Corporate Entity</h2>
            <p>
              ELITEHIVE STORE operates at 5900 BALCONES DR STE 37643, AUSTIN, TX 78731, USA. Phone: +44 7782 262750.
            </p>
          </section>
        </div>
      )}

      {/* FAQ */}
      {pageType === 'faq' && (
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <button
                onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between text-left font-bold text-xs sm:text-sm text-slate-900"
              >
                <span>{faq.q}</span>
                {openFaqIndex === idx ? <ChevronUp className="w-4 h-4 text-amber-600" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </button>
              {openFaqIndex === idx && (
                <p className="text-xs text-slate-600 mt-3 pt-3 border-t border-slate-100 leading-relaxed">
                  {faq.a}
                </p>
              )}
            </div>
          ))}

          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 text-center space-y-3 pt-6">
            <HelpCircle className="w-8 h-8 text-slate-400 mx-auto" />
            <h3 className="font-bold text-slate-900 text-sm">Still have questions?</h3>
            <p className="text-xs text-slate-500">Contact our 24/7 support team at masoodulhassan00078@gmail.com</p>
            <button
              onClick={() => navigate('/contact')}
              className="px-6 py-2.5 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-slate-800"
            >
              Contact Support
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
