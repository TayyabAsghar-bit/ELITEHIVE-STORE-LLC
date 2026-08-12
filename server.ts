import express, { Request, Response } from 'express';
import compression from 'compression';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { INITIAL_PRODUCTS, INITIAL_REVIEWS } from './src/data/products';
import { 
  Product, 
  Order, 
  Customer, 
  Coupon, 
  ProductReview, 
  HomepageConfig, 
  StoreSettings, 
  AdminUser,
  SavedAddress,
  InventoryRecord,
  PaymentTransaction,
  ShippingMethod
} from './src/types';

// Load Environment Variables
dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const startTime = Date.now();

// ==========================================
// IN-MEMORY STATE STORE
// ==========================================
let productsStore: Product[] = [...INITIAL_PRODUCTS];

let categoriesStore: string[] = [
  'Technology Accessories',
  'Everyday Essentials',
  'Home & Lifestyle',
  'Travel',
  'Personal Accessories'
];

let reviewsStore: ProductReview[] = [...INITIAL_REVIEWS];

let ordersStore: Order[] = [
  {
    id: 'EH-839201',
    customerEmail: 'alex.rivera@example.com',
    customerName: 'Alex Rivera',
    customerPhone: '+1 (555) 234-5678',
    shippingAddress: {
      id: 'addr-1',
      fullName: 'Alex Rivera',
      addressLine1: '742 Evergreen Terrace',
      city: 'Springfield',
      state: 'IL',
      postalCode: '62704',
      country: 'United States',
      phone: '+1 (555) 234-5678',
      isDefault: true
    },
    items: [
      {
        productId: 'prod-tech-01',
        productName: 'HiveCharge Pro 3-in-1 MagSafe Wireless Dock',
        productImage: 'https://images.unsplash.com/photo-1622445268465-843d31fc3876?auto=format&fit=crop&w=1000&q=80',
        variantName: 'Matte Black',
        price: 49.99,
        quantity: 1
      }
    ],
    subtotal: 49.99,
    discount: 5.00,
    shippingFee: 0.00,
    tax: 3.60,
    total: 48.59,
    promoCodeApplied: 'WELCOME10',
    paymentMethod: 'Credit Card (Tokenized ****4242)',
    paymentStatus: 'Paid',
    status: 'Processing',
    trackingNumber: 'FX-883920192',
    carrier: 'FedEx Express',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 1).toISOString()
  }
];

let customersStore: Customer[] = [
  {
    id: 'cust-101',
    name: 'Alex Rivera',
    email: 'alex.rivera@example.com',
    phone: '+1 (555) 234-5678',
    addresses: [
      {
        id: 'addr-1',
        fullName: 'Alex Rivera',
        addressLine1: '742 Evergreen Terrace',
        city: 'Springfield',
        state: 'IL',
        postalCode: '62704',
        country: 'United States',
        phone: '+1 (555) 234-5678',
        isDefault: true
      }
    ],
    wishlist: ['prod-tech-01', 'prod-home-01'],
    createdAt: new Date(Date.now() - 86400000 * 30).toISOString()
  }
];

let couponsStore: Coupon[] = [
  {
    id: 'c1',
    code: 'WELCOME10',
    discountType: 'percentage',
    discountValue: 10,
    minOrderValue: 20,
    description: '10% off welcome coupon for new customers',
    active: true
  },
  {
    id: 'c2',
    code: 'VIP25',
    discountType: 'fixed',
    discountValue: 25,
    minOrderValue: 100,
    description: '$25 off orders over $100',
    active: true
  }
];

let homepageConfigStore: HomepageConfig = {
  heroTitle: 'Curated Products For Modern Living',
  heroSubtitle: 'Discover premium tech accessories, everyday EDC gear, and elevated home essentials crafted with precision, durability, and understated elegance.',
  heroCtaText: 'Explore Catalog',
  heroCtaLink: '/shop',
  announcementText: '⚡ FREE Express Worldwide Shipping on all orders over $50 | 30-Day Money-Back Guarantee',
  announcementActive: true,
  featuredCategories: ['Technology Accessories', 'Everyday Essentials', 'Travel']
};

