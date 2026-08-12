export interface ProductVariant {
  id: string;
  name: string; // e.g. "Space Gray", "128GB / Silver", "Large"
  sku: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  image?: string;
  options: Record<string, string>; // e.g. { Color: "Space Gray", Size: "M" }
}

export interface ProductReview {
  id: string;
  productId: string;
  authorName: string;
  rating: number; // 1 to 5
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  helpfulCount: number;
}

export interface ProductSEO {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  sku: string;
  category: ProductCategory;
  categoryId?: string;
  brand: string;
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  inventory?: number;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isDeal?: boolean;
  badge?: string; // e.g., "Popular", "Sale 25% Off", "Top Rated"
  variants?: ProductVariant[];
  variantTypes?: { name: string; options: string[] }[];
  features: string[];
  specifications: Record<string, string>;
  shippingInformation: string;
  returnInformation: string;
  status?: 'active' | 'draft' | 'archived';
  seo?: ProductSEO;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
  updatedAt: string;
}

export type ProductCategory = 
  | 'Technology Accessories'
  | 'Everyday Essentials'
  | 'Home & Lifestyle'
  | 'Travel'
  | 'Personal Accessories'
  | string;

export interface CategoryRecord {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  itemCount?: number;
}

export interface CartItem {
  id: string; // unique item id in cart
  product: Product;
  selectedVariant?: ProductVariant;
  selectedOptions?: Record<string, string>;
  quantity: number;
}

export interface SavedAddress {
  id: string;
  customerId?: string;
  fullName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault?: boolean;
}

export interface OrderItem {
  id?: string;
  orderId?: string;
  productId: string;
  productName: string;
  productImage: string;
  variantName?: string;
  price: number;
  quantity: number;
}

export type OrderStatus = 'Placed' | 'Payment Confirmed' | 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled';

export interface Order {
  id: string; // e.g. "EH-839201"
  customerId?: string;
  customerEmail: string;
  customerName: string;
  customerPhone: string;
  shippingAddress: SavedAddress;
  billingAddress?: SavedAddress;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  shipping?: number;
  tax: number;
  total: number;
  promoCodeApplied?: string;
  paymentMethod: string; // e.g., "Credit Card (Tokenized)", "Apple Pay", "PayPal"
  paymentStatus: 'Paid' | 'Pending' | 'Failed' | 'Refunded';
  status: OrderStatus;
  fulfillmentStatus?: string;
  trackingNumber?: string;
  carrier?: string;
  estimatedDelivery?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  addresses: SavedAddress[];
  wishlist: string[];
  createdAt: string;
  updatedAt?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  phone?: string;
  addresses: SavedAddress[];
  wishlist?: string[];
  createdAt: string;
}

export interface InventoryRecord {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  totalStock: number;
  reservedStock: number;
  availableStock: number;
  minThreshold: number;
  updatedAt: string;
}

export interface PaymentTransaction {
  id: string;
  orderId: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  status: 'Completed' | 'Pending' | 'Failed';
  transactionId: string;
  createdAt: string;
}

export interface ShippingMethod {
  id: string;
  name: string;
  fee: number;
  estimatedDays: string;
  minOrderForFree?: number;
}

export interface FilterState {
  searchQuery: string;
  category: string;
  minPrice: number;
  maxPrice: number;
  rating: number | null;
  inStockOnly: boolean;
  sortBy: 'featured' | 'newest' | 'price-low' | 'price-high' | 'rating' | 'bestselling';
}

export interface Coupon {
  id?: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderValue?: number;
  description: string;
  expiryDate?: string;
  active?: boolean;
}

export interface HomepageConfig {
  heroTitle: string;
  heroSubtitle: string;
  heroCtaText: string;
  heroCtaLink: string;
  announcementText: string;
  announcementActive: boolean;
  featuredCategories: string[];
}

export interface StoreSettings {
  storeName: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  currencySymbol: string;
  freeShippingThreshold: number;
  defaultTaxRate: number;
  maintenanceMode: boolean;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Store Manager' | 'Inventory Lead';
  lastActive: string;
}

export interface BackendStatus {
  status: 'online' | 'degraded' | 'offline';
  databaseConnected: boolean;
  databaseProvider: 'PostgreSQL' | 'Cloud SQL' | 'In-Memory State Store';
  serverUptimeSeconds: number;
  version: string;
  activeEnvironment: string;
}

