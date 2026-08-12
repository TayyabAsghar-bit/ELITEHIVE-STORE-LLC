import { 
  Product, 
  Order, 
  Customer, 
  Coupon, 
  ProductReview, 
  HomepageConfig, 
  StoreSettings, 
  AdminUser,
  BackendStatus,
  SavedAddress,
  InventoryRecord,
  PaymentTransaction,
  ShippingMethod
} from '../types';

/**
 * CLIENT API SERVICE ABSTRACTION
 * Encapsulates backend server endpoints (/api/*) with client-side fail-safes.
 */

const API_BASE = '/api';

async function apiFetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(errorData.message || `API Request failed with status ${response.status}`);
  }

  return response.json();
}

export const ApiService = {
  // --- HEALTH & STATUS ---
  getHealthStatus: (): Promise<BackendStatus> => apiFetch<BackendStatus>('/health'),

  // --- PRODUCTS ---
  getProducts: (): Promise<Product[]> => apiFetch<Product[]>('/products'),
  getProductBySlug: (slug: string): Promise<Product> => apiFetch<Product>(`/products/slug/${slug}`),
  getProductById: (id: string): Promise<Product> => apiFetch<Product>(`/products/${id}`),
  createProduct: (product: Partial<Product>): Promise<Product> => 
    apiFetch<Product>('/products', { method: 'POST', body: JSON.stringify(product) }),
  updateProduct: (id: string, product: Partial<Product>): Promise<Product> => 
    apiFetch<Product>(`/products/${id}`, { method: 'PUT', body: JSON.stringify(product) }),
  deleteProduct: (id: string): Promise<{ success: boolean; id: string }> => 
    apiFetch<{ success: boolean; id: string }>(`/products/${id}`, { method: 'DELETE' }),

  // --- CATEGORIES ---
  getCategories: (): Promise<string[]> => apiFetch<string[]>('/categories'),
  createCategory: (name: string): Promise<{ success: boolean; category: string }> => 
    apiFetch<{ success: boolean; category: string }>('/categories', { method: 'POST', body: JSON.stringify({ name }) }),
  deleteCategory: (name: string): Promise<{ success: boolean; category: string }> => 
    apiFetch<{ success: boolean; category: string }>(`/categories/${encodeURIComponent(name)}`, { method: 'DELETE' }),

  // --- INVENTORY ---
  getInventory: (): Promise<InventoryRecord[]> => apiFetch<InventoryRecord[]>('/inventory'),
  updateStock: (productId: string, totalStock: number): Promise<InventoryRecord> => 
    apiFetch<InventoryRecord>(`/inventory/${productId}`, { method: 'PATCH', body: JSON.stringify({ totalStock }) }),

  // --- ORDERS & FULFILLMENT ---
  getOrders: (): Promise<Order[]> => apiFetch<Order[]>('/orders'),
  getOrderById: (id: string): Promise<Order> => apiFetch<Order>(`/orders/${id}`),
  createOrder: (orderPayload: Partial<Order>): Promise<Order> => 
    apiFetch<Order>('/orders', { method: 'POST', body: JSON.stringify(orderPayload) }),
  updateOrderStatus: (id: string, status: string, trackingNumber?: string, carrier?: string): Promise<Order> => 
    apiFetch<Order>(`/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status, trackingNumber, carrier }) }),
  deleteOrder: (id: string): Promise<{ success: boolean; id: string }> => 
    apiFetch<{ success: boolean; id: string }>(`/orders/${id}`, { method: 'DELETE' }),

  // --- CUSTOMERS & ADDRESSES & WISHLIST ---
  getCustomers: (): Promise<Customer[]> => apiFetch<Customer[]>('/customers'),
  getCustomerById: (id: string): Promise<Customer> => apiFetch<Customer>(`/customers/${id}`),
  getAddresses: (customerId: string): Promise<SavedAddress[]> => apiFetch<SavedAddress[]>(`/customers/${customerId}/addresses`),
  saveAddress: (customerId: string, address: Partial<SavedAddress>): Promise<SavedAddress> => 
    apiFetch<SavedAddress>(`/customers/${customerId}/addresses`, { method: 'POST', body: JSON.stringify(address) }),
  getWishlist: (customerId: string): Promise<string[]> => apiFetch<string[]>(`/customers/${customerId}/wishlist`),
  toggleWishlistItem: (customerId: string, productId: string): Promise<{ wishlist: string[] }> => 
    apiFetch<{ wishlist: string[] }>(`/customers/${customerId}/wishlist`, { method: 'POST', body: JSON.stringify({ productId }) }),

  // --- PAYMENTS ---
  processPayment: (paymentData: { orderId: string; amount: number; paymentMethod: string; token?: string }): Promise<PaymentTransaction> => 
    apiFetch<PaymentTransaction>('/payments/process', { method: 'POST', body: JSON.stringify(paymentData) }),

  // --- COUPONS & DISCOUNTS ---
  getCoupons: (): Promise<Coupon[]> => apiFetch<Coupon[]>('/coupons'),
  validateCoupon: (code: string, subtotal: number): Promise<Coupon> => 
    apiFetch<Coupon>('/coupons/validate', { method: 'POST', body: JSON.stringify({ code, subtotal }) }),
  createCoupon: (coupon: Partial<Coupon>): Promise<Coupon> => 
    apiFetch<Coupon>('/coupons', { method: 'POST', body: JSON.stringify(coupon) }),
  deleteCoupon: (code: string): Promise<{ success: boolean; code: string }> => 
    apiFetch<{ success: boolean; code: string }>(`/coupons/${code}`, { method: 'DELETE' }),

  // --- REVIEWS ---
  getReviews: (productId?: string): Promise<ProductReview[]> => 
    apiFetch<ProductReview[]>(productId ? `/reviews?productId=${productId}` : '/reviews'),
  createReview: (review: Partial<ProductReview>): Promise<ProductReview> => 
    apiFetch<ProductReview>('/reviews', { method: 'POST', body: JSON.stringify(review) }),
  deleteReview: (id: string): Promise<{ success: boolean; id: string }> => 
    apiFetch<{ success: boolean; id: string }>(`/reviews/${id}`, { method: 'DELETE' }),

  // --- SHIPPING ---
  getShippingMethods: (): Promise<ShippingMethod[]> => apiFetch<ShippingMethod[]>('/shipping/methods'),

  // --- CMS & STORE SETTINGS ---
  getHomepageConfig: (): Promise<HomepageConfig> => apiFetch<HomepageConfig>('/cms/homepage'),
  updateHomepageConfig: (config: Partial<HomepageConfig>): Promise<HomepageConfig> => 
    apiFetch<HomepageConfig>('/cms/homepage', { method: 'PUT', body: JSON.stringify(config) }),
  getStoreSettings: (): Promise<StoreSettings> => apiFetch<StoreSettings>('/cms/settings'),
  updateStoreSettings: (settings: Partial<StoreSettings>): Promise<StoreSettings> => 
    apiFetch<StoreSettings>('/cms/settings', { method: 'PUT', body: JSON.stringify(settings) }),

  // --- ADMIN AUTH & USERS ---
  verifyAdminPasscode: (passcode: string): Promise<{ success: boolean; user: AdminUser }> => 
    apiFetch<{ success: boolean; user: AdminUser }>('/admin/verify-passcode', { method: 'POST', body: JSON.stringify({ passcode }) }),
  getAdminUsers: (): Promise<AdminUser[]> => apiFetch<AdminUser[]>('/admin/users'),

  // --- GEMINI AI ASSISTANT ---
  getAIRecommendation: (prompt: string): Promise<{ enabled: boolean; message?: string; recommendation?: string }> => 
    apiFetch<{ enabled: boolean; message?: string; recommendation?: string }>('/ai/recommend', { method: 'POST', body: JSON.stringify({ prompt }) }),
};