let storeSettingsStore: StoreSettings = {
  storeName: 'ELITEHIVE',
  contactEmail: 'support@elitehivestore.com',
  contactPhone: '+1 (800) 555-HIVE',
  address: '100 Innovation Boulevard, Suite 400, Austin, TX 78701',
  currencySymbol: '$',
  freeShippingThreshold: 50,
  defaultTaxRate: 8.25,
  maintenanceMode: false
};

const adminUsersStore: AdminUser[] = [
  {
    id: 'admin-01',
    name: 'Master Administrator',
    email: 'admin@elitehivestore.com',
    role: 'Super Admin',
    lastActive: 'Just now'
  },
  {
    id: 'admin-02',
    name: 'Fulfillment Manager',
    email: 'orders@elitehivestore.com',
    role: 'Store Manager',
    lastActive: '1 hour ago'
  }
];

const shippingMethodsStore: ShippingMethod[] = [
  { id: 'ship-std', name: 'Standard Ground Shipping', fee: 4.99, estimatedDays: '3 - 5 Business Days', minOrderForFree: 50 },
  { id: 'ship-exp', name: 'Express Air Courier', fee: 14.99, estimatedDays: '1 - 2 Business Days' },
  { id: 'ship-ovn', name: 'Overnight Priority', fee: 29.99, estimatedDays: 'Next Business Day' }
];

