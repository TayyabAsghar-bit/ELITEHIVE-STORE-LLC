import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  PlusCircle, 
  Edit, 
  Boxes, 
  ShoppingBag, 
  Users, 
  Layers, 
  Star, 
  Tag, 
  Layout, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  ShieldCheck, 
  Store, 
  Search,
  ChevronRight,
  Bell
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { AdminLoginPage } from './AdminLoginPage';

// Individual Tab Views
import { DashboardOverviewTab } from './tabs/DashboardOverviewTab';
import { ProductsTab } from './tabs/ProductsTab';
import { ProductFormTab } from './tabs/ProductFormTab';
import { InventoryTab } from './tabs/InventoryTab';
import { OrdersTab } from './tabs/OrdersTab';
import { CustomersTab } from './tabs/CustomersTab';
import { CategoriesTab } from './tabs/CategoriesTab';
import { ReviewsTab } from './tabs/ReviewsTab';
import { DiscountsTab } from './tabs/DiscountsTab';
import { HomepageContentTab } from './tabs/HomepageContentTab';
import { SettingsTab } from './tabs/SettingsTab';

export const AdminDashboardPage: React.FC = () => {
  const { isAdminAuthenticated, adminUser, adminLogout, navigate, storeSettings } = useStore();
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [viewingOrderId, setViewingOrderId] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // If unauthenticated, present secure admin authentication screen
  if (!isAdminAuthenticated) {
    return <AdminLoginPage />;
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Products Catalog', icon: Package },
    { id: 'add-product', label: 'Add Product', icon: PlusCircle },
    { id: 'inventory', label: 'Inventory & Stock', icon: Boxes },
    { id: 'orders', label: 'Orders & Fulfillment', icon: ShoppingBag },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'categories', label: 'Categories', icon: Layers },
    { id: 'reviews', label: 'Product Reviews', icon: Star },
    { id: 'discounts', label: 'Discounts & Coupons', icon: Tag },
    { id: 'homepage', label: 'Homepage Content (CMS)', icon: Layout },
    { id: 'settings', label: 'Store Settings', icon: Settings },
  ];

  const handleEditProductClick = (productId: string) => {
    setEditingProductId(productId);
    setActiveTab('edit-product');
  };

  const handleViewOrderClick = (orderId: string) => {
    setViewingOrderId(orderId);
    setActiveTab('orders');
  };

  const renderActiveTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardOverviewTab
            setActiveTab={setActiveTab}
            onEditProduct={handleEditProductClick}
            onViewOrder={handleViewOrderClick}
          />
        );
      case 'products':
        return (
          <ProductsTab
            onAddProduct={() => setActiveTab('add-product')}
            onEditProduct={handleEditProductClick}
          />
        );
      case 'add-product':
        return (
          <ProductFormTab
            productIdToEdit={null}
            onCancel={() => setActiveTab('products')}
            onSaveSuccess={() => setActiveTab('products')}
          />
        );
      case 'edit-product':
        return (
          <ProductFormTab
            productIdToEdit={editingProductId}
            onCancel={() => {
              setEditingProductId(null);
              setActiveTab('products');
            }}
            onSaveSuccess={() => {
              setEditingProductId(null);
              setActiveTab('products');
            }}
          />
        );
      case 'inventory':
        return <InventoryTab />;
      case 'orders':
        return <OrdersTab initialSelectedOrderId={viewingOrderId} />;
      case 'customers':
        return <CustomersTab />;
      case 'categories':
        return <CategoriesTab />;
      case 'reviews':
        return <ReviewsTab />;
      case 'discounts':
        return <DiscountsTab />;
      case 'homepage':
        return <HomepageContentTab />;
      case 'settings':
        return <SettingsTab />;
      default:
        return (
          <DashboardOverviewTab
            setActiveTab={setActiveTab}
            onEditProduct={handleEditProductClick}
            onViewOrder={handleViewOrderClick}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col lg:flex-row font-sans selection:bg-amber-400 selection:text-slate-950">
      
      {/* Sidebar Desktop Navigation */}
      <aside className="hidden lg:flex flex-col w-64 bg-slate-900 border-r border-slate-800 shrink-0 sticky top-0 h-screen z-30">
        
        {/* Brand Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate('/home')}>
            <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 font-extrabold flex items-center justify-center text-sm shadow-md shadow-amber-500/20">
              EH
            </div>
            <div>
              <h1 className="font-black text-sm text-white tracking-tight leading-none">
                {storeSettings.storeName}
              </h1>
              <p className="text-[10px] text-amber-400 font-semibold uppercase tracking-widest mt-0.5">
                Admin Control
              </p>
            </div>
          </div>
        </div>

        {/* Nav Items List */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id || (activeTab === 'edit-product' && item.id === 'products');

            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'products') setEditingProductId(null);
                  setActiveTab(item.id);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/10'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer Admin Session & Return to Store */}
        <div className="p-4 border-t border-slate-800 space-y-3 bg-slate-900/80">
          <button
            onClick={() => navigate('/home')}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors"
          >
            <Store className="w-3.5 h-3.5 text-amber-400" />
            <span>Storefront Preview</span>
          </button>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-400 font-black text-xs flex items-center justify-center shrink-0 border border-amber-500/20">
                A
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">{adminUser?.name || 'Admin User'}</p>
                <p className="text-[10px] text-amber-400 truncate">{adminUser?.role || 'Super Admin'}</p>
              </div>
            </div>

            <button
              onClick={adminLogout}
              className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors"
              title="Logout Admin Session"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

      </aside>

      {/* Mobile Nav Header */}
      <div className="lg:hidden bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 font-black text-xs flex items-center justify-center">
            EH
          </div>
          <span className="font-extrabold text-sm text-white">{storeSettings.storeName} Admin</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 bg-slate-800 text-slate-200 rounded-xl"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-slate-950/90 z-50 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
              <span className="font-extrabold text-white text-base">Admin Dashboard Sections</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-slate-800 text-slate-300 rounded-xl">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (item.id === 'products') setEditingProductId(null);
                      setActiveTab(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold ${
                      activeTab === item.id ? 'bg-amber-500 text-slate-950' : 'text-slate-300 bg-slate-900'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 pt-6 border-t border-slate-800">
            <button
              onClick={() => {
                navigate('/home');
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-3 bg-slate-800 text-white font-bold rounded-xl text-xs"
            >
              Back to Customer Store Website
            </button>
            <button
              onClick={() => {
                adminLogout();
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-3 bg-rose-600/20 text-rose-400 font-bold rounded-xl text-xs border border-rose-800"
            >
              Sign Out Admin
            </button>
          </div>
        </div>
      )}

      {/* Main Admin Content Container */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header Bar */}
        <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex items-center justify-between gap-4 sticky top-0 z-20">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs text-slate-400 font-medium truncate">
            <span className="cursor-pointer hover:text-white" onClick={() => setActiveTab('dashboard')}>
              Admin
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
            <span className="text-amber-400 font-bold capitalize">
              {activeTab === 'edit-product' ? 'Edit Product' : navItems.find((n) => n.id === activeTab)?.label || activeTab}
            </span>
          </div>

          {/* Quick Header Actions */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => navigate('/home')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold border border-slate-700 transition-colors"
            >
              <Store className="w-3.5 h-3.5 text-amber-400" />
              <span>View Storefront</span>
            </button>

            <div className="h-4 w-[1px] bg-slate-800 hidden sm:block" />

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] text-slate-300 font-semibold hidden sm:inline">
                Store System Online
              </span>
            </div>
          </div>

        </header>

        {/* Tab Workspace View */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          {renderActiveTabContent()}
        </main>

      </div>

    </div>
  );
};
