import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  User, 
  Menu, 
  X, 
  ChevronRight, 
  SlidersHorizontal,
  Settings,
  PackageCheck,
  LogOut,
  Sparkles
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { optimizeImageUrl } from './ProductImage';
import { AIAssistantModal } from './AIAssistantModal';

export const Navbar: React.FC = () => {
  const { 
    currentPath, 
    navigate, 
    cartCount, 
    wishlistIds, 
    user, 
    logout, 
    setIsCartDrawerOpen,
    products,
    filters,
    setFilters
  } = useStore();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Filter products for instant auto-complete suggestions with memoization
  const searchSuggestions = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [searchQuery, products]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setFilters((prev) => ({ ...prev, searchQuery: searchQuery.trim() }));
      navigate('/shop');
      setIsSearchOpen(false);
    }
  };

  const navLinks = [
    { label: 'Home', path: '/home' },
    { label: 'Shop', path: '/shop' },
    { label: 'New Arrivals', path: '/shop', params: { filter: 'new' } },
    { label: 'Best Sellers', path: '/shop', params: { filter: 'bestselling' } },
    { label: 'Deals', path: '/shop', params: { filter: 'deals' } },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isMobileMenuOpen) setIsMobileMenuOpen(false);
        if (isSearchOpen) setIsSearchOpen(false);
        if (isUserMenuOpen) setIsUserMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen, isSearchOpen, isUserMenuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            aria-label="Toggle Navigation Menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* BRAND LOGO */}
          <button 
            type="button"
            className="flex items-center gap-2 cursor-pointer select-none shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-xl p-1" 
            onClick={() => navigate('/home')}
            aria-label="ELITEHIVE STORE Home"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-lg sm:text-xl tracking-wider border border-slate-800 shadow-xs shrink-0">
              <span className="text-amber-400">E</span>H
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-extrabold text-sm sm:text-xl tracking-tight text-slate-900 leading-none">
                ELITEHIVE <span className="text-amber-600 font-light text-[10px] sm:text-sm tracking-widest uppercase">STORE</span>
              </span>
              <span className="text-[9px] sm:text-[10px] font-medium text-slate-500 tracking-wider hidden sm:block">
                SMART PRODUCTS. BETTER EVERYDAY.
              </span>
            </div>
          </button>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path && !link.params;
              return (
                <button
                  key={link.label}
                  onClick={() => {
                    if (link.params) {
                      if (link.params.filter === 'new') setFilters((f) => ({ ...f, sortBy: 'newest' }));
                      if (link.params.filter === 'bestselling') setFilters((f) => ({ ...f, sortBy: 'bestselling' }));
                      if (link.params.filter === 'deals') setFilters((f) => ({ ...f, category: 'All' }));
                    }
                    navigate(link.path);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-2 rounded-md text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                    isActive
                      ? 'text-slate-900 bg-slate-100 font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* DESKTOP & MOBILE ACTION ICONS */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            {/* AI Shopping Concierge Trigger */}
            <button
              onClick={() => setIsAIOpen(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-amber-400 border border-slate-700 text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 shadow-xs"
              aria-label="Open AI Shopping Concierge"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>AI Assistant</span>
            </button>

            {/* Search Trigger */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsSearchOpen(!isSearchOpen);
                  setTimeout(() => searchInputRef.current?.focus(), 100);
                }}
                className="p-2 rounded-full text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                aria-label="Search products"
                aria-expanded={isSearchOpen}
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Instant Search Bar Popover */}
              {isSearchOpen && (
                <div className="absolute right-0 sm:right-0 -right-12 top-12 w-[calc(100vw-2rem)] max-w-sm sm:w-96 bg-white rounded-xl shadow-2xl border border-slate-200 p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                    <input
                      ref={searchInputRef}
                      type="text"
                      placeholder="Search products, categories..."
                      aria-label="Search query"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-8 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                    <Search className="w-4 h-4 text-slate-400 absolute left-3" aria-hidden="true" />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search input"
                        className="absolute right-2 text-slate-400 hover:text-slate-600 p-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </form>

                  {/* Suggestions List */}
                  {searchQuery && (
                    <div className="mt-3 pt-2 border-t border-slate-100" role="listbox" aria-label="Search suggestions">
                      {searchSuggestions.length > 0 ? (
                        <div className="space-y-1">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-2 py-1">
                            Matching Products
                          </p>
                          {searchSuggestions.map((item) => (
                            <div
                              key={item.id}
                              role="option"
                              aria-selected="false"
                              tabIndex={0}
                              onClick={() => {
                                navigate(`/product/${item.slug}`);
                                setIsSearchOpen(false);
                                setSearchQuery('');
                              }}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  navigate(`/product/${item.slug}`);
                                  setIsSearchOpen(false);
                                  setSearchQuery('');
                                }
                              }}
                              className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors focus-visible:outline-none focus-visible:bg-amber-50"
                            >
                              <img
                                src={optimizeImageUrl(item.images[0], 100, 75)}
                                alt={item.name}
                                loading="lazy"
                                className="w-10 h-10 object-cover rounded-md border border-slate-200"
                              />
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-semibold text-slate-900 truncate">{item.name}</p>
                                <p className="text-[11px] text-slate-500 font-medium">${item.price.toFixed(2)}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-slate-500 text-center py-3">No products match "{searchQuery}"</p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Wishlist Icon */}
            <button
              onClick={() => navigate('/wishlist')}
              className="p-2 rounded-full text-slate-700 hover:bg-slate-100 transition-colors relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              aria-label={`View Wishlist, ${wishlistIds.length} items`}
            >
              <Heart className="w-5 h-5" />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-amber-500 text-slate-900 font-bold text-[10px] rounded-full flex items-center justify-center" aria-hidden="true">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            {/* Account Icon Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="p-2 rounded-full text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                aria-label="User Account Menu"
                aria-expanded={isUserMenuOpen}
                aria-haspopup="true"
              >
                <User className="w-5 h-5" />
              </button>

              {isUserMenuOpen && (
                <div 
                  className="absolute right-0 top-12 w-56 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in duration-100"
                  onMouseLeave={() => setIsUserMenuOpen(false)}
                >
                  {user ? (
                    <>
                      <div className="px-4 py-2 border-b border-slate-100">
                        <p className="text-xs font-bold text-slate-900 truncate">{user.name}</p>
                        <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                      </div>
                      <button
                        onClick={() => {
                          navigate('/account');
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2 focus-visible:outline-none focus-visible:bg-slate-100"
                      >
                        <PackageCheck className="w-4 h-4 text-slate-500" aria-hidden="true" />
                        <span>My Account & Orders</span>
                      </button>
                      <button
                        onClick={() => {
                          navigate('/admin');
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs font-medium text-amber-700 hover:bg-amber-50 flex items-center gap-2 focus-visible:outline-none focus-visible:bg-amber-100"
                      >
                        <Settings className="w-4 h-4 text-amber-600" aria-hidden="true" />
                        <span>Admin Dashboard</span>
                      </button>
                      <button
                        onClick={() => {
                          logout();
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 flex items-center gap-2 border-t border-slate-100 focus-visible:outline-none focus-visible:bg-rose-100"
                      >
                        <LogOut className="w-4 h-4 text-rose-500" aria-hidden="true" />
                        <span>Sign Out</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          navigate('/login');
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2.5 text-xs font-bold text-slate-900 hover:bg-slate-50 flex items-center gap-2 focus-visible:outline-none focus-visible:bg-slate-100"
                      >
                        <User className="w-4 h-4 text-slate-500" aria-hidden="true" />
                        <span>Sign In</span>
                      </button>
                      <button
                        onClick={() => {
                          navigate('/register');
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs font-bold text-amber-700 hover:bg-amber-50 flex items-center gap-2 focus-visible:outline-none focus-visible:bg-amber-100"
                      >
                        <span>Create Account</span>
                      </button>
                      <button
                        onClick={() => {
                          navigate('/order-tracking');
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 focus-visible:outline-none focus-visible:bg-slate-100"
                      >
                        Track Guest Order
                      </button>
                      <button
                        onClick={() => {
                          navigate('/admin');
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2.5 text-xs font-medium text-slate-500 hover:bg-slate-50 border-t border-slate-100 focus-visible:outline-none focus-visible:bg-slate-100"
                      >
                        Admin Portal
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Cart Icon & Counter */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-all duration-150 shadow-xs active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              aria-label={`Shopping Cart, ${cartCount} items`}
            >
              <ShoppingBag className="w-4 h-4 text-amber-400" aria-hidden="true" />
              <span className="text-xs font-bold">{cartCount}</span>
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU DRAWER */}
      {isMobileMenuOpen && (
        <div 
          id="mobile-navigation" 
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Drawer"
        >
          {/* Overlay */}
          <div
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            aria-hidden="true"
          />

          {/* Drawer Content */}
          <div className="relative bg-white w-4/5 max-w-sm h-full shadow-2xl flex flex-col z-10 p-6 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-base">
                  <span className="text-amber-400">E</span>H
                </div>
                <span className="font-extrabold text-base tracking-tight text-slate-900">
                  ELITEHIVE STORE
                </span>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close mobile navigation"
                className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="py-6 space-y-2 flex-1" aria-label="Mobile Main Navigation">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => {
                    navigate(link.path);
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-3 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </button>
              ))}
            </nav>

            <div className="pt-4 border-t border-slate-200 space-y-3">
              <button
                onClick={() => {
                  navigate('/order-tracking');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <span>Track Order</span>
              </button>
              <div className="text-center text-[11px] text-slate-500">
                Support: masoodulhassan00078@gmail.com
              </div>
            </div>
          </div>
        </div>
      )}
      <AIAssistantModal isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} />
    </header>
  );
};
