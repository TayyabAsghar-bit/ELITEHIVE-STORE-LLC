import React, { useState } from 'react';
import { 
  User, 
  PackageCheck, 
  MapPin, 
  Heart, 
  LogOut, 
  Settings, 
  ShieldCheck, 
  Clock, 
  Plus, 
  Trash2, 
  Check, 
  X, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ShoppingBag, 
  ExternalLink, 
  Search, 
  AlertCircle, 
  CheckCircle2, 
  Phone, 
  Mail, 
  Lock, 
  Truck,
  Building,
  KeyRound
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Order } from '../types';
import { ProductImage } from '../components/common/ProductImage';
import { SEOHead } from '../components/common/SEOHead';

export const AccountPage: React.FC = () => {
  const { 
    user, 
    logout, 
    orders, 
    navigate, 
    wishlistIds, 
    products, 
    updateUserAddresses, 
    updateUserProfile,
    addToCart,
    toggleWishlist,
    showToast
  } = useStore();

  // Active Tab: 'profile' | 'orders' | 'addresses' | 'wishlist' | 'settings'
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'addresses' | 'wishlist' | 'settings'>('orders');

  // Selected Order for Details Modal
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Orders Filter & Search
  const [orderSearchQuery, setOrderSearchQuery] = useState('');

  // Address Modal & Form State
  const [isAddAddressOpen, setIsAddAddressOpen] = useState(false);
  const [addrFullName, setAddrFullName] = useState(user?.name || '');
  const [addrLine1, setAddrLine1] = useState('');
  const [addrLine2, setAddrLine2] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrState, setAddrState] = useState('TX');
  const [addrZip, setAddrZip] = useState('');
  const [addrPhone, setAddrPhone] = useState(user?.phone || '+1 (555) 019-2834');
  const [addrIsDefault, setAddrIsDefault] = useState(false);
  const [addrErrors, setAddrErrors] = useState<Record<string, string>>({});

  // Profile Settings Form State
  const [profileName, setProfileName] = useState(user?.name || '');
  const [profileEmail, setProfileEmail] = useState(user?.email || '');
  const [profilePhone, setProfilePhone] = useState(user?.phone || '+1 (555) 019-2834');
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileSuccessMsg, setProfileSuccessMsg] = useState('');
  const [profileErrorMsg, setProfileErrorMsg] = useState('');

  // Password Settings Form State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [isSavingPwd, setIsSavingPwd] = useState(false);
  const [pwdSuccessMsg, setPwdSuccessMsg] = useState('');
  const [pwdErrorMsg, setPwdErrorMsg] = useState('');

  // Filtered Wishlist Products
  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));

  // Filtered Orders
  const filteredOrders = orders.filter((ord) => {
    if (!orderSearchQuery.trim()) return true;
    const query = orderSearchQuery.toLowerCase().trim();
    return (
      ord.id.toLowerCase().includes(query) ||
      ord.status.toLowerCase().includes(query) ||
      ord.items.some((it) => it.productName.toLowerCase().includes(query))
    );
  });

  // Handle Add New Address
  const handleSaveNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const errors: Record<string, string> = {};
    if (!addrFullName.trim()) errors.fullName = 'Full name is required.';
    if (!addrLine1.trim()) errors.line1 = 'Street address is required.';
    if (!addrCity.trim()) errors.city = 'City is required.';
    if (!addrState.trim()) errors.state = 'State is required.';
    if (!addrZip.trim()) errors.zip = 'ZIP code is required.';

    if (Object.keys(errors).length > 0) {
      setAddrErrors(errors);
      return;
    }

    setAddrErrors({});

    const newAddr = {
      id: 'addr-' + Date.now(),
      fullName: addrFullName.trim(),
      addressLine1: addrLine1.trim(),
      addressLine2: addrLine2.trim() || undefined,
      city: addrCity.trim(),
      state: addrState.trim(),
      postalCode: addrZip.trim(),
      country: 'USA',
      phone: addrPhone.trim(),
      isDefault: addrIsDefault || user.addresses.length === 0
    };

    let updatedAddresses = [...user.addresses];
    if (newAddr.isDefault) {
      updatedAddresses = updatedAddresses.map((a) => ({ ...a, isDefault: false }));
    }
    updatedAddresses.push(newAddr);

    updateUserAddresses(updatedAddresses);

    // Reset Form
    setAddrLine1('');
    setAddrLine2('');
    setAddrCity('');
    setAddrZip('');
    setAddrIsDefault(false);
    setIsAddAddressOpen(false);
  };

  // Set Address as Default
  const handleSetDefaultAddress = (addressId: string) => {
    if (!user) return;
    const updated = user.addresses.map((a) => ({
      ...a,
      isDefault: a.id === addressId
    }));
    updateUserAddresses(updated);
  };

  // Delete Address
  const handleDeleteAddress = (addressId: string) => {
    if (!user) return;
    if (user.addresses.length <= 1) {
      showToast('You must keep at least one address on file.', 'error');
      return;
    }
    const updated = user.addresses.filter((a) => a.id !== addressId);
    if (!updated.some((a) => a.isDefault) && updated.length > 0) {
      updated[0].isDefault = true;
    }
    updateUserAddresses(updated);
  };

  // Handle Profile Update
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSuccessMsg('');
    setProfileErrorMsg('');

    if (!profileName.trim()) {
      setProfileErrorMsg('Full name cannot be blank.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!profileEmail.trim() || !emailRegex.test(profileEmail.trim())) {
      setProfileErrorMsg('Please enter a valid email address.');
      return;
    }

    setIsSavingProfile(true);

    setTimeout(() => {
      updateUserProfile({
        name: profileName.trim(),
        email: profileEmail.trim(),
        phone: profilePhone.trim()
      });
      setIsSavingProfile(false);
      setProfileSuccessMsg('Profile details updated successfully!');
    }, 500);
  };

  // Handle Password Update
  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPwdSuccessMsg('');
    setPwdErrorMsg('');

    if (!currentPassword) {
      setPwdErrorMsg('Please enter your current password.');
      return;
    }

    if (!newPassword || newPassword.length < 8) {
      setPwdErrorMsg('New password must be at least 8 characters long.');
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setPwdErrorMsg('New password and confirm password do not match.');
      return;
    }

    setIsSavingPwd(true);

    setTimeout(() => {
      setIsSavingPwd(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
      setPwdSuccessMsg('Your account password has been updated securely.');
      showToast('Password changed successfully!', 'success');
    }, 600);
  };

  // ---------------------------------------------------------
  // GUEST STATE (NOT LOGGED IN)
  // ---------------------------------------------------------
  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <SEOHead
          title="Customer Account Portal — ELITEHIVE STORE"
          description="Manage your orders, profile, saved addresses, and wishlist in your ELITEHIVE account dashboard."
          canonicalPath="/account"
          noIndex={true}
          breadcrumbs={[
            { name: 'Home', path: '/' },
            { name: 'Account', path: '/account' }
          ]}
        />
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden">
          
          {/* Header Hero */}
          <div className="bg-slate-900 text-white p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="relative z-10 max-w-lg mx-auto space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-2xl mx-auto shadow-lg">
                <User className="w-8 h-8" />
              </div>
              <h1 className="text-3xl font-black tracking-tight text-white">ELITEHIVE Customer Portal</h1>
              <p className="text-xs text-slate-300 leading-relaxed">
                Sign in to manage your order tracking, address book, account security, and saved wishlist items.
              </p>
            </div>
          </div>

          {/* Action Grid */}
          <div className="p-8 sm:p-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Sign In Option */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4 hover:border-slate-300 transition-colors">
              <div className="space-y-2">
                <span className="px-3 py-1 bg-slate-900 text-white font-mono font-bold text-[10px] uppercase rounded-full">Existing Customer</span>
                <h2 className="text-lg font-extrabold text-slate-900">Sign In to Your Account</h2>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Access saved addresses, past invoices, real-time tracking, and exclusive discounts.
                </p>
              </div>
              <button
                onClick={() => navigate('/login')}
                className="w-full py-3 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                <span>Sign In Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Create Account Option */}
            <div className="p-6 rounded-2xl bg-amber-500/10 border border-amber-200 flex flex-col justify-between space-y-4 hover:border-amber-300 transition-colors">
              <div className="space-y-2">
                <span className="px-3 py-1 bg-amber-500 text-slate-950 font-mono font-bold text-[10px] uppercase rounded-full">New Member</span>
                <h2 className="text-lg font-extrabold text-slate-900">Create a Free Account</h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Join ELITEHIVE Store to earn member rewards, track shipments, and check out faster.
                </p>
              </div>
              <button
                onClick={() => navigate('/register')}
                className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                <span>Create Free Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Guest Order Lookup Footer */}
          <div className="px-8 pb-8 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <span className="text-slate-500">Need to track a order placed as a guest?</span>
            <button
              onClick={() => navigate('/order-tracking')}
              className="font-bold text-slate-900 hover:text-amber-700 flex items-center gap-1.5 hover:underline"
            >
              <span>Track Guest Order</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>
    );
  }

  // ---------------------------------------------------------
  // LOGGED IN DASHBOARD
  // ---------------------------------------------------------
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <SEOHead
        title="My Account Dashboard — ELITEHIVE STORE"
        description="View your active orders, track packages, update addresses, and manage account preferences."
        canonicalPath="/account"
        noIndex={true}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Account Dashboard', path: '/account' }
        ]}
      />
      
      {/* USER PROFILE HEADER BANNER */}
      <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex items-center gap-5 relative z-10">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-amber-500 text-slate-950 font-black text-2xl sm:text-3xl flex items-center justify-center shadow-lg shrink-0 border-2 border-amber-300">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-black text-white">{user.name}</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider">
                VIP Member
              </span>
            </div>
            <p className="text-xs text-slate-300 flex items-center gap-3 flex-wrap">
              <span>{user.email}</span>
              <span>•</span>
              <span>{user.phone || '+1 (555) 019-2834'}</span>
            </p>
            <p className="text-[11px] text-slate-400">
              Account Member since {new Date(user.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            logout();
            navigate('/login');
          }}
          className="px-5 py-2.5 bg-slate-800/80 hover:bg-rose-900 text-slate-200 hover:text-white rounded-xl text-xs font-extrabold transition-all flex items-center gap-2 border border-slate-700/80 cursor-pointer shrink-0 relative z-10"
        >
          <LogOut className="w-4 h-4 text-rose-400" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* DASHBOARD TAB NAVIGATION BAR */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200 text-xs font-extrabold scrollbar-none">
        
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-4 py-3 rounded-2xl transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'orders'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
          }`}
        >
          <PackageCheck className="w-4 h-4 text-amber-400" />
          <span>My Orders ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`px-4 py-3 rounded-2xl transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'profile'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
          }`}
        >
          <User className="w-4 h-4 text-amber-400" />
          <span>Profile Overview</span>
        </button>

        <button
          onClick={() => setActiveTab('addresses')}
          className={`px-4 py-3 rounded-2xl transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'addresses'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
          }`}
        >
          <MapPin className="w-4 h-4 text-amber-400" />
          <span>Addresses ({user.addresses.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('wishlist')}
          className={`px-4 py-3 rounded-2xl transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'wishlist'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
          }`}
        >
          <Heart className="w-4 h-4 text-amber-400" />
          <span>Wishlist ({wishlistIds.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`px-4 py-3 rounded-2xl transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'settings'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
          }`}
        >
          <Settings className="w-4 h-4 text-amber-400" />
          <span>Account Settings</span>
        </button>

      </div>

      {/* --------------------------------------------------------- */}
      {/* TAB 1: PROFILE OVERVIEW */}
      {/* --------------------------------------------------------- */}
      {activeTab === 'profile' && (
        <div className="space-y-8 animate-in fade-in">
          
          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex justify-between items-center text-slate-500">
                <span className="text-xs font-bold uppercase tracking-wider">Total Orders</span>
                <PackageCheck className="w-5 h-5 text-amber-600" />
              </div>
              <p className="text-3xl font-black text-slate-900">{orders.length}</p>
              <p className="text-[11px] text-slate-500">Lifetime purchases placed</p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex justify-between items-center text-slate-500">
                <span className="text-xs font-bold uppercase tracking-wider">Wishlist Items</span>
                <Heart className="w-5 h-5 text-rose-500" />
              </div>
              <p className="text-3xl font-black text-slate-900">{wishlistIds.length}</p>
              <p className="text-[11px] text-slate-500">Saved products for later</p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex justify-between items-center text-slate-500">
                <span className="text-xs font-bold uppercase tracking-wider">Saved Addresses</span>
                <MapPin className="w-5 h-5 text-emerald-600" />
              </div>
              <p className="text-3xl font-black text-slate-900">{user.addresses.length}</p>
              <p className="text-[11px] text-slate-500">Delivery locations ready</p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex justify-between items-center text-slate-500">
                <span className="text-xs font-bold uppercase tracking-wider">Member Tier</span>
                <ShieldCheck className="w-5 h-5 text-amber-500" />
              </div>
              <p className="text-2xl font-black text-slate-900">VIP Gold</p>
              <p className="text-[11px] text-slate-500">Free Express Shipping active</p>
            </div>

          </div>

          {/* Profile Card & Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <h2 className="font-extrabold text-base text-slate-900">Personal Information</h2>
                <button
                  onClick={() => setActiveTab('settings')}
                  className="text-xs font-bold text-amber-700 hover:underline"
                >
                  Edit Profile →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                <div>
                  <span className="text-slate-400 font-medium block mb-1">Full Name</span>
                  <p className="font-bold text-slate-900 text-sm">{user.name}</p>
                </div>

                <div>
                  <span className="text-slate-400 font-medium block mb-1">Email Address</span>
                  <p className="font-bold text-slate-900 text-sm">{user.email}</p>
                </div>

                <div>
                  <span className="text-slate-400 font-medium block mb-1">Phone Number</span>
                  <p className="font-bold text-slate-900 text-sm">{user.phone || '+1 (555) 019-2834'}</p>
                </div>

                <div>
                  <span className="text-slate-400 font-medium block mb-1">Account Status</span>
                  <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 font-bold text-[11px] rounded-full inline-block">
                    Active & Verified
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <span className="text-slate-400 text-xs font-medium block mb-2">Default Shipping Address</span>
                {user.addresses.find((a) => a.isDefault) ? (
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                    <p className="font-bold text-slate-900">
                      {user.addresses.find((a) => a.isDefault)?.fullName}
                    </p>
                    <p className="text-slate-600">
                      {user.addresses.find((a) => a.isDefault)?.addressLine1}{' '}
                      {user.addresses.find((a) => a.isDefault)?.addressLine2}
                    </p>
                    <p className="text-slate-600">
                      {user.addresses.find((a) => a.isDefault)?.city},{' '}
                      {user.addresses.find((a) => a.isDefault)?.state}{' '}
                      {user.addresses.find((a) => a.isDefault)?.postalCode}
                    </p>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">No default address selected.</p>
                )}
              </div>
            </div>

            {/* Quick Actions Panel */}
            <div className="lg:col-span-5 bg-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-amber-400 font-bold text-xs uppercase tracking-wider">Quick Actions</span>
                <h3 className="text-xl font-black text-white">Need help with an order?</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Track shipment status live, view tax receipts, update delivery addresses, or contact support directly.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-800">
                <button
                  onClick={() => navigate('/order-tracking')}
                  className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <Truck className="w-4 h-4" />
                  <span>Live Package Tracking</span>
                </button>
                <button
                  onClick={() => navigate('/contact')}
                  className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact Customer Support</span>
                </button>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* --------------------------------------------------------- */}
      {/* TAB 2: MY ORDERS */}
      {/* --------------------------------------------------------- */}
      {activeTab === 'orders' && (
        <div className="space-y-6 animate-in fade-in">
          
          {/* Search Header */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200">
            <div className="relative w-full sm:w-80">
              <input
                type="text"
                placeholder="Search by Order # or item name..."
                value={orderSearchQuery}
                onChange={(e) => setOrderSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>

            <div className="text-xs font-semibold text-slate-500">
              Showing <strong>{filteredOrders.length}</strong> of <strong>{orders.length}</strong> orders
            </div>
          </div>

          {/* Orders List */}
          {filteredOrders.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <PackageCheck className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold text-base text-slate-900">No Orders Found</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  {orderSearchQuery
                    ? `No orders match "${orderSearchQuery}". Try adjusting your search query.`
                    : 'You have not placed any orders yet. Explore our store to start shopping!'}
                </p>
              </div>
              <button
                onClick={() => navigate('/shop')}
                className="px-6 py-3 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md inline-flex items-center gap-2"
              >
                <span>Browse Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((ord) => (
                <div 
                  key={ord.id} 
                  className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4 hover:border-slate-300 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-bold text-slate-900 text-sm">Order #{ord.id}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-extrabold ${
                          ord.status === 'Delivered'
                            ? 'bg-emerald-100 text-emerald-800'
                            : ord.status === 'Shipped'
                            ? 'bg-amber-100 text-amber-900'
                            : 'bg-slate-900 text-white'
                        }`}>
                          {ord.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Placed on {new Date(ord.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setSelectedOrder(ord)}
                        className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-colors cursor-pointer"
                      >
                        Order Receipt
                      </button>
                      <button
                        onClick={() => navigate('/order-tracking')}
                        className="px-4 py-2 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-xs rounded-xl transition-all shadow-xs cursor-pointer"
                      >
                        Track Shipment →
                      </button>
                    </div>
                  </div>

                  {/* Order Items Preview */}
                  <div className="space-y-3">
                    {ord.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-slate-50">
                            <ProductImage src={it.productImage} alt={it.productName} aspectRatio="1/1" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-slate-900 truncate">{it.productName}</p>
                            {it.variantName && <p className="text-[11px] text-slate-500">{it.variantName}</p>}
                            <p className="text-[11px] text-slate-400">Qty: {it.quantity}</p>
                          </div>
                        </div>
                        <span className="font-extrabold text-slate-900 shrink-0">
                          ${(it.price * it.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Footer Total */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-900">
                    <span className="text-slate-500">Paid with {ord.paymentMethod}</span>
                    <span className="text-sm font-black text-slate-900">Total: ${ord.total.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      )}

      {/* --------------------------------------------------------- */}
      {/* TAB 3: SAVED ADDRESSES */}
      {/* --------------------------------------------------------- */}
      {activeTab === 'addresses' && (
        <div className="space-y-6 animate-in fade-in">
          
          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-black text-lg text-slate-900">Address Book</h2>
              <p className="text-xs text-slate-500">Manage your shipping and billing delivery addresses</p>
            </div>
            <button
              onClick={() => setIsAddAddressOpen(true)}
              className="px-4 py-2.5 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-xs rounded-xl transition-all shadow-sm flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Address</span>
            </button>
          </div>

          {/* Addresses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {user.addresses.map((addr) => (
              <div 
                key={addr.id} 
                className={`p-6 rounded-3xl bg-white border transition-all space-y-3 text-xs relative ${
                  addr.isDefault ? 'border-slate-900 shadow-md bg-slate-50/50' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-slate-500" />
                    <span className="font-extrabold text-slate-900 text-sm">{addr.fullName}</span>
                  </div>
                  {addr.isDefault ? (
                    <span className="px-2.5 py-0.5 bg-amber-400 text-slate-950 text-[10px] font-extrabold uppercase rounded-full">
                      Default Shipping
                    </span>
                  ) : (
                    <button
                      onClick={() => handleSetDefaultAddress(addr.id)}
                      className="text-[11px] font-bold text-amber-700 hover:underline cursor-pointer"
                    >
                      Set as Default
                    </button>
                  )}
                </div>

                <div className="space-y-1 text-slate-600">
                  <p>{addr.addressLine1}</p>
                  {addr.addressLine2 && <p>{addr.addressLine2}</p>}
                  <p>{addr.city}, {addr.state} {addr.postalCode}, {addr.country}</p>
                  <p className="text-slate-500 font-mono pt-1">Phone: {addr.phone}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex justify-end">
                  <button
                    onClick={() => handleDeleteAddress(addr.id)}
                    className="text-rose-600 hover:text-rose-800 font-bold text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove Address</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* ADD ADDRESS MODAL / DRAWER */}
          {isAddAddressOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
              <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6 relative border border-slate-200">
                
                <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                  <h3 className="font-extrabold text-base text-slate-900">Add New Shipping Address</h3>
                  <button
                    onClick={() => setIsAddAddressOpen(false)}
                    className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSaveNewAddress} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Full Recipient Name *</label>
                    <input
                      type="text"
                      value={addrFullName}
                      onChange={(e) => setAddrFullName(e.target.value)}
                      className={`w-full px-3 py-2 bg-slate-50 border rounded-xl focus:outline-none ${
                        addrErrors.fullName ? 'border-rose-500' : 'border-slate-300'
                      }`}
                      placeholder="John Doe"
                    />
                    {addrErrors.fullName && <p className="text-[11px] text-rose-600 mt-1 font-semibold">{addrErrors.fullName}</p>}
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Street Address *</label>
                    <input
                      type="text"
                      value={addrLine1}
                      onChange={(e) => setAddrLine1(e.target.value)}
                      className={`w-full px-3 py-2 bg-slate-50 border rounded-xl focus:outline-none ${
                        addrErrors.line1 ? 'border-rose-500' : 'border-slate-300'
                      }`}
                      placeholder="123 Main Street"
                    />
                    {addrErrors.line1 && <p className="text-[11px] text-rose-600 mt-1 font-semibold">{addrErrors.line1}</p>}
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Apt, Suite, Unit (Optional)</label>
                    <input
                      type="text"
                      value={addrLine2}
                      onChange={(e) => setAddrLine2(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none"
                      placeholder="Apt 4B"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">City *</label>
                      <input
                        type="text"
                        value={addrCity}
                        onChange={(e) => setAddrCity(e.target.value)}
                        className={`w-full px-3 py-2 bg-slate-50 border rounded-xl focus:outline-none ${
                          addrErrors.city ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">State *</label>
                      <input
                        type="text"
                        value={addrState}
                        onChange={(e) => setAddrState(e.target.value)}
                        className={`w-full px-3 py-2 bg-slate-50 border rounded-xl focus:outline-none ${
                          addrErrors.state ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">ZIP *</label>
                      <input
                        type="text"
                        value={addrZip}
                        onChange={(e) => setAddrZip(e.target.value)}
                        className={`w-full px-3 py-2 bg-slate-50 border rounded-xl focus:outline-none ${
                          addrErrors.zip ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Contact Phone Number</label>
                    <input
                      type="text"
                      value={addrPhone}
                      onChange={(e) => setAddrPhone(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={addrIsDefault}
                        onChange={(e) => setAddrIsDefault(e.target.checked)}
                        className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
                      />
                      <span className="text-slate-700 font-bold text-[11px]">Set as default shipping address</span>
                    </label>
                  </div>

                  <div className="pt-4 flex gap-3">
                    <button
                      type="button"
                      onClick={() => setIsAddAddressOpen(false)}
                      className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold rounded-xl transition-all shadow-md cursor-pointer"
                    >
                      Save Address
                    </button>
                  </div>
                </form>

              </div>
            </div>
          )}

        </div>
      )}

      {/* --------------------------------------------------------- */}
      {/* TAB 4: WISHLIST */}
      {/* --------------------------------------------------------- */}
      {activeTab === 'wishlist' && (
        <div className="space-y-6 animate-in fade-in">
          
          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-black text-lg text-slate-900">Saved Wishlist</h2>
              <p className="text-xs text-slate-500">Products you have bookmarked for future purchases</p>
            </div>
            {wishlistProducts.length > 0 && (
              <span className="text-xs font-bold text-slate-500">{wishlistProducts.length} Saved Items</span>
            )}
          </div>

          {wishlistProducts.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Heart className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold text-base text-slate-900">Your Wishlist is Empty</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Click the heart icon on any product page to save your favorite items here.
                </p>
              </div>
              <button
                onClick={() => navigate('/shop')}
                className="px-6 py-3 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md inline-flex items-center gap-2"
              >
                <span>Browse Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {wishlistProducts.map((p) => (
                <div 
                  key={p.id} 
                  className="p-4 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between space-y-3 hover:border-slate-300 transition-all shadow-xs"
                >
                  <div className="relative rounded-xl overflow-hidden bg-slate-50">
                    <ProductImage src={p.images[0]} alt={p.name} aspectRatio="1/1" />
                    <button
                      onClick={() => toggleWishlist(p.id)}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 text-rose-500 hover:bg-white shadow-xs transition-colors"
                      title="Remove from wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700">{p.category}</p>
                    <h4 className="font-bold text-xs text-slate-900 line-clamp-1 mt-0.5">{p.name}</h4>
                    <p className="font-extrabold text-sm text-slate-900 mt-1">${p.price.toFixed(2)}</p>
                  </div>

                  <div className="space-y-2 pt-1">
                    <button
                      onClick={() => {
                        addToCart(p, 1);
                        showToast(`Added ${p.name} to cart!`, 'success');
                      }}
                      className="w-full py-2 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Cart</span>
                    </button>
                    <button
                      onClick={() => navigate(`/product/${p.slug}`)}
                      className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      )}

      {/* --------------------------------------------------------- */}
      {/* TAB 5: ACCOUNT SETTINGS */}
      {/* --------------------------------------------------------- */}
      {activeTab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in">
          
          {/* Form 1: Profile Information */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-6">
            <div className="pb-4 border-b border-slate-100">
              <h2 className="font-extrabold text-base text-slate-900">Profile Details</h2>
              <p className="text-xs text-slate-500">Update your name, primary email address, and phone number</p>
            </div>

            {profileSuccessMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{profileSuccessMsg}</span>
              </div>
            )}

            {profileErrorMsg && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{profileErrorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Full Name</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Phone Number</label>
                <div className="relative">
                  <input
                    type="text"
                    value={profilePhone}
                    onChange={(e) => setProfilePhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSavingProfile}
                className="w-full py-3 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {isSavingProfile ? 'Saving Details...' : 'Save Profile Changes'}
              </button>
            </form>
          </div>

          {/* Form 2: Password & Security */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-6">
            <div className="pb-4 border-b border-slate-100">
              <h2 className="font-extrabold text-base text-slate-900">Change Password</h2>
              <p className="text-xs text-slate-500">Ensure your account is using a long, secure password</p>
            </div>

            {pwdSuccessMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{pwdSuccessMsg}</span>
              </div>
            )}

            {pwdErrorMsg && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{pwdErrorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSavePassword} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Current Password *</label>
                <div className="relative">
                  <input
                    type={showPwd ? 'text' : 'password'}
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full pl-9 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    placeholder="••••••••"
                  />
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <button
                    type="button"
                    onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                  >
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">New Password * (Min 8 chars)</label>
                <div className="relative">
                  <input
                    type={showPwd ? 'text' : 'password'}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    placeholder="••••••••"
                  />
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Confirm New Password *</label>
                <div className="relative">
                  <input
                    type={showPwd ? 'text' : 'password'}
                    required
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    placeholder="••••••••"
                  />
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSavingPwd}
                className="w-full py-3 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {isSavingPwd ? 'Updating Password...' : 'Update Password'}
              </button>
            </form>
          </div>

        </div>
      )}

      {/* --------------------------------------------------------- */}
      {/* ORDER DETAILS MODAL */}
      {/* --------------------------------------------------------- */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-6 border border-slate-200 relative">
            
            <div className="flex justify-between items-start pb-4 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider">Official Invoice</span>
                <h3 className="font-extrabold text-lg text-slate-900">Order #{selectedOrder.id}</h3>
                <p className="text-xs text-slate-500">
                  Placed on {new Date(selectedOrder.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Status & Carrier Banner */}
            <div className="p-4 rounded-2xl bg-slate-900 text-white text-xs flex justify-between items-center">
              <div>
                <p className="text-slate-400 font-medium text-[11px]">Status & Tracking</p>
                <p className="font-extrabold text-amber-400">{selectedOrder.status}</p>
                {selectedOrder.trackingNumber && (
                  <p className="text-[11px] text-slate-300 font-mono mt-0.5">
                    {selectedOrder.carrier}: {selectedOrder.trackingNumber}
                  </p>
                )}
              </div>
              <button
                onClick={() => {
                  setSelectedOrder(null);
                  navigate('/order-tracking');
                }}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold rounded-lg text-[11px]"
              >
                Track Live
              </button>
            </div>

            {/* Items List */}
            <div className="space-y-3">
              <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider">Purchased Items</h4>
              {selectedOrder.items.map((it, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-50">
                      <ProductImage src={it.productImage} alt={it.productName} aspectRatio="1/1" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900 truncate">{it.productName}</p>
                      {it.variantName && <p className="text-[11px] text-slate-500">{it.variantName}</p>}
                      <p className="text-[11px] text-slate-400">Qty: {it.quantity}</p>
                    </div>
                  </div>
                  <span className="font-bold text-slate-900 shrink-0">${(it.price * it.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Shipping Address */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
              <p className="font-bold text-slate-900 uppercase text-[10px]">Shipping To:</p>
              <p className="font-bold">{selectedOrder.shippingAddress.fullName}</p>
              <p>{selectedOrder.shippingAddress.addressLine1} {selectedOrder.shippingAddress.addressLine2}</p>
              <p>{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.postalCode}, {selectedOrder.shippingAddress.country}</p>
            </div>

            {/* Price breakdown */}
            <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <div className="flex justify-between"><span>Subtotal</span><span>${selectedOrder.subtotal.toFixed(2)}</span></div>
              {selectedOrder.discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Discount</span><span>-${selectedOrder.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between"><span>Shipping</span><span>${selectedOrder.shippingFee.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Estimated Sales Tax</span><span>${selectedOrder.tax.toFixed(2)}</span></div>
              <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
                <span>Total Paid</span>
                <span>${selectedOrder.total.toFixed(2)}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setSelectedOrder(null)}
                className="w-full py-3 bg-slate-900 text-white font-extrabold text-xs rounded-xl"
              >
                Close Receipt
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