async function startServer() {
  const app = express();

  // Enable GZIP compression for fast network payloads
  app.use(compression());
  app.use(cors());
  app.use(express.json({ limit: '10mb' }));

  // Cache-Control header middleware for static API GET requests
  app.use('/api', (req, res, next) => {
    if (req.method === 'GET') {
      res.setHeader('Cache-Control', 'public, max-age=30, stale-while-revalidate=60');
    }
    next();
  });

  // ==========================================
  // BACKEND API ROUTES (/api/*)
  // ==========================================

  // 1. System Health Check Endpoint
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({
      status: 'online',
      mode: 'In-Memory Store Active',
      serverUptimeSeconds: Math.floor((Date.now() - startTime) / 1000),
      version: '1.0.0-production-ready',
      activeEnvironment: process.env.NODE_ENV || 'production',
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY)
    });
  });

  // 1a. Gemini AI Shopping Concierge Recommendation Endpoint
  app.post('/api/ai/recommend', async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(200).json({
        enabled: false,
        message: 'Gemini AI key is not configured. Provide GEMINI_API_KEY to enable AI shopping recommendations.'
      });
    }

    try {
      const { prompt } = req.body;
      const ai = new GoogleGenAI({ apiKey });
      const catalogSummary = productsStore.map(p => `- ${p.name} ($${p.price}, Category: ${p.category}): ${p.shortDescription}`).join('\n');
      
      const systemInstruction = `You are the ELITEHIVE AI Shopping Concierge. Recommend 1 to 3 best matching products from our store catalog based on the customer request:
${catalogSummary}

Format your response concisely in 2-3 helpful sentences, referencing product names accurately.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `${systemInstruction}\n\nCustomer prompt: ${prompt || 'Suggest top recommended products for everyday use.'}`
      });

      res.json({
        enabled: true,
        recommendation: response.text,
      });
    } catch (err: any) {
      console.error('[GEMINI API ERROR]', err);
      res.status(200).json({
        enabled: false,
        message: 'Unable to reach Gemini AI at the moment. Please try again later.'
      });
    }
  });

  // 1b. SEO Robots & Sitemap Endpoints
  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    const robotsTxt = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /checkout
Disallow: /account
Disallow: /login
Disallow: /register
Disallow: /forgot-password

Sitemap: ${baseUrl}/sitemap.xml
`;
    res.header('Content-Type', 'text/plain');
    res.send(robotsTxt);
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    const currentDate = new Date().toISOString().split('T')[0];

    const staticRoutes = [
      '',
      '/shop',
      '/cart',
      '/about',
      '/contact',
      '/faq',
      '/privacy',
      '/shipping-policy',
      '/returns',
      '/terms',
    ];

    let xmlUrls = staticRoutes.map(path => `  <url>
    <loc>${baseUrl}${path}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${path === '' ? 'daily' : 'weekly'}</changefreq>
    <priority>${path === '' ? '1.0' : path === '/shop' ? '0.9' : '0.6'}</priority>
  </url>`).join('\n');

    categoriesStore.forEach(cat => {
      const catSlug = cat.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      xmlUrls += `\n  <url>
    <loc>${baseUrl}/category/${catSlug}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>`;
    });

    productsStore.forEach(prod => {
      const lastMod = prod.updatedAt ? new Date(prod.updatedAt).toISOString().split('T')[0] : currentDate;
      xmlUrls += `\n  <url>
    <loc>${baseUrl}/product/${prod.slug}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>`;
    });

    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemap.org/schemas/sitemap/0.9">
${xmlUrls}
</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(sitemapXml);
  });

  // 2. Products API
  app.get('/api/products', (req: Request, res: Response) => {
    const { category, search, minPrice, maxPrice, inStock } = req.query;
    let filtered = [...productsStore];

    if (category && category !== 'All') {
      filtered = filtered.filter(p => p.category.toLowerCase() === String(category).toLowerCase());
    }
    if (search) {
      const q = String(search).toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.sku.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
      );
    }
    if (minPrice) filtered = filtered.filter(p => p.price >= Number(minPrice));
    if (maxPrice) filtered = filtered.filter(p => p.price <= Number(maxPrice));
    if (inStock === 'true') filtered = filtered.filter(p => p.stock > 0);

    res.json(filtered);
  });

  app.get('/api/products/slug/:slug', (req: Request, res: Response) => {
    const product = productsStore.find(p => p.slug === req.params.slug);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  });

  app.get('/api/products/:id', (req: Request, res: Response) => {
    const product = productsStore.find(p => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  });

  app.post('/api/products', (req: Request, res: Response) => {
    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      rating: 5.0,
      reviewCount: 0,
      badge: req.body.isNewArrival ? 'New' : undefined,
      images: req.body.images?.length ? req.body.images : ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80'],
      features: req.body.features || [],
      specifications: req.body.specifications || {},
      shippingInformation: req.body.shippingInformation || 'Standard 3-5 day delivery.',
      returnInformation: req.body.returnInformation || '30-day hassle-free return policy.',
      ...req.body,
    };
    productsStore.unshift(newProduct);
    res.status(201).json(newProduct);
  });

  app.put('/api/products/:id', (req: Request, res: Response) => {
    const index = productsStore.findIndex(p => p.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }
    const updated: Product = {
      ...productsStore[index],
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    productsStore[index] = updated;
    res.json(updated);
  });

  app.delete('/api/products/:id', (req: Request, res: Response) => {
    productsStore = productsStore.filter(p => p.id !== req.params.id);
    res.json({ success: true, id: req.params.id });
  });

  // 3. Categories API
  app.get('/api/categories', (req: Request, res: Response) => {
    res.json(categoriesStore);
  });

  app.post('/api/categories', (req: Request, res: Response) => {
    const { name } = req.body;
    if (name && !categoriesStore.includes(name)) {
      categoriesStore.push(name);
    }
    res.status(201).json({ success: true, category: name });
  });

  app.delete('/api/categories/:name', (req: Request, res: Response) => {
    const catName = decodeURIComponent(req.params.name);
    categoriesStore = categoriesStore.filter(c => c !== catName);
    res.json({ success: true, category: catName });
  });

  // 4. Inventory API
  app.get('/api/inventory', (req: Request, res: Response) => {
    const inventory: InventoryRecord[] = productsStore.map(p => {
      let reserved = 0;
      ordersStore.forEach(o => {
        if (o.status === 'Placed' || o.status === 'Processing') {
          o.items.forEach(item => {
            if (item.productId === p.id) reserved += item.quantity;
          });
        }
      });
      return {
        id: `inv-${p.id}`,
        productId: p.id,
        productName: p.name,
        sku: p.sku,
        totalStock: p.stock,
        reservedStock: reserved,
        availableStock: Math.max(0, p.stock - reserved),
        minThreshold: 5,
        updatedAt: p.updatedAt
      };
    });
    res.json(inventory);
  });

  app.patch('/api/inventory/:productId', (req: Request, res: Response) => {
    const { totalStock } = req.body;
    const target = productsStore.find(p => p.id === req.params.productId);
    if (!target) return res.status(404).json({ message: 'Product not found' });

    target.stock = Math.max(0, Number(totalStock));
    target.updatedAt = new Date().toISOString();
    res.json({
      id: `inv-${target.id}`,
      productId: target.id,
      productName: target.name,
      sku: target.sku,
      totalStock: target.stock,
      reservedStock: 0,
      availableStock: target.stock,
      minThreshold: 5,
      updatedAt: target.updatedAt
    });
  });

  // 5. Orders API
  app.get('/api/orders', (req: Request, res: Response) => {
    res.json(ordersStore);
  });

  app.get('/api/orders/:id', (req: Request, res: Response) => {
    const order = ordersStore.find(o => o.id === req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  });

  app.post('/api/orders', (req: Request, res: Response) => {
    const newOrder: Order = {
      id: `EH-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'Placed',
      paymentStatus: 'Paid',
      subtotal: req.body.subtotal || 0,
      discount: req.body.discount || 0,
      shippingFee: req.body.shippingFee || 0,
      tax: req.body.tax || 0,
      total: req.body.total || 0,
      customerEmail: req.body.customerEmail || 'guest@example.com',
      customerName: req.body.customerName || 'Valued Customer',
      customerPhone: req.body.customerPhone || '',
      shippingAddress: req.body.shippingAddress,
      items: req.body.items || [],
      paymentMethod: req.body.paymentMethod || 'Credit Card'
    };

    // Deduct stock for ordered items
    newOrder.items.forEach(item => {
      const prod = productsStore.find(p => p.id === item.productId);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - item.quantity);
      }
    });

    ordersStore.unshift(newOrder);
    res.status(201).json(newOrder);
  });

  app.patch('/api/orders/:id/status', (req: Request, res: Response) => {
    const order = ordersStore.find(o => o.id === req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    if (req.body.status) order.status = req.body.status;
    if (req.body.trackingNumber) order.trackingNumber = req.body.trackingNumber;
    if (req.body.carrier) order.carrier = req.body.carrier;
    order.updatedAt = new Date().toISOString();

    res.json(order);
  });

  app.delete('/api/orders/:id', (req: Request, res: Response) => {
    ordersStore = ordersStore.filter(o => o.id !== req.params.id);
    res.json({ success: true, id: req.params.id });
  });

  // 6. Customers API
  app.get('/api/customers', (req: Request, res: Response) => {
    res.json(customersStore);
  });

  app.get('/api/customers/:id', (req: Request, res: Response) => {
    const cust = customersStore.find(c => c.id === req.params.id);
    if (!cust) return res.status(404).json({ message: 'Customer not found' });
    res.json(cust);
  });

  app.get('/api/customers/:id/addresses', (req: Request, res: Response) => {
    const cust = customersStore.find(c => c.id === req.params.id);
    res.json(cust?.addresses || []);
  });

  app.post('/api/customers/:id/addresses', (req: Request, res: Response) => {
    const cust = customersStore.find(c => c.id === req.params.id);
    if (!cust) return res.status(404).json({ message: 'Customer not found' });

    const newAddr: SavedAddress = {
      id: `addr-${Date.now()}`,
      ...req.body
    };
    cust.addresses.push(newAddr);
    res.status(201).json(newAddr);
  });

  app.get('/api/customers/:id/wishlist', (req: Request, res: Response) => {
    const cust = customersStore.find(c => c.id === req.params.id);
    res.json(cust?.wishlist || []);
  });

  app.post('/api/customers/:id/wishlist', (req: Request, res: Response) => {
    const cust = customersStore.find(c => c.id === req.params.id);
    if (!cust) return res.status(404).json({ message: 'Customer not found' });

    const { productId } = req.body;
    if (cust.wishlist.includes(productId)) {
      cust.wishlist = cust.wishlist.filter(pId => pId !== productId);
    } else {
      cust.wishlist.push(productId);
    }
    res.json({ wishlist: cust.wishlist });
  });

  // 7. Payments API
  app.post('/api/payments/process', (req: Request, res: Response) => {
    const { orderId, amount, paymentMethod } = req.body;
    const transaction: PaymentTransaction = {
      id: `tx-${Date.now()}`,
      orderId: orderId || `EH-${Date.now()}`,
      amount: Number(amount) || 0,
      currency: 'USD',
      paymentMethod: paymentMethod || 'Credit Card',
      status: 'Completed',
      transactionId: `TXN-${Math.random().toString(36).substring(2, 11).toUpperCase()}`,
      createdAt: new Date().toISOString()
    };
    res.status(200).json(transaction);
  });

  // 8. Coupons API
  app.get('/api/coupons', (req: Request, res: Response) => {
    res.json(couponsStore);
  });

  app.post('/api/coupons/validate', (req: Request, res: Response) => {
    const { code, subtotal } = req.body;
    const coupon = couponsStore.find(c => c.code.toUpperCase() === String(code).trim().toUpperCase() && c.active);
    
    if (!coupon) {
      return res.status(400).json({ message: 'Invalid or expired coupon code.' });
    }
    if (coupon.minOrderValue && Number(subtotal) < coupon.minOrderValue) {
      return res.status(400).json({ message: `Coupon requires a minimum order subtotal of $${coupon.minOrderValue.toFixed(2)}` });
    }
    res.json(coupon);
  });

  app.post('/api/coupons', (req: Request, res: Response) => {
    const newCoupon: Coupon = {
      id: `c-${Date.now()}`,
      code: String(req.body.code).trim().toUpperCase(),
      discountType: req.body.discountType || 'percentage',
      discountValue: Number(req.body.discountValue) || 10,
      minOrderValue: Number(req.body.minOrderValue) || 0,
      description: req.body.description || 'Promotional coupon',
      active: true
    };
    couponsStore.push(newCoupon);
    res.status(201).json(newCoupon);
  });

  app.delete('/api/coupons/:code', (req: Request, res: Response) => {
    couponsStore = couponsStore.filter(c => c.code !== req.params.code);
    res.json({ success: true, code: req.params.code });
  });

  // 9. Reviews API
  app.get('/api/reviews', (req: Request, res: Response) => {
    const { productId } = req.query;
    if (productId) {
      return res.json(reviewsStore.filter(r => r.productId === productId));
    }
    res.json(reviewsStore);
  });

  app.post('/api/reviews', (req: Request, res: Response) => {
    const newReview: ProductReview = {
      id: `rev-${Date.now()}`,
      productId: req.body.productId,
      authorName: req.body.authorName || 'Verified Buyer',
      rating: Number(req.body.rating) || 5,
      date: new Date().toISOString().split('T')[0],
      title: req.body.title || 'Great Product',
      comment: req.body.comment || '',
      verifiedPurchase: true,
      helpfulCount: 0
    };
    reviewsStore.unshift(newReview);
    res.status(201).json(newReview);
  });

  app.delete('/api/reviews/:id', (req: Request, res: Response) => {
    reviewsStore = reviewsStore.filter(r => r.id !== req.params.id);
    res.json({ success: true, id: req.params.id });
  });

  // 10. Shipping API
  app.get('/api/shipping/methods', (req: Request, res: Response) => {
    res.json(shippingMethodsStore);
  });

  // 11. CMS API
  app.get('/api/cms/homepage', (req: Request, res: Response) => {
    res.json(homepageConfigStore);
  });

  app.put('/api/cms/homepage', (req: Request, res: Response) => {
    homepageConfigStore = { ...homepageConfigStore, ...req.body };
    res.json(homepageConfigStore);
  });

  app.get('/api/cms/settings', (req: Request, res: Response) => {
    res.json(storeSettingsStore);
  });

  app.put('/api/cms/settings', (req: Request, res: Response) => {
    storeSettingsStore = { ...storeSettingsStore, ...req.body };
    res.json(storeSettingsStore);
  });

  // 12. Admin API
  app.post('/api/admin/verify-passcode', (req: Request, res: Response) => {
    const { passcode } = req.body;
    const masterPass = process.env.ADMIN_PASSCODE || 'admin123';
    
    if (passcode === masterPass) {
      res.json({
        success: true,
        user: adminUsersStore[0]
      });
    } else {
      res.status(401).json({ success: false, message: 'Invalid Admin Security Passcode' });
    }
  });

  app.get('/api/admin/users', (req: Request, res: Response) => {
    res.json(adminUsersStore);
  });


  // ==========================================
  // VITE MIDDLEWARE & STATIC ASSET HANDLING
  // ==========================================
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`[ELITEHIVE BACKEND] Express server listening on http://${HOST}:${PORT}`);
    console.log(`[STATE STORE] In-Memory Product & Order Store Active`);
  });
}

startServer();
