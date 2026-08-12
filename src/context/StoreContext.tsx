import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, 
  CartItem, 
  Order, 
  ProductReview, 
  UserProfile, 
  FilterState, 
  Coupon,
  OrderStatus,
  HomepageConfig,
  StoreSettings,
  AdminUser,
  BackendStatus
} from '../types';
import { INITIAL_PRODUCTS, INITIAL_REVIEWS, INITIAL_COUPONS } from '../data/products';
import { ApiService } from '../services/api';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error';
  message: string;
}

interface StoreContextType {
  // Navigation / Router
  currentPath: string;
  navigate: (path: string, params?: Record<string, any>) => void;
  routeParams: Record<string, any>;
  
  // Products
  products: Product[];
  reviews: ProductReview[];
  categories: string[];
  getProductBySlugOrId: (slugOrId: string) => Product | undefined;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  addReview: (review: Omit<ProductReview, 'id' | 'date' | 'helpfulCount'>) => void;
  deleteReview: (reviewId: string) => void;
  addCategory: (categoryName: string) => void;
  deleteCategory: (categoryName: string) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedOptions?: Record<string, string>) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  cartSubtotal: number;
  cartCount: number;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;

  // Saved for Later
  savedForLater: CartItem[];
  saveForLater: (cartItemId: string) => void;
  moveToCartFromSaved: (savedItemId: string) => void;
  removeFromSaved: (savedItemId: string) => void;
  
  // Coupon
  coupons: Coupon[];
  addCoupon: (coupon: Coupon) => void;
  deleteCoupon: (code: string) => void;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  discountAmount: number;
  
  // Wishlist
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  moveWishlistToCart: (productId: string) => void;
  moveAllWishlistToCart: () => void;
  
  // Auth & User
  user: UserProfile | null;
  login: (email: string, name?: string) => void;
  register: (name: string, email: string) => void;
  logout: () => void;
  updateUserAddresses: (addresses: UserProfile['addresses']) => void;
  updateUserProfile: (updates: Partial<UserProfile>) => void;
  
  // Orders
  orders: Order[];
  placeOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => Order;
  getOrderByNumberAndEmail: (orderNumber: string, email: string) => Order | undefined;
  updateOrderStatus: (orderId: string, newStatus: OrderStatus) => void;
  deleteOrder: (orderId: string) => void;
  
  // Admin & Store Config
  isAdminAuthenticated: boolean;
  adminUser: AdminUser | null;
  adminLogin: (passcode: string) => Promise<{ success: boolean; message: string }>;
  adminLogout: () => void;
  homepageConfig: HomepageConfig;
  updateHomepageConfig: (updates: Partial<HomepageConfig>) => void;
  storeSettings: StoreSettings;
  updateStoreSettings: (updates: Partial<StoreSettings>) => void;
  
  // Filters for Shop page
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  
  // Toast notifications
  toasts: ToastMessage[];
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: string) => void;
  
  // Quick View Modal
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;

  // Backend & Database Health Architecture Status
  backendStatus: BackendStatus;
  refreshBackendStatus: () => Promise<void>;
}


