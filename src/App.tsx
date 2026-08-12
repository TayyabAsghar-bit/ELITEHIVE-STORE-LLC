import React, { Suspense, lazy } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { TopBar } from './components/common/TopBar';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { CartDrawer } from './components/common/CartDrawer';
import { ProductQuickViewModal } from './components/common/ProductQuickViewModal';
import { ToastContainer } from './components/common/ToastContainer';

// Lazy loaded pages for code splitting & fast initial bundle size
const HomePage = lazy(() => import('./pages/HomePage').then(m => ({ default: m.HomePage })));
const ShopPage = lazy(() => import('./pages/ShopPage').then(m => ({ default: m.ShopPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then(m => ({ default: m.ProductDetailPage })));
const CartPage = lazy(() => import('./pages/CartPage').then(m => ({ default: m.CartPage })));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage').then(m => ({ default: m.CheckoutPage })));
const OrderTrackingPage = lazy(() => import('./pages/OrderTrackingPage').then(m => ({ default: m.OrderTrackingPage })));
const AccountPage = lazy(() => import('./pages/AccountPage').then(m => ({ default: m.AccountPage })));
const LoginPage = lazy(() => import('./pages/LoginPage').then(m => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('./pages/RegisterPage').then(m => ({ default: m.RegisterPage })));
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage').then(m => ({ default: m.ForgotPasswordPage })));
const WishlistPage = lazy(() => import('./pages/WishlistPage').then(m => ({ default: m.WishlistPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const FaqPage = lazy(() => import('./pages/FaqPage').then(m => ({ default: m.FaqPage })));
const PolicyPages = lazy(() => import('./pages/PolicyPages').then(m => ({ default: m.PolicyPages })));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage').then(m => ({ default: m.AdminDashboardPage })));

const PageSkeleton: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-pulse space-y-8">
    <div className="h-10 bg-slate-200 rounded-xl w-1/3"></div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
        <div key={i} className="bg-slate-100 rounded-2xl h-80"></div>
      ))}
    </div>
  </div>
);

const MainContent: React.FC = () => {
  const { currentPath } = useStore();

  // Admin Dashboard layout without customer header/footer
  if (currentPath.startsWith('/admin')) {
    return (
      <Suspense fallback={<PageSkeleton />}>
        <AdminDashboardPage />
        <ToastContainer />
      </Suspense>
    );
  }

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '/home') {
      return <HomePage />;
    }

    if (currentPath === '/shop' || currentPath.startsWith('/category')) {
      return <ShopPage />;
    }
    if (currentPath.startsWith('/product')) {
      return <ProductDetailPage />;
    }
    if (currentPath === '/cart') {
      return <CartPage />;
    }
    if (currentPath === '/checkout') {
      return <CheckoutPage />;
    }
    if (currentPath === '/order-tracking' || currentPath === '/track-order') {
      return <OrderTrackingPage />;
    }
    if (currentPath === '/login') {
      return <LoginPage />;
    }
    if (currentPath === '/register') {
      return <RegisterPage />;
    }
    if (currentPath === '/forgot-password') {
      return <ForgotPasswordPage />;
    }
    if (currentPath === '/account') {
      return <AccountPage />;
    }
    if (currentPath === '/wishlist') {
      return <WishlistPage />;
    }
    if (currentPath === '/about') {
      return <AboutPage />;
    }
    if (currentPath === '/contact') {
      return <ContactPage />;
    }
    if (currentPath === '/privacy' || currentPath === '/policy/privacy') {
      return <PolicyPages pageType="privacy" />;
    }
    if (currentPath === '/shipping-policy' || currentPath === '/policy/shipping') {
      return <PolicyPages pageType="shipping" />;
    }
    if (currentPath === '/returns' || currentPath === '/policy/returns') {
      return <PolicyPages pageType="returns" />;
    }
    if (currentPath === '/terms' || currentPath === '/policy/terms') {
      return <PolicyPages pageType="terms" />;
    }
    if (currentPath === '/faq') {
      return <FaqPage />;
    }

    // Default fallback to Shop
    return <ShopPage />;
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans flex flex-col selection:bg-amber-400 selection:text-slate-950">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header role="banner">
        <TopBar />
        <Navbar />
      </header>
      
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Suspense fallback={<PageSkeleton />}>
          {renderPage()}
        </Suspense>
      </main>

      <Footer />
      
      <CartDrawer />
      <ProductQuickViewModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainContent />
    </StoreProvider>
  );
}
