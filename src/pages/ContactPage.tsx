import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, RefreshCw, Clock, Building } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SEOHead } from '../components/common/SEOHead';

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  general?: string;
}

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();

  // Form Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  // Form States: idle, loading, success, error
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Name Validation
    if (!name.trim()) {
      newErrors.name = 'Full name is required.';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters long.';
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address (e.g. name@example.com).';
    }

    // Subject Validation
    if (!subject.trim()) {
      newErrors.subject = 'Subject is required.';
    }

    // Message Validation
    if (!message.trim()) {
      newErrors.message = 'Message content is required.';
    } else if (message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Clear previous errors
    setErrors({});

    // Perform validation
    if (!validateForm()) {
      return;
    }

    // Loading state start
    setIsLoading(true);

    // Simulated asynchronous server contact desk submission
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      showToast('Your message has been sent successfully!', 'success');
    }, 1200);
  };

  const handleResetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
    setErrors({});
    setIsSuccess(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <SEOHead
        title="Contact Us — Customer Support — ELITEHIVE STORE"
        description="Get in touch with ELITEHIVE STORE support. Send us a message, email support@elitehivestore.com, or reach our concierge service."
        canonicalPath="/contact"
        keywords="Contact ELITEHIVE, ELITEHIVE customer service, support email, contact form"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' }
        ]}
      />
      
      {/* PAGE HEADER */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="px-3 py-1 rounded-full bg-slate-900 text-amber-400 font-mono text-[10px] uppercase font-bold tracking-widest inline-block">
          CUSTOMER SUPPORT DESK
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Contact ELITEHIVE STORE
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-lg mx-auto">
          Have a question about a product, shipping update, or need assistance? Reach out to our customer support team directly using the form or contact info below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* CONTACT FORM (7 COLS) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-md space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="font-black text-base text-slate-900 flex items-center gap-2">
              <Mail className="w-5 h-5 text-amber-500" />
              <span>Send Us A Message</span>
            </h2>
            <span className="text-[11px] text-slate-400 font-medium">* Required fields</span>
          </div>

          {/* SUCCESS STATE */}
          {isSuccess ? (
            <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4 animate-in fade-in duration-300">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-300">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold text-slate-900 text-lg">Inquiry Sent Successfully!</h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out, <strong>{name}</strong>. Our customer support team has received your message regarding "<em>{subject}</em>" and will reply to <strong>{email}</strong> promptly.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetForm}
                className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl transition-all cursor-pointer shadow-xs"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            
            /* FORM & LOADING / ERROR STATES */
            <form onSubmit={handleSubmit} className="space-y-4 text-xs" noValidate>
              
              {/* General Error Banner */}
              {errors.general && (
                <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs flex items-center gap-2.5 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span className="font-medium">{errors.general}</span>
                </div>
              )}

              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Name Field */}
                <div>
                  <label className="block font-bold text-slate-800 mb-1.5">
                    Name *
                  </label>
                  <input
                    type="text"
                    disabled={isLoading}
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors(prev => ({ ...prev, name: undefined }));
                    }}
                    className={`w-full px-3.5 py-3 bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 text-xs transition-colors ${
                      errors.name 
                        ? 'border-rose-400 bg-rose-50/50 focus:ring-rose-500' 
                        : 'border-slate-300 focus:ring-slate-900'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-[11px] text-rose-600 font-semibold mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label className="block font-bold text-slate-800 mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    disabled={isLoading}
                    placeholder="masoodulhassan00078@gmail.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors(prev => ({ ...prev, email: undefined }));
                    }}
                    className={`w-full px-3.5 py-3 bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 text-xs transition-colors ${
                      errors.email 
                        ? 'border-rose-400 bg-rose-50/50 focus:ring-rose-500' 
                        : 'border-slate-300 focus:ring-slate-900'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[11px] text-rose-600 font-semibold mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

              </div>

              {/* Phone & Subject Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Phone Field */}
                <div>
                  <label className="block font-bold text-slate-800 mb-1.5">
                    Phone <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="tel"
                    disabled={isLoading}
                    placeholder="+44 7782 262750"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors(prev => ({ ...prev, phone: undefined }));
                    }}
                    className="w-full px-3.5 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900 text-xs"
                  />
                  {errors.phone && (
                    <p className="text-[11px] text-rose-600 font-semibold mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                {/* Subject Field */}
                <div>
                  <label className="block font-bold text-slate-800 mb-1.5">
                    Subject *
                  </label>
                  <input
                    type="text"
                    disabled={isLoading}
                    placeholder="e.g. Order inquiry, Product question"
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (errors.subject) setErrors(prev => ({ ...prev, subject: undefined }));
                    }}
                    className={`w-full px-3.5 py-3 bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 text-xs transition-colors ${
                      errors.subject 
                        ? 'border-rose-400 bg-rose-50/50 focus:ring-rose-500' 
                        : 'border-slate-300 focus:ring-slate-900'
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-[11px] text-rose-600 font-semibold mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

              </div>

              {/* Message Field */}
              <div>
                <label className="block font-bold text-slate-800 mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={5}
                  disabled={isLoading}
                  placeholder="How can we assist you today? Please provide as much detail as possible..."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors(prev => ({ ...prev, message: undefined }));
                  }}
                  className={`w-full px-3.5 py-3 bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 text-xs transition-colors ${
                    errors.message 
                      ? 'border-rose-400 bg-rose-50/50 focus:ring-rose-500' 
                      : 'border-slate-300 focus:ring-slate-900'
                  }`}
                />
                {errors.message && (
                  <p className="text-[11px] text-rose-600 font-semibold mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Submit Button with Loading State */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Transmitting Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

            </form>
          )}
        </div>

        {/* BUSINESS DETAILS DISPLAY (5 COLS) - STRICT MATCHING REQUEST */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="p-8 rounded-3xl bg-slate-900 text-white space-y-6 shadow-xl border border-slate-800">
            <div>
              <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 text-amber-400 font-mono text-[10px] uppercase font-bold tracking-widest inline-block mb-2">
                OFFICIAL BUSINESS CONTACT
              </span>
              <h2 className="text-2xl font-black text-white tracking-tight">ELITEHIVE STORE</h2>
            </div>

            <div className="space-y-5 text-xs text-slate-300">
              
              {/* ADDRESS DISPLAY */}
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-amber-400" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Address</span>
                  <p className="font-bold text-white leading-relaxed">
                    5900 BALCONES DR STE 37643<br />
                    AUSTIN, TX 78731<br />
                    USA
                  </p>
                </div>
              </div>

              {/* PHONE DISPLAY */}
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4 text-amber-400" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Phone</span>
                  <p className="font-mono font-bold text-white text-sm">
                    +44 7782 262750
                  </p>
                </div>
              </div>

              {/* EMAIL DISPLAY */}
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-4 h-4 text-amber-400" />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Email</span>
                  <p className="font-mono font-bold text-amber-400 text-xs break-all">
                    masoodulhassan00078@gmail.com
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* RESPONSE TIME CARD */}
          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 text-xs space-y-2">
            <div className="flex items-center gap-2 font-extrabold text-slate-900">
              <Clock className="w-4 h-4 text-amber-600" />
              <span>Customer Desk Support Hours</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Inquiries submitted via our contact form are reviewed continuously. You will receive an email response directly from our support team.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