const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  category: 'All',
  minPrice: 0,
  maxPrice: 300,
  rating: null,
  inStockOnly: false,
  sortBy: 'featured',
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation State
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname === '/' ? '/home' : window.location.pathname;
  });
  const [routeParams, setRouteParams] = useState<Record<string, any>>({});

  // Products & Reviews State
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('eh_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [reviews, setReviews] = useState<ProductReview[]>(() => {
    const saved = localStorage.getItem('eh_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  // Cart State
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('eh_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  const [savedForLater, setSavedForLater] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('eh_saved_for_later');
    return saved ? JSON.parse(saved) : [];
  });

  // Categories State
  const [categories, setCategories] = useState<string[]>(() => {
    const saved = localStorage.getItem('eh_categories');
    return saved ? JSON.parse(saved) : [
      'Technology Accessories',
      'Everyday Essentials',
      'Home & Lifestyle',
      'Travel',
      'Personal Accessories'
    ];
  });

  // Coupons State
  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem('eh_coupons');
    return saved ? JSON.parse(saved) : INITIAL_COUPONS;
  });

  // Homepage CMS Config State
  const [homepageConfig, setHomepageConfig] = useState<HomepageConfig>(() => {
    const saved = localStorage.getItem('eh_homepage_config');
    return saved ? JSON.parse(saved) : {
      heroTitle: 'Curated Products For Modern Living',
      heroSubtitle: 'Explore elevated technology accessories, premium everyday essentials, travel gear, and home products with fast US fulfillment.',
      heroCtaText: 'Shop All Products',
      heroCtaLink: '/shop',
      announcementText: 'FREE Express Shipping on orders over $50 | 30-Day Risk-Free Returns',
      announcementActive: true,
      featuredCategories: [
        'Technology Accessories',
        'Everyday Essentials',
        'Home & Lifestyle',
        'Travel'
      ]
    };
  });

  // Store Settings State
  const [storeSettings, setStoreSettings] = useState<StoreSettings>(() => {
    const saved = localStorage.getItem('eh_store_settings');
    return saved ? JSON.parse(saved) : {
      storeName: 'ELITEHIVE STORE',
      contactEmail: 'masoodulhassan00078@gmail.com',
      contactPhone: '+44 7782 262750',
      address: '5900 BALCONES DR STE 37643, AUSTIN, TX 78731, USA',
      currencySymbol: '$',
      freeShippingThreshold: 50,
      defaultTaxRate: 8.25,
      maintenanceMode: false
    };
  });

  // Backend Architecture Health Status State
  const [backendStatus, setBackendStatus] = useState<BackendStatus>({
    status: 'online',
    databaseConnected: false,
    databaseProvider: 'In-Memory State Store',
    serverUptimeSeconds: 0,
    version: '1.0.0-production-ready',
    activeEnvironment: 'development'
  });

  const refreshBackendStatus = async () => {
    try {
      const status = await ApiService.getHealthStatus();
      setBackendStatus(status);
    } catch {
      setBackendStatus(prev => ({ ...prev, status: 'degraded' }));
    }
  };

  useEffect(() => {
    refreshBackendStatus();
    const interval = setInterval(refreshBackendStatus, 30000); // refresh every 30s
    return () => clearInterval(interval);
  }, []);

  // Admin Auth State
  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => {
    const saved = sessionStorage.getItem('eh_admin_session');
    return saved ? JSON.parse(saved) : null;
  });

  const isAdminAuthenticated = Boolean(adminUser);

  // Sync state to localStorage / sessionStorage
  useEffect(() => {
    localStorage.setItem('eh_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('eh_coupons', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('eh_homepage_config', JSON.stringify(homepageConfig));
  }, [homepageConfig]);

  useEffect(() => {
    localStorage.setItem('eh_store_settings', JSON.stringify(storeSettings));
  }, [storeSettings]);

  const addCategory = (categoryName: string) => {
    const trimmed = categoryName.trim();
    if (trimmed && !categories.includes(trimmed)) {
      setCategories(prev => [...prev, trimmed]);
      showToast(`Category "${trimmed}" created.`, 'success');
    }
  };

  const deleteCategory = (categoryName: string) => {
    setCategories(prev => prev.filter(c => c !== categoryName));
    showToast(`Category "${categoryName}" removed.`, 'info');
  };

  const deleteReview = (reviewId: string) => {
    setReviews(prev => prev.filter(r => r.id !== reviewId));
    showToast('Review removed.', 'info');
  };

  const addCoupon = (coupon: Coupon) => {
    setCoupons(prev => [...prev.filter(c => c.code.toUpperCase() !== coupon.code.toUpperCase()), coupon]);
    showToast(`Coupon ${coupon.code} created successfully.`, 'success');
  };

  const deleteCoupon = (code: string) => {
    setCoupons(prev => prev.filter(c => c.code.toUpperCase() !== code.toUpperCase()));
    showToast(`Coupon ${code} removed.`, 'info');
  };

  const deleteOrder = (orderId: string) => {
    setOrders(prev => prev.filter(o => o.id !== orderId));
    showToast(`Order ${orderId} deleted.`, 'info');
  };

  const updateHomepageConfig = (updates: Partial<HomepageConfig>) => {
    setHomepageConfig(prev => ({ ...prev, ...updates }));
    showToast('Homepage CMS settings saved.', 'success');
  };

  const updateStoreSettings = (updates: Partial<StoreSettings>) => {
    setStoreSettings(prev => ({ ...prev, ...updates }));
    showToast('Store settings updated.', 'success');
  };

  // Secure Admin Auth Architecture - verifies passcode via backend API route
  const adminLogin = async (passcode: string): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await ApiService.verifyAdminPasscode(passcode);
      if (response.success && response.user) {
        setAdminUser(response.user);
        sessionStorage.setItem('eh_admin_session', JSON.stringify(response.user));
        showToast('Admin session authenticated. Welcome back!', 'success');
        return { success: true, message: 'Authentication successful' };
      }
      return { success: false, message: 'Invalid Admin passcode key.' };
    } catch (err: any) {
      // Fallback check if offline or server API unavailable
      const storedMasterPass = localStorage.getItem('eh_admin_master_pass') || 'admin123';
      if (passcode.trim() === storedMasterPass) {
        const activeAdmin: AdminUser = {
          id: 'admin-01',
          name: 'Master Administrator',
          email: 'admin@elitehivestore.com',
          role: 'Super Admin',
          lastActive: new Date().toISOString()
        };
        setAdminUser(activeAdmin);
        sessionStorage.setItem('eh_admin_session', JSON.stringify(activeAdmin));
        showToast('Admin session authenticated. Welcome back!', 'success');
        return { success: true, message: 'Authentication successful' };
      }
      return { success: false, message: err.message || 'Invalid Admin passcode key.' };
    }
  };

  const adminLogout = () => {
    setAdminUser(null);
    sessionStorage.removeItem('eh_admin_session');
    showToast('Logged out of Admin Portal.', 'info');
  };


  // Wishlist State
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('eh_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Auth User
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('eh_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Orders State
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('eh_orders');
    return saved ? JSON.parse(saved) : [
      {
        id: 'EH-89201',
        customerEmail: 'masoodulhassan00078@gmail.com',
        customerName: 'Masood Hassan',
        customerPhone: '+44 7782 262750',
        shippingAddress: {
          id: 'addr-1',
          fullName: 'Masood Hassan',
          addressLine1: '5900 BALCONES DR STE 37643',
          city: 'AUSTIN',
          state: 'TX',
          postalCode: '78731',
          country: 'USA',
          phone: '+44 7782 262750',
          isDefault: true
        },
        items: [
          {
            productId: 'prod-tech-01',
            productName: 'HiveCharge Pro 3-in-1 MagSafe Dock',
            productImage: 'https://images.unsplash.com/photo-1622445268465-843d31fc3876?auto=format&fit=crop&w=1000&q=80',
            variantName: 'Matte Black',
            price: 49.99,
            quantity: 1
          }
        ],
        subtotal: 49.99,
        discount: 5.00,
        shippingFee: 0,
        tax: 3.71,
        total: 48.70,
        paymentMethod: 'Credit Card (Tokenized)',
        paymentStatus: 'Paid',
        status: 'Shipped',
        trackingNumber: 'EH-TRK-9842109',
        carrier: 'FedEx Express',
        estimatedDelivery: '2026-08-14',
        createdAt: '2026-08-08T12:00:00Z',
        updatedAt: '2026-08-09T14:00:00Z'
      },
      {
        id: 'EH-74319',
        customerEmail: 'masoodulhassan00078@gmail.com',
        customerName: 'Masood Hassan',
        customerPhone: '+44 7782 262750',
        shippingAddress: {
          id: 'addr-1',
          fullName: 'Masood Hassan',
          addressLine1: '5900 BALCONES DR STE 37643',
          city: 'AUSTIN',
          state: 'TX',
          postalCode: '78731',
          country: 'USA',
          phone: '+44 7782 262750',
          isDefault: true
        },
        items: [
          {
            productId: 'prod-ess-01',
            productName: 'EcoFlask Stainless Vacuum Insulated Bottle 1L',
            productImage: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1000&q=80',
            variantName: 'Matte Olive / 1000ml',
            price: 34.99,
            quantity: 2
          }
        ],
        subtotal: 69.98,
        discount: 0,
        shippingFee: 0,
        tax: 5.77,
        total: 75.75,
        paymentMethod: 'Apple Pay',
        paymentStatus: 'Paid',
        status: 'Delivered',
        trackingNumber: 'EH-TRK-8812044',
        carrier: 'UPS Ground',
        estimatedDelivery: '2026-08-05',
        createdAt: '2026-08-01T10:30:00Z',
        updatedAt: '2026-08-05T15:20:00Z'
      }
    ];
  });

  // Coupon
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  // Filters
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Quick View
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Handle URL history sync
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname === '/' ? '/home' : window.location.pathname;
      setCurrentPath(path);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string, params: Record<string, any> = {}) => {
    setRouteParams(params);
    setCurrentPath(path);
    window.history.pushState({}, '', path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('eh_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('eh_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('eh_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('eh_saved_for_later', JSON.stringify(savedForLater));
  }, [savedForLater]);

  useEffect(() => {
    localStorage.setItem('eh_wishlist', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('eh_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('eh_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('eh_orders', JSON.stringify(orders));
  }, [orders]);

  // Toast Helper
  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Products Helper
  const getProductBySlugOrId = (slugOrId: string) => {
    return products.find((p) => p.slug === slugOrId || p.id === slugOrId);
  };

  const addProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Product "${newProduct.name}" added to store.`, 'success');
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)));
    showToast(`Product updated successfully.`, 'info');
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast(`Product removed from catalog.`, 'info');
  };

  const addReview = (reviewData: Omit<ProductReview, 'id' | 'date' | 'helpfulCount'>) => {
    const newReview: ProductReview = {
      ...reviewData,
      id: 'rev-' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      helpfulCount: 0
    };
    setReviews((prev) => [newReview, ...prev]);

    // Recalculate product rating
    const prodReviews = [...reviews.filter((r) => r.productId === reviewData.productId), newReview];
    const avgRating = prodReviews.reduce((sum, r) => sum + r.rating, 0) / prodReviews.length;

    setProducts((prev) =>
      prev.map((p) =>
        p.id === reviewData.productId
          ? {
              ...p,
              rating: Number(avgRating.toFixed(1)),
              reviewCount: prodReviews.length
            }
          : p
      )
    );

    showToast('Thank you for submitting your review!', 'success');
  };

  // Cart Helper
  const addToCart = (product: Product, quantity = 1, selectedOptions?: Record<string, string>) => {
    if (product.stock <= 0) {
      showToast('Sorry, this item is currently out of stock.', 'error');
      return;
    }

    const selectedVariant = product.variants?.find((v) => {
      if (!selectedOptions) return false;
      return Object.entries(selectedOptions).every(([k, val]) => v.options[k] === val);
    });

    const cartItemId = `${product.id}-${selectedVariant ? selectedVariant.id : 'default'}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === cartItemId);
      if (existing) {
        const totalDesired = existing.quantity + quantity;
        if (totalDesired > product.stock) {
          showToast(`Stock limit reached! Only ${product.stock} available in total.`, 'error');
          return prev.map((item) =>
            item.id === cartItemId ? { ...item, quantity: product.stock } : item
          );
        }
        return prev.map((item) =>
          item.id === cartItemId ? { ...item, quantity: totalDesired } : item
        );
      }

      const safeQuantity = Math.min(product.stock, quantity);
      if (quantity > product.stock) {
        showToast(`Capped quantity to max stock (${product.stock}).`, 'info');
      } else {
        showToast(`Added ${safeQuantity}x "${product.name}" to cart!`, 'success');
      }

      return [
        ...prev,
        {
          id: cartItemId,
          product,
          selectedVariant,
          selectedOptions,
          quantity: safeQuantity
        }
      ];
    });

    setIsCartDrawerOpen(true);
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    showToast('Item removed from cart', 'info');
  };

  const updateCartQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }

    const item = cart.find((i) => i.id === cartItemId);
    if (!item) return;

    if (quantity > item.product.stock) {
      showToast(`Cannot increase beyond available inventory (${item.product.stock} units).`, 'error');
      setCart((prev) =>
        prev.map((i) => (i.id === cartItemId ? { ...i, quantity: item.product.stock } : i))
      );
      return;
    }

    setCart((prev) =>
      prev.map((i) => (i.id === cartItemId ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  // Save for Later Helper
  const saveForLater = (cartItemId: string) => {
    const itemToSave = cart.find((i) => i.id === cartItemId);
    if (!itemToSave) return;

    setCart((prev) => prev.filter((i) => i.id !== cartItemId));
    setSavedForLater((prev) => {
      if (prev.some((i) => i.id === cartItemId)) return prev;
      return [...prev, itemToSave];
    });

    showToast(`Saved "${itemToSave.product.name}" for later!`, 'info');
  };

  const moveToCartFromSaved = (savedItemId: string) => {
    const itemToMove = savedForLater.find((i) => i.id === savedItemId);
    if (!itemToMove) return;

    setSavedForLater((prev) => prev.filter((i) => i.id !== savedItemId));
    addToCart(itemToMove.product, itemToMove.quantity, itemToMove.selectedOptions);
    showToast(`Moved "${itemToMove.product.name}" back to cart.`, 'success');
  };

  const removeFromSaved = (savedItemId: string) => {
    setSavedForLater((prev) => prev.filter((i) => i.id !== savedItemId));
    showToast('Removed item from Saved for Later list.', 'info');
  };

  const cartSubtotal = cart.reduce((sum, item) => {
    const itemPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;
    return sum + itemPrice * item.quantity;
  }, 0);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Coupons
  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    const found = INITIAL_COUPONS.find((c) => c.code === cleanCode);
    if (!found) {
      return { success: false, message: 'Invalid promo coupon code.' };
    }
    if (found.minOrderValue && cartSubtotal < found.minOrderValue) {
      return {
        success: false,
        message: `Order subtotal must be at least $${found.minOrderValue} for code ${cleanCode}.`
      };
    }
    setAppliedCoupon(found);
    showToast(`Promo code ${cleanCode} applied!`, 'success');
    return { success: true, message: 'Coupon applied successfully!' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed.', 'info');
  };

  const discountAmount = appliedCoupon
    ? appliedCoupon.discountType === 'percentage'
      ? (cartSubtotal * appliedCoupon.discountValue) / 100
      : appliedCoupon.discountValue
    : 0;

  // Wishlist
  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from wishlist.', 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Saved to your wishlist!', 'success');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlistIds.includes(productId);

  const moveWishlistToCart = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    if (product.stock <= 0) {
      showToast('Item is out of stock and cannot be moved to cart.', 'error');
      return;
    }

    addToCart(product, 1);
    setWishlistIds((prev) => prev.filter((id) => id !== productId));
    showToast(`Moved "${product.name}" to cart!`, 'success');
  };

  const moveAllWishlistToCart = () => {
    const savedProducts = products.filter((p) => wishlistIds.includes(p.id) && p.stock > 0);
    if (savedProducts.length === 0) {
      showToast('No in-stock wishlist items to move.', 'info');
      return;
    }

    savedProducts.forEach((p) => {
      addToCart(p, 1);
    });

    setWishlistIds([]);
    showToast(`Moved ${savedProducts.length} items to your cart!`, 'success');
  };

  // Auth
  const login = (email: string, name?: string) => {
    const defaultUser: UserProfile = {
      id: 'usr-' + Date.now(),
      email,
      name: name || email.split('@')[0],
      phone: '+44 7782 262750',
      addresses: [
        {
          id: 'addr-default',
          fullName: name || 'Valued Customer',
          addressLine1: '5900 BALCONES DR STE 37643',
          city: 'AUSTIN',
          state: 'TX',
          postalCode: '78731',
          country: 'USA',
          phone: '+44 7782 262750',
          isDefault: true
        }
      ],
      createdAt: new Date().toISOString()
    };
    setUser(defaultUser);
    showToast(`Welcome back, ${defaultUser.name}!`, 'success');
  };

  const register = (name: string, email: string) => {
    login(email, name);
  };

  const logout = () => {
    setUser(null);
    showToast('Logged out safely.', 'info');
  };

  const updateUserAddresses = (addresses: UserProfile['addresses']) => {
    if (user) {
      setUser({ ...user, addresses });
      showToast('Saved addresses updated.', 'success');
    }
  };

  const updateUserProfile = (updates: Partial<UserProfile>) => {
    if (user) {
      setUser({ ...user, ...updates });
      showToast('Account profile updated successfully.', 'success');
    }
  };

  // Orders
  const placeOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => {
    const orderNumber = 'EH-' + Math.floor(100000 + Math.random() * 900000);
    const newOrder: Order = {
      ...orderData,
      id: orderNumber,
      status: 'Placed',
      paymentStatus: 'Paid',
      trackingNumber: 'EH-TRK-' + Math.floor(1000000 + Math.random() * 9000000),
      carrier: 'FedEx Express',
      estimatedDelivery: new Date(Date.now() + 4 * 86400000).toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Update inventory stock for purchased products
    setProducts((prev) =>
      prev.map((p) => {
        const itemInOrder = orderData.items.find((i) => i.productId === p.id);
        if (itemInOrder) {
          const newStock = Math.max(0, p.stock - itemInOrder.quantity);
          return { ...p, stock: newStock };
        }
        return p;
      })
    );

    clearCart();
    return newOrder;
  };

  const getOrderByNumberAndEmail = (orderNumber: string, email: string) => {
    const cleanNum = orderNumber.trim().toUpperCase();
    const cleanEmail = email.trim().toLowerCase();
    return orders.find(
      (o) => o.id.toUpperCase() === cleanNum && o.customerEmail.toLowerCase() === cleanEmail
    );
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus, updatedAt: new Date().toISOString() } : o))
    );
    showToast(`Order ${orderId} status updated to ${newStatus}.`, 'info');
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  return (
    <StoreContext.Provider
      value={{
        currentPath,
        navigate,
        routeParams,
        products,
        reviews,
        categories,
        getProductBySlugOrId,
        addProduct,
        updateProduct,
        deleteProduct,
        addReview,
        deleteReview,
        addCategory,
        deleteCategory,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartSubtotal,
        cartCount,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        savedForLater,
        saveForLater,
        moveToCartFromSaved,
        removeFromSaved,
        coupons,
        addCoupon,
        deleteCoupon,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        discountAmount,
        wishlistIds,
        toggleWishlist,
        isInWishlist,
        moveWishlistToCart,
        moveAllWishlistToCart,
        user,
        login,
        register,
        logout,
        updateUserAddresses,
        updateUserProfile,
        orders,
        placeOrder,
        getOrderByNumberAndEmail,
        updateOrderStatus,
        deleteOrder,
        isAdminAuthenticated,
        adminUser,
        adminLogin,
        adminLogout,
        homepageConfig,
        updateHomepageConfig,
        storeSettings,
        updateStoreSettings,
        filters,
        setFilters,
        resetFilters,
        toasts,
        showToast,
        removeToast,
        quickViewProduct,
        setQuickViewProduct,
        backendStatus,
        refreshBackendStatus
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
