import { Product, ProductReview } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  // TECHNOLOGY ACCESSORIES
  {
    id: 'prod-tech-01',
    slug: 'hivecharge-pro-3-in-1-magsafe-dock',
    name: 'HiveCharge Pro 3-in-1 MagSafe Wireless Dock',
    shortDescription: 'Sleek aluminum multi-device charging station for iPhone, Apple Watch, and AirPods.',
    description: 'Simplify your nightstand or workspace with the HiveCharge Pro. Crafted from CNC-machined aircraft-grade aluminum, this 3-in-1 charging dock delivers fast 15W wireless charging via official MagSafe technology. Weighted non-slip base ensures seamless one-handed detachment.',
    price: 49.99,
    compareAtPrice: 69.99,
    currency: 'USD',
    sku: 'EH-TECH-001',
    category: 'Technology Accessories',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1622445268465-843d31fc3876?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1608248597259-a97795b27596?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewCount: 142,
    stock: 45,
    isFeatured: true,
    isBestSeller: true,
    badge: 'Save $20',
    variantTypes: [
      { name: 'Color', options: ['Matte Black', 'Silver Aluminum', 'Midnight Navy'] }
    ],
    variants: [
      { id: 'v1', name: 'Matte Black', sku: 'EH-TECH-001-BLK', price: 49.99, compareAtPrice: 69.99, stock: 20, options: { Color: 'Matte Black' } },
      { id: 'v2', name: 'Silver Aluminum', sku: 'EH-TECH-001-SLV', price: 49.99, compareAtPrice: 69.99, stock: 15, options: { Color: 'Silver Aluminum' } },
      { id: 'v3', name: 'Midnight Navy', sku: 'EH-TECH-001-NVY', price: 49.99, compareAtPrice: 69.99, stock: 10, options: { Color: 'Midnight Navy' } }
    ],
    features: [
      '15W Fast Wireless MagSafe alignment for seamless docking',
      'Simultaneous charging for Smartphone, Smartwatch & Earbuds',
      'Aircraft-grade anodized aluminum construction',
      'Integrated intelligent heat dissipation & surge protection',
      'Includes 65W USB-C Braided Cable and Wall Adapter'
    ],
    specifications: {
      'Material': 'Anodized Aluminum & Silicone',
      'Input': '9V/3A, 12V/2.5A USB-C',
      'Phone Output': '15W / 10W / 7.5W',
      'Watch Output': '5W',
      'Earbuds Output': '5W',
      'Dimensions': '140 x 98 x 125 mm',
      'Weight': '380g'
    },
    shippingInformation: 'Free Standard Shipping on orders over $50. Ships within 24 business hours.',
    returnInformation: '30-day money-back guarantee with hassle-free returns.',
    seoTitle: 'HiveCharge Pro 3-in-1 MagSafe Wireless Dock | ELITEHIVE',
    seoDescription: 'Charge your iPhone, Apple Watch, and AirPods simultaneously with the HiveCharge Pro fast wireless charging dock.',
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-02-01T10:00:00Z'
  },
  {
    id: 'prod-tech-02',
    slug: 'apexsound-active-noise-cancelling-earbuds',
    name: 'ApexSound ANC True Wireless Earbuds',
    shortDescription: 'Hybrid active noise cancellation with 32-hour playback and deep spatial audio.',
    description: 'Experience pure acoustic clarity with ApexSound. Featuring custom 11mm beryllium drivers, hybrid active noise cancellation up to -40dB, and crystal-clear triple mic call quality with ENC noise reduction.',
    price: 79.99,
    compareAtPrice: 99.99,
    currency: 'USD',
    sku: 'EH-TECH-002',
    category: 'Technology Accessories',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 98,
    stock: 28,
    isBestSeller: true,
    isFeatured: true,
    badge: 'Best Seller',
    variantTypes: [
      { name: 'Color', options: ['Graphite Black', 'Ceramic White'] }
    ],
    variants: [
      { id: 'v4', name: 'Graphite Black', sku: 'EH-TECH-002-BLK', price: 79.99, stock: 18, options: { Color: 'Graphite Black' } },
      { id: 'v5', name: 'Ceramic White', sku: 'EH-TECH-002-WHT', price: 79.99, stock: 10, options: { Color: 'Ceramic White' } }
    ],
    features: [
      'Hybrid Active Noise Cancellation (-40dB)',
      '32-Hour Battery Life with Qi Wireless Charging Case',
      'IPX5 Sweat & Water Resistance rating',
      'Low Latency Gaming Mode (45ms)',
      'Touch Control for calls, tracks & volume'
    ],
    specifications: {
      'Bluetooth Version': '5.3',
      'Battery Life': '8h earbuds + 24h case',
      'Water Rating': 'IPX5',
      'Driver Size': '11mm Dynamic',
      'Charging Port': 'USB-C / Wireless Qi'
    },
    shippingInformation: 'Ships next business day. Express shipping available at checkout.',
    returnInformation: '30-day money-back guarantee with prepaid return labels.',
    seoTitle: 'ApexSound ANC True Wireless Earbuds | ELITEHIVE',
    seoDescription: 'High-performance hybrid active noise cancelling wireless earbuds with spatial audio and 32-hour battery life.',
    createdAt: '2026-01-12T10:00:00Z',
    updatedAt: '2026-02-03T10:00:00Z'
  },
  {
    id: 'prod-tech-03',
    slug: 'hivekey-ultra-slim-mechanical-keyboard',
    name: 'HiveKey Ultra-Slim Wireless Mechanical Keyboard',
    shortDescription: '75% layout low-profile tactile mechanical keyboard with RGB backlighting.',
    description: 'Precision typing engineered for creators. Features hot-swappable low-profile Gateron tactile switches, CNC aluminum top shell, and seamless Bluetooth 5.1 multi-device pairing for up to 3 devices simultaneously.',
    price: 89.99,
    compareAtPrice: 119.99,
    currency: 'USD',
    sku: 'EH-TECH-003',
    category: 'Technology Accessories',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.7,
    reviewCount: 64,
    stock: 19,
    isNewArrival: true,
    badge: 'New',
    features: [
      'Hot-Swappable Gateron Low-Profile Mechanical Switches',
      'Multi-Device Pairing (3x Bluetooth + 2.4GHz + USB-C)',
      'Per-Key RGB Lighting with 18 dynamic effects',
      'Mac & Windows Layout toggle switch included'
    ],
    specifications: {
      'Connectivity': 'Bluetooth 5.1, 2.4GHz Wireless, USB-C Wired',
      'Battery Capacity': '3000mAh (Up to 120 hours)',
      'Frame': 'Anodized Aluminum',
      'Keycaps': 'Double-Shot PBT'
    },
    shippingInformation: 'Standard 2-3 business days delivery.',
    returnInformation: '30-day return policy.',
    seoTitle: 'HiveKey Ultra-Slim Mechanical Keyboard | ELITEHIVE',
    seoDescription: 'Low-profile wireless mechanical keyboard engineered for ergonomic comfort and multi-device productivity.',
    createdAt: '2026-01-15T10:00:00Z',
    updatedAt: '2026-02-05T10:00:00Z'
  },
  {
    id: 'prod-tech-04',
    slug: 'hivevision-ultra-4k-usb-c-webcam',
    name: 'HiveVision Ultra 4K Pro Webcam with Dual Mic',
    shortDescription: 'Ultra HD 4K streaming webcam with auto-framing, HDR, and magnetic privacy cover.',
    description: 'Elevate your virtual meetings and livestreams. Features Sony STARVIS CMOS sensor for exceptional low-light clarity, AI auto-framing, dual noise-reducing stereo microphones, and 60fps 1080p performance.',
    price: 69.99,
    compareAtPrice: 89.99,
    currency: 'USD',
    sku: 'EH-TECH-004',
    category: 'Technology Accessories',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1588702547919-26089e690ecd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.6,
    reviewCount: 38,
    stock: 12,
    badge: '4K Ultra HD',
    features: [
      '4K UHD @ 30fps / 1080p @ 60fps recording',
      'Sony STARVIS Low-Light Sensor & HDR correction',
      'AI Smart Auto-Framing & Autofocus',
      'Dual Omni-directional ENC Microphones'
    ],
    specifications: {
      'Resolution': '3840 x 2160 pixels',
      'Field of View': '90° Adjustable',
      'Connection': 'USB-C / USB-A Plug & Play'
    },
    shippingInformation: 'Ships within 24 hours.',
    returnInformation: '30 days easy return.',
    seoTitle: 'HiveVision Ultra 4K Pro Webcam | ELITEHIVE',
    seoDescription: 'Professional 4K streaming webcam featuring AI auto-framing, low-light optimization, and noise-cancelling mics.',
    createdAt: '2026-01-18T10:00:00Z',
    updatedAt: '2026-02-05T10:00:00Z'
  },
  {
    id: 'prod-tech-05',
    slug: 'hiveflow-magsafe-portable-power-bank-10000mah',
    name: 'HiveFlow MagSafe Portable Power Bank 10000mAh',
    shortDescription: 'Ultra-compact 20W PD magnetic power bank with kickstand and digital LED status.',
    description: 'Never run out of battery on the go. The HiveFlow 10,000mAh portable power bank snaps directly onto MagSafe iPhones and provides up to 2.5 full charges. Built-in zinc alloy kickstand allows hands-free video viewing while charging.',
    price: 42.99,
    compareAtPrice: 54.99,
    currency: 'USD',
    sku: 'EH-TECH-005',
    category: 'Technology Accessories',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1609592424089-216e91f1a5b8?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewCount: 53,
    stock: 32,
    isNewArrival: true,
    badge: 'Fast Charge',
    features: [
      '10,000mAh High Capacity in a slim profile',
      'Strong 12N Magnetic Hold for seamless alignment',
      '20W USB-C Power Delivery Fast Output',
      'Foldable Zinc Alloy Viewing Kickstand'
    ],
    specifications: {
      'Capacity': '10000mAh / 37Wh',
      'Wireless Output': '15W Max',
      'USB-C Input/Output': '5V/3A, 9V/2.22A, 12V/1.67A',
      'Dimensions': '105 x 68 x 18 mm',
      'Weight': '210g'
    },
    shippingInformation: 'Ships standard delivery 2-4 days.',
    returnInformation: '30-day hassle-free money-back guarantee.',
    seoTitle: 'HiveFlow MagSafe Power Bank 10000mAh | ELITEHIVE',
    seoDescription: 'Compact magnetic wireless power bank with 10,000mAh capacity and built-in kickstand.',
    createdAt: '2026-01-22T10:00:00Z',
    updatedAt: '2026-02-06T10:00:00Z'
  },
  {
    id: 'prod-tech-06',
    slug: 'hivesound-studio-wireless-over-ear-headphones',
    name: 'HiveSound Studio Wireless ANC Over-Ear Headphones',
    shortDescription: 'Hi-Res certified active noise cancelling headphones with 50-hour playback.',
    description: 'Immerse yourself in rich, high-fidelity audio. HiveSound Studio combines custom 40mm silk-diaphragm drivers, adaptive active noise cancellation, ultra-soft memory foam earcups, and lossless Bluetooth wireless connectivity.',
    price: 129.99,
    compareAtPrice: 159.99,
    currency: 'USD',
    sku: 'EH-TECH-006',
    category: 'Technology Accessories',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 76,
    stock: 22,
    isFeatured: true,
    badge: 'Hi-Res Audio',
    features: [
      'Adaptive Hybrid ANC reduces ambient noise by 95%',
      '50-Hour Extended Battery Life (35 hours with ANC ON)',
      'Custom 40mm Silk Diaphragm Drivers',
      'Protein Leather Ear Cushioning for all-day comfort'
    ],
    specifications: {
      'Frequency Response': '20Hz - 40kHz',
      'Bluetooth Version': '5.2 with LDAC support',
      'Charging Time': '1.5 hours (5-min charge = 4 hours play)'
    },
    shippingInformation: 'Free Express Shipping included.',
    returnInformation: '30 days return guarantee.',
    seoTitle: 'HiveSound Studio Wireless ANC Headphones | ELITEHIVE',
    seoDescription: 'Premium wireless over-ear headphones with active noise cancellation and Hi-Res certified audio.',
    createdAt: '2026-01-25T10:00:00Z',
    updatedAt: '2026-02-07T10:00:00Z'
  },

  // EVERYDAY ESSENTIALS
  {
    id: 'prod-ess-01',
    slug: 'hivepack-minimalist-daily-commuter-backpack',
    name: 'HivePack Minimalist 20L Daily Commuter Backpack',
    shortDescription: 'Water-resistant structured laptop backpack with TSA quick-access compartment.',
    description: 'Designed for modern urban professionals and daily commuters. Crafted from recycled 900D weatherproof Cordura, featuring a dedicated suspended 16-inch laptop pocket, hidden luggage strap, and ergonomic air-mesh back padding.',
    price: 64.99,
    compareAtPrice: 84.99,
    currency: 'USD',
    sku: 'EH-ESS-001',
    category: 'Everyday Essentials',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 115,
    stock: 30,
    isFeatured: true,
    isBestSeller: true,
    badge: 'Top Rated',
    variantTypes: [
      { name: 'Color', options: ['Obsidian Black', 'Charcoal Gray', 'Olive Drab'] }
    ],
    variants: [
      { id: 'v6', name: 'Obsidian Black', sku: 'EH-ESS-001-BLK', price: 64.99, stock: 15, options: { Color: 'Obsidian Black' } },
      { id: 'v7', name: 'Charcoal Gray', sku: 'EH-ESS-001-GRY', price: 64.99, stock: 10, options: { Color: 'Charcoal Gray' } },
      { id: 'v8', name: 'Olive Drab', sku: 'EH-ESS-001-OLV', price: 64.99, stock: 5, options: { Color: 'Olive Drab' } }
    ],
    features: [
      'Waterproof 900D Ballistic Nylon Exterior & YKK Weatherproof Zippers',
      'Padded Suspended Sleeve fits up to 16-inch MacBook Pro',
      'Integrated hidden anti-theft back pocket for passport/wallet',
      'Luggage pass-through strap for travel convenience'
    ],
    specifications: {
      'Capacity': '20 Liters',
      'Dimensions': '45 x 30 x 15 cm',
      'Weight': '850g',
      'Material': '900D Recycled Cordura'
    },
    shippingInformation: 'Free Shipping on orders over $50.',
    returnInformation: '30-day money-back guarantee.',
    seoTitle: 'HivePack Minimalist Commuter Backpack | ELITEHIVE',
    seoDescription: 'Water-resistant urban commuter laptop backpack with ergonomic padding and TSA laptop compartment.',
    createdAt: '2026-01-05T10:00:00Z',
    updatedAt: '2026-02-01T10:00:00Z'
  },
  {
    id: 'prod-ess-02',
    slug: 'hivehydro-vacuum-insulated-thermal-flask',
    name: 'HiveHydro 32oz Triple-Insulated Stainless Water Bottle',
    shortDescription: 'Keeps drinks ice-cold for 24 hours or piping hot for 12 hours with leakproof lid.',
    description: 'Stay hydrated in style. HiveHydro is engineered with pro-grade 18/8 stainless steel, double-wall vacuum insulation, and a durable sweat-free powder coat finish. Comes with both straw lid and chug lid.',
    price: 29.99,
    compareAtPrice: 39.99,
    currency: 'USD',
    sku: 'EH-ESS-002',
    category: 'Everyday Essentials',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewCount: 82,
    stock: 50,
    badge: 'BPA Free',
    variantTypes: [
      { name: 'Color', options: ['Matte Black', 'Sage Green', 'Pacific Blue'] }
    ],
    variants: [
      { id: 'v9', name: 'Matte Black', sku: 'EH-ESS-002-BLK', price: 29.99, stock: 20, options: { Color: 'Matte Black' } },
      { id: 'v10', name: 'Sage Green', sku: 'EH-ESS-002-SGE', price: 29.99, stock: 15, options: { Color: 'Sage Green' } },
      { id: 'v11', name: 'Pacific Blue', sku: 'EH-ESS-002-BLU', price: 29.99, stock: 15, options: { Color: 'Pacific Blue' } }
    ],
    features: [
      'Double-Wall Vacuum Insulation (24h Cold / 12h Hot)',
      '18/8 Pro-Grade Stainless Steel construction',
      '100% Leakproof Dual Lids included (Straw + Chug)',
      'BPA-Free & Dishwasher Safe'
    ],
    specifications: {
      'Volume': '32 oz (946 ml)',
      'Mouth Diameter': '2.2 inches',
      'Coating': 'Textured Powder Coat'
    },
    shippingInformation: 'Ships same day if ordered before 2 PM.',
    returnInformation: '30-day hassle-free return policy.',
    seoTitle: 'HiveHydro 32oz Vacuum Thermal Flask | ELITEHIVE',
    seoDescription: 'Triple-insulated stainless steel water bottle keeping drinks ice cold for 24 hours.',
    createdAt: '2026-01-08T10:00:00Z',
    updatedAt: '2026-02-02T10:00:00Z'
  },
  {
    id: 'prod-ess-03',
    slug: 'hivedesk-ergonomic-leather-workspace-mat',
    name: 'HiveDesk Vegan Leather Dual-Sided Desk Pad',
    shortDescription: 'Large waterproof desk mat protecting your tabletop with smooth mouse tracking.',
    description: 'Refine your desk setup. Crafted from premium durable PU leather on one side and natural felt on the reverse. Water-repellent surface shields your desk from scratches, spills, and heat.',
    price: 24.99,
    compareAtPrice: 32.99,
    currency: 'USD',
    sku: 'EH-ESS-003',
    category: 'Everyday Essentials',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.7,
    reviewCount: 51,
    stock: 40,
    badge: 'Popular',
    features: [
      'Reversible Dual-Sided Design (PU Leather + Felt)',
      'Waterproof & Easy to Clean with damp cloth',
      'Ultra-smooth mouse tracking performance',
      'Protects desk against heat, scratches, and stains'
    ],
    specifications: {
      'Dimensions': '90 x 43 cm (35.4 x 17 inches)',
      'Thickness': '2.0 mm',
      'Material': 'Waterproof PU Leather'
    },
    shippingInformation: 'Standard shipping 2-4 days.',
    returnInformation: '30 days return.',
    seoTitle: 'HiveDesk Ergonomic Leather Workspace Mat | ELITEHIVE',
    seoDescription: 'Dual-sided vegan leather and felt desk organizer mat for smooth mouse movement and desk protection.',
    createdAt: '2026-01-14T10:00:00Z',
    updatedAt: '2026-02-04T10:00:00Z'
  },
  {
    id: 'prod-ess-04',
    slug: 'hiveorganize-waterproof-tech-travel-pouch',
    name: 'HiveOrganize Waterproof Tech & Cable Travel Pouch',
    shortDescription: 'Multi-compartment organizer case for chargers, cables, power banks, and memory cards.',
    description: 'Eliminate cable clutter forever. The HiveOrganize pouch features elastic loops, mesh zipper pockets, and customizable padded dividers to keep all your daily tech accessories neatly stored and protected.',
    price: 24.99,
    compareAtPrice: 34.99,
    currency: 'USD',
    sku: 'EH-ESS-004',
    category: 'Everyday Essentials',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1585336261026-8f5786372960?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewCount: 44,
    stock: 35,
    isNewArrival: true,
    badge: 'Top Organizer',
    features: [
      'Waterproof Jacquard Nylon shell with soft inner lining',
      '12 elastic cable loops & 6 mesh zipper pouches',
      'Customizable Velcro padded divider sections',
      'Heavy-duty YKK dual zippers with wrist strap'
    ],
    specifications: {
      'Dimensions': '24 x 18 x 7 cm',
      'Weight': '220g',
      'Material': '900D Waterproof Nylon'
    },
    shippingInformation: 'Ships in 24 hours.',
    returnInformation: '30-day money-back guarantee.',
    seoTitle: 'HiveOrganize Tech & Cable Travel Pouch | ELITEHIVE',
    seoDescription: 'Compact waterproof tech accessories organizer case for cables, chargers, and gadgets.',
    createdAt: '2026-01-20T10:00:00Z',
    updatedAt: '2026-02-05T10:00:00Z'
  },
  {
    id: 'prod-ess-05',
    slug: 'hivewrite-precision-aluminum-gel-pen-set',
    name: 'HiveWrite Precision Aluminum Executive Gel Pen Set',
    shortDescription: 'Weighted aircraft-grade aluminum gel pen set with German smooth ink refills.',
    description: 'Experience effortless handwriting precision. CNC-machined from solid aluminum with knurled ergonomic grip, precision brass weight distribution, and smooth 0.5mm quick-dry gel ink.',
    price: 29.99,
    compareAtPrice: 39.99,
    currency: 'USD',
    sku: 'EH-ESS-005',
    category: 'Everyday Essentials',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1569388330292-79cc1ec67270?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.7,
    reviewCount: 29,
    stock: 25,
    badge: 'Gift Box',
    features: [
      'Solid CNC Aircraft Aluminum construction',
      'Includes 2x Pens + 4x German Gel Refills (Black)',
      'Smooth bolt-action retraction mechanism',
      'Includes magnetic luxury presentation gift box'
    ],
    specifications: {
      'Pen Length': '142 mm',
      'Pen Diameter': '10.5 mm',
      'Weight': '42g per pen'
    },
    shippingInformation: 'Ships next business day.',
    returnInformation: '30 days return.',
    seoTitle: 'HiveWrite Executive Aluminum Gel Pen Set | ELITEHIVE',
    seoDescription: 'Precision weighted aluminum executive gel pen set with German archival ink refills.',
    createdAt: '2026-01-24T10:00:00Z',
    updatedAt: '2026-02-06T10:00:00Z'
  },

  // HOME & LIFESTYLE
  {
    id: 'prod-home-01',
    slug: 'hivearoma-ceramic-ultrasonic-essential-oil-diffuser',
    name: 'HiveAroma Handcrafted Ceramic Essential Oil Diffuser',
    shortDescription: 'Aesthetic ceramic stone ultrasonic aroma diffuser with warm ambient LED glow.',
    description: 'Transform your living space into a serene sanctuary. Crafted from textured matte ceramic, this ultrasonic diffuser humidifies the air and disperses essential oils up to 500 sq ft without heat.',
    price: 44.99,
    compareAtPrice: 59.99,
    currency: 'USD',
    sku: 'EH-HOME-001',
    category: 'Home & Lifestyle',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewCount: 76,
    stock: 22,
    isFeatured: true,
    badge: 'Aesthetic Choice',
    features: [
      'Handcrafted Matte Porcelain Ceramic cover',
      'Ultrasonic whisper-quiet mist technology (<20dB)',
      'Warm Candlelight Ambient LED feature',
      'Auto-Safety shutoff when water reservoir is empty'
    ],
    specifications: {
      'Water Capacity': '200 ml',
      'Run Time': '8 Hours continuous / 16 Hours intermittent',
      'Coverage': 'Up to 500 sq. ft.'
    },
    shippingInformation: 'Standard 2-3 days shipping.',
    returnInformation: '30-day money-back guarantee.',
    seoTitle: 'HiveAroma Ceramic Essential Oil Diffuser | ELITEHIVE',
    seoDescription: 'Handcrafted matte ceramic ultrasonic oil diffuser with candle LED glow for wellness spaces.',
    createdAt: '2026-01-11T10:00:00Z',
    updatedAt: '2026-02-02T10:00:00Z'
  },
  {
    id: 'prod-home-02',
    slug: 'hivelumina-smart-ambient-led-desk-lamp',
    name: 'HiveLumina Architectural LED Desk Lamp with Wireless Charging',
    shortDescription: 'Dimmable color-temperature desk lamp with built-in Qi wireless phone charger.',
    description: 'Ideal lighting for reading, working, or evening relaxation. HiveLumina offers 5 color temperature modes, 10 brightness levels, eye-caring flicker-free LEDs, and a fast 10W wireless charging base.',
    price: 54.99,
    compareAtPrice: 74.99,
    currency: 'USD',
    sku: 'EH-HOME-002',
    category: 'Home & Lifestyle',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.7,
    reviewCount: 49,
    stock: 16,
    badge: 'Eye-Caring',
    features: [
      '5 Color Modes (2700K - 6500K) & 10 Brightness Levels',
      'Built-in 10W Fast Qi Wireless Charging pad',
      'Multi-Axis Foldable Aluminum Arm design',
      'Auto Shut-Off 45-minute sleep timer'
    ],
    specifications: {
      'Max Output': '12W Lamp + 10W Wireless Charger',
      'Luminous Flux': '800 Lumens',
      'CRI': '> 90 Ra'
    },
    shippingInformation: 'Ships next business day.',
    returnInformation: '30-day money-back return.',
    seoTitle: 'HiveLumina LED Desk Lamp with Qi Charger | ELITEHIVE',
    seoDescription: 'Flicker-free dimmable architectural LED desk lamp featuring wireless phone charging base.',
    createdAt: '2026-01-16T10:00:00Z',
    updatedAt: '2026-02-04T10:00:00Z'
  },
  {
    id: 'prod-home-03',
    slug: 'hivepure-true-hepa-compact-air-purifier',
    name: 'HivePure True HEPA Compact Room Air Purifier',
    shortDescription: '3-stage H13 HEPA filtration removing 99.97% of airborne dust, pollen, and odor.',
    description: 'Breathe cleaner air in your bedroom or home office. HivePure filters dust, pet dander, pollen, smoke, and VOCs using a medical-grade H13 True HEPA filter with 360-degree air intake.',
    price: 79.99,
    compareAtPrice: 109.99,
    currency: 'USD',
    sku: 'EH-HOME-003',
    category: 'Home & Lifestyle',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 68,
    stock: 20,
    isBestSeller: true,
    badge: 'H13 HEPA',
    features: [
      '3-Stage Filtration (Pre-Filter + H13 True HEPA + Activated Carbon)',
      'CADR 150m³/h suitable for rooms up to 300 sq. ft.',
      'Sleep Mode operation at quiet 22dB',
      'Essential oil aromatherapy slot included'
    ],
    specifications: {
      'Coverage': '300 sq. ft. room in 18 minutes',
      'Filter Lifespan': '6-8 months',
      'Dimensions': '20 x 20 x 32 cm'
    },
    shippingInformation: 'Free Shipping within 2-3 business days.',
    returnInformation: '30-day trial period with free returns.',
    seoTitle: 'HivePure H13 HEPA Room Air Purifier | ELITEHIVE',
    seoDescription: '3-stage medical grade H13 True HEPA air purifier for home and bedroom air purification.',
    createdAt: '2026-01-19T10:00:00Z',
    updatedAt: '2026-02-05T10:00:00Z'
  },
  {
    id: 'prod-home-04',
    slug: 'hivebarista-precision-conical-burr-coffee-grinder',
    name: 'HiveBarista Precision Conical Burr Coffee Grinder',
    shortDescription: '48 precise grind settings with stainless steel conical burrs for espresso to french press.',
    description: 'Unlock peak flavor from your coffee beans. The HiveBarista features commercial-grade 40mm stainless steel conical burrs, low RPM motor to prevent heat buildup, and digital timer dosing control.',
    price: 89.99,
    compareAtPrice: 119.99,
    currency: 'USD',
    sku: 'EH-HOME-004',
    category: 'Home & Lifestyle',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1517668808822-9e428824603b?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewCount: 61,
    stock: 18,
    isBestSeller: true,
    badge: '48 Settings',
    features: [
      '40mm Commercial Stainless Steel Conical Burrs',
      '48 Precise Macro & Micro Grind Settings',
      'Anti-Static Technology prevents coffee ground mess',
      'Digital Cup & Second Dosing Timer'
    ],
    specifications: {
      'Bean Hopper Capacity': '275g',
      'Grind Chamber': '100g with lid',
      'Power': '150W DC Motor'
    },
    shippingInformation: 'Free Standard Shipping.',
    returnInformation: '30-day money-back return policy.',
    seoTitle: 'HiveBarista Precision Conical Burr Grinder | ELITEHIVE',
    seoDescription: 'Precision electric coffee grinder with 48 micro-adjust settings for espresso, drip, and pour-over.',
    createdAt: '2026-01-21T10:00:00Z',
    updatedAt: '2026-02-06T10:00:00Z'
  },
  {
    id: 'prod-home-05',
    slug: 'hivechill-handcrafted-natural-marble-coasters',
    name: 'HiveChill Handcrafted Natural Marble Coasters (Set of 6)',
    shortDescription: 'Heavy natural Carrara marble coasters with soft cork undersides and gold rim accents.',
    description: 'Elevate your coffee table aesthetic. Hand-carved from genuine white Carrara marble with brass inlay detail. Naturally absorbent stone prevents moisture rings on wood furniture.',
    price: 22.50,
    compareAtPrice: 30.00,
    currency: 'USD',
    sku: 'EH-HOME-005',
    category: 'Home & Lifestyle',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 33,
    stock: 40,
    badge: 'Handmade',
    features: [
      '100% Genuine Natural Carrara Marble',
      'Non-Scratch Cork Bottom Shield on all pieces',
      'Set of 6 Coasters + Custom Holder included',
      'Brass Metallic Edge detailing'
    ],
    specifications: {
      'Diameter': '10 cm (4 inches)',
      'Thickness': '1.0 cm',
      'Weight': '1.2 kg per set'
    },
    shippingInformation: 'Ships in 1 business day.',
    returnInformation: '30-day return policy.',
    seoTitle: 'HiveChill Marble Beverage Coasters Set | ELITEHIVE',
    seoDescription: 'Handcrafted genuine white marble coasters set with brass trim and non-scratch cork backing.',
    createdAt: '2026-01-26T10:00:00Z',
    updatedAt: '2026-02-07T10:00:00Z'
  },

  // TRAVEL
  {
    id: 'prod-trv-01',
    slug: 'hivecarry-flight-approved-carry-on-suitcase',
    name: 'HiveCarry 21-Inch Polycarbonate Expandable Carry-On',
    shortDescription: 'Unbreakable German polycarbonate hardshell carry-on with front laptop sleeve.',
    description: 'Redefining travel efficiency. Constructed from ultra-light German Makrolon polycarbonate, featuring a TSA-approved front pocket for instant laptop removal, Japanese Hinomoto 360-degree whisper spinner wheels, and an integrated USB power port.',
    price: 149.99,
    compareAtPrice: 199.99,
    currency: 'USD',
    sku: 'EH-TRV-001',
    category: 'Travel',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1565026057447-b88e3f29042b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1581553680321-4fffae59febd?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 112,
    stock: 15,
    isFeatured: true,
    isBestSeller: true,
    badge: 'Save $50',
    variantTypes: [
      { name: 'Color', options: ['Matte Stealth Black', 'Gunmetal Gray', 'Cream White'] }
    ],
    variants: [
      { id: 'v12', name: 'Matte Stealth Black', sku: 'EH-TRV-001-BLK', price: 149.99, compareAtPrice: 199.99, stock: 8, options: { Color: 'Matte Stealth Black' } },
      { id: 'v13', name: 'Gunmetal Gray', sku: 'EH-TRV-001-GRY', price: 149.99, compareAtPrice: 199.99, stock: 4, options: { Color: 'Gunmetal Gray' } },
      { id: 'v14', name: 'Cream White', sku: 'EH-TRV-001-WHT', price: 149.99, compareAtPrice: 199.99, stock: 3, options: { Color: 'Cream White' } }
    ],
    features: [
      'Front Quick-Access Compartment fits up to 15.6" Laptop',
      'Japanese Hinomoto Silent-Run 360° Dual Spinner Wheels',
      'TSA-Accepted Combination Lock with dual latching',
      'Unbreakable 100% German Bayer Polycarbonate Hardshell'
    ],
    specifications: {
      'Dimensions': '55 x 36 x 23 cm (Flight Approved)',
      'Weight': '3.2 kg',
      'Volume': '38L (Expandable to 43L)'
    },
    shippingInformation: 'Free Expedited Shipping included.',
    returnInformation: '100-day risk-free travel trial & lifetime warranty.',
    seoTitle: 'HiveCarry 21-Inch Expandable Carry-On | ELITEHIVE',
    seoDescription: 'Polycarbonate hardshell carry-on luggage with front laptop sleeve and Japanese Hinomoto spinner wheels.',
    createdAt: '2026-01-02T10:00:00Z',
    updatedAt: '2026-02-01T10:00:00Z'
  },
  {
    id: 'prod-trv-02',
    slug: 'hiverest-ergonomic-memory-foam-neck-pillow',
    name: 'HiveRest Ergonomic 360° Memory Foam Travel Pillow',
    shortDescription: 'Orthopedic chin support memory foam pillow with breathable bamboo cover.',
    description: 'Arrive rested at your destination. Designed by orthopedic specialists, HiveRest prevents head-nodding with 360-degree neck support and raised side lobes. Folds down to 50% size into included travel pouch.',
    price: 34.99,
    compareAtPrice: 44.99,
    currency: 'USD',
    sku: 'EH-TRV-002',
    category: 'Travel',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1520116468816-95b69f847357?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewCount: 57,
    stock: 30,
    badge: 'Must Have',
    features: [
      'High-Density Orthopedic Memory Foam core',
      '360-Degree Chin & Lateral Head support',
      'Machine Washable Cooling Bamboo Cover',
      'Compresses into 50% compact travel carry bag'
    ],
    specifications: {
      'Weight': '310g',
      'Cover Material': '60% Bamboo Rayon, 40% Cotton',
      'Includes': 'Pillow, Travel Bag, Memory Earplugs'
    },
    shippingInformation: 'Ships in 1 business day.',
    returnInformation: '30-day money-back return.',
    seoTitle: 'HiveRest Ergonomic Memory Foam Pillow | ELITEHIVE',
    seoDescription: '360-degree ergonomic memory foam travel pillow with washable bamboo cover and compression bag.',
    createdAt: '2026-01-09T10:00:00Z',
    updatedAt: '2026-02-03T10:00:00Z'
  },
  {
    id: 'prod-trv-03',
    slug: 'hivepack-compression-packing-cubes-set',
    name: 'HivePack Ultra-Light Compression Packing Cubes (Set of 5)',
    shortDescription: 'Save 40% suitcase space with heavy-duty dual zipper compression cubes.',
    description: 'Master the art of organized packing. Made from tear-resistant ripstop nylon, these compression cubes condense clothes by 40% while preventing wrinkles during flights.',
    price: 38.99,
    compareAtPrice: 49.99,
    currency: 'USD',
    sku: 'EH-TRV-003',
    category: 'Travel',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1581553680321-4fffae59febd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1565026057447-b88e3f29042b?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 94,
    stock: 25,
    isBestSeller: true,
    badge: 'Compress 40%',
    features: [
      'Dual-Zipper Compression technology removes excess air',
      'Water-Resistant 210D Ripstop Nylon material',
      'Set includes Extra Large, Large, Medium, Small & Shoe Bag',
      'Breathable mesh top window for quick identification'
    ],
    specifications: {
      'Sizes': 'XL (40x30cm), L (35x25cm), M (30x20cm), S (25x18cm)',
      'Total Set Weight': '380g'
    },
    shippingInformation: 'Standard 2-3 business days.',
    returnInformation: '30 days easy return.',
    seoTitle: 'HivePack Compression Packing Cubes Set | ELITEHIVE',
    seoDescription: 'Ultra-light ripstop nylon packing compression cubes that save 40% suitcase space.',
    createdAt: '2026-01-13T10:00:00Z',
    updatedAt: '2026-02-04T10:00:00Z'
  },
  {
    id: 'prod-trv-04',
    slug: 'hivepassport-rfid-blocking-leather-travel-organizer',
    name: 'HivePassport RFID Blocking Leather Travel Organizer',
    shortDescription: 'Top-grain leather travel wallet with room for 4 passports, cards, cash, and pen.',
    description: 'Travel securely with all your travel documents in one place. Engineered with militarized RFID-blocking lining to safeguard electronic credit card and passport data against digital theft.',
    price: 34.99,
    compareAtPrice: 45.00,
    currency: 'USD',
    sku: 'EH-TRV-004',
    category: 'Travel',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewCount: 39,
    stock: 28,
    isNewArrival: true,
    badge: 'RFID Protected',
    features: [
      '100% Genuine Top-Grain Cowhide Leather',
      'Full RFID-Blocking Shield (13.56 MHz frequency)',
      'Holds up to 4 Passports, 8 Credit Cards, Tickets & SIM Cards',
      'Includes removable wrist strap & micro travel pen holder'
    ],
    specifications: {
      'Dimensions': '23 x 12 x 2.5 cm',
      'Weight': '190g'
    },
    shippingInformation: 'Ships in 1 business day.',
    returnInformation: '30-day money-back return.',
    seoTitle: 'HivePassport RFID Blocking Travel Wallet | ELITEHIVE',
    seoDescription: 'Genuine leather RFID-blocking travel wallet organizer for passports, cards, and boarding passes.',
    createdAt: '2026-01-23T10:00:00Z',
    updatedAt: '2026-02-06T10:00:00Z'
  },

  // PERSONAL ACCESSORIES
  {
    id: 'prod-acc-01',
    slug: 'hivechronos-minimalist-chronograph-watch',
    name: 'HiveChronos Sapphire Glass Minimalist Watch',
    shortDescription: 'Japanese quartz movement watch with scratch-proof sapphire crystal & Italian leather strap.',
    description: 'Timeless luxury designed for everyday elegance. Features ultra-slim 7.5mm 316L surgical stainless steel case, genuine scratch-proof sapphire glass lens, and quick-release Italian leather strap.',
    price: 119.99,
    compareAtPrice: 159.99,
    currency: 'USD',
    sku: 'EH-ACC-001',
    category: 'Personal Accessories',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 78,
    stock: 18,
    isFeatured: true,
    badge: 'Sapphire Crystal',
    variantTypes: [
      { name: 'Dial Color', options: ['Matte Black Dial', 'Sunburst Silver Dial'] }
    ],
    variants: [
      { id: 'v15', name: 'Matte Black Dial', sku: 'EH-ACC-001-BLK', price: 119.99, compareAtPrice: 159.99, stock: 10, options: { 'Dial Color': 'Matte Black Dial' } },
      { id: 'v16', name: 'Sunburst Silver Dial', sku: 'EH-ACC-001-SLV', price: 119.99, compareAtPrice: 159.99, stock: 8, options: { 'Dial Color': 'Sunburst Silver Dial' } }
    ],
    features: [
      'Scratch-Resistant Genuine Sapphire Crystal Glass lens',
      'Precision Japanese Miyota Quartz Movement',
      '316L Surgical Stainless Steel ultra-thin case',
      '50M Water Resistance rating (5 ATM)'
    ],
    specifications: {
      'Case Diameter': '40 mm',
      'Case Thickness': '7.5 mm',
      'Strap Width': '20 mm Quick-Release'
    },
    shippingInformation: 'Free Express Shipping & Luxury Gift Box included.',
    returnInformation: '30-day trial with 2-year manufacturer warranty.',
    seoTitle: 'HiveChronos Sapphire Glass Minimalist Watch | ELITEHIVE',
    seoDescription: 'Ultra-thin minimalist quartz watch with genuine sapphire crystal glass and Italian leather band.',
    createdAt: '2026-01-07T10:00:00Z',
    updatedAt: '2026-02-02T10:00:00Z'
  },
  {
    id: 'prod-acc-02',
    slug: 'hd-polarized-acetate-classic-sunglasses',
    name: 'HD Polarized Italian Acetate Classic Sunglasses',
    shortDescription: 'Hand-crafted acetate frame with UV400 TAC polarized anti-glare lenses.',
    description: 'Protect your eyes with style. Engineered with 9-layer TAC polarized lenses that eliminate 99.9% of reflective glare while maintaining crisp color contrast.',
    price: 45.00,
    compareAtPrice: 60.00,
    currency: 'USD',
    sku: 'EH-ACC-002',
    category: 'Personal Accessories',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewCount: 88,
    stock: 25,
    isNewArrival: true,
    badge: 'UV400 Shield',
    features: [
      'Italian Cellulose Acetate frame with internal wire core',
      'HD TAC 100% UV400 Protection Lenses',
      'German OBE smooth 5-barrel stainless steel hinges',
      'Includes hard protective case and microfiber cloth'
    ],
    specifications: {
      'Lens Width': '52mm',
      'Bridge Width': '20mm',
      'Temple Length': '145mm',
      'Frame Material': 'Italian Mazzucchelli Acetate'
    },
    shippingInformation: 'Standard 2-3 business days.',
    returnInformation: '30 days returns.',
    seoTitle: 'HD Polarized Italian Acetate Sunglasses | ELITEHIVE',
    seoDescription: 'Handcrafted Italian acetate polarized sunglasses with 100% UV400 protection.',
    createdAt: '2026-01-17T10:00:00Z',
    updatedAt: '2026-02-10T10:00:00Z'
  },
  {
    id: 'prod-acc-03',
    slug: 'waterproof-canvas-leather-toiletry-wash-bag',
    name: 'Waterproof Canvas & Leather Toiletry Wash Bag',
    shortDescription: 'Spacious dopp kit with waterproof lining and heavy-duty brass zippers.',
    description: 'Organize grooming supplies for travel or daily use. Crafted from 16oz waxed heavy canvas and top-grain leather with spill-proof interior lining.',
    price: 28.99,
    compareAtPrice: 38.00,
    currency: 'USD',
    sku: 'EH-ACC-003',
    category: 'Personal Accessories',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1585336261026-8f5786372960?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.7,
    reviewCount: 47,
    stock: 35,
    features: [
      'Waxed 16oz cotton canvas & genuine cowhide leather trim',
      'Waterproof nylon interior easy to wipe clean',
      'Wide wire-framed doctor bag opening for clear visibility',
      'Side zippered pocket for razor or toothbrush storage'
    ],
    specifications: {
      'Dimensions': '25 x 13 x 14 cm',
      'Weight': '280g',
      'Zipper': 'Antiqued Heavy Brass'
    },
    shippingInformation: 'Ships within 24 hours.',
    returnInformation: '30 day easy return.',
    seoTitle: 'Waterproof Canvas & Leather Toiletry Wash Bag | ELITEHIVE',
    seoDescription: 'Durable waxed canvas dopp kit with waterproof interior and brass zippers for travel grooming.',
    createdAt: '2026-01-19T10:00:00Z',
    updatedAt: '2026-02-10T10:00:00Z'
  },
  {
    id: 'prod-acc-04',
    slug: 'hiveloop-italian-leather-apple-watch-strap',
    name: 'HiveLoop Full-Grain Italian Leather Watch Band',
    shortDescription: 'Hand-stitched full-grain Tuscan leather replacement strap with brushed stainless buckle.',
    description: 'Give your smartwatch or traditional watch an instant elevated aesthetic. Crafted from vegetal-tanned Italian Tuscan leather that develops a rich, unique patina over time.',
    price: 39.99,
    compareAtPrice: 49.99,
    currency: 'USD',
    sku: 'EH-ACC-004',
    category: 'Personal Accessories',
    brand: 'ELITEHIVE',
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 52,
    stock: 30,
    badge: 'Genuine Leather',
    features: [
      'Vegetal Tanned Full-Grain Tuscan Leather',
      'Quick-Release Stainless Steel Pins (20mm / 22mm / Apple Watch adapters)',
      'Brushed 316L Stainless Steel Hardware',
      'Hand-stitched wax thread reinforcement'
    ],
    specifications: {
      'Strap Width': 'Available in 20mm, 22mm & Apple Watch 42/44/45/49mm',
      'Wrist Fit': '155mm - 210mm'
    },
    shippingInformation: 'Ships next business day.',
    returnInformation: '30-day money-back guarantee.',
    seoTitle: 'HiveLoop Full-Grain Italian Leather Watch Band | ELITEHIVE',
    seoDescription: 'Hand-stitched full-grain Italian leather watch strap with quick-release pins and stainless buckle.',
    createdAt: '2026-01-27T10:00:00Z',
    updatedAt: '2026-02-08T10:00:00Z'
  }
];

export const INITIAL_REVIEWS: ProductReview[] = [
  {
    id: 'rev-101',
    productId: 'prod-tech-01',
    authorName: 'Marcus Vance',
    rating: 5,
    date: '2026-02-01',
    title: 'Cleanest desk upgrade I have bought this year',
    comment: 'The aluminum weight feels incredibly premium. My iPhone 15 Pro snaps on firmly and charges fast without overheating. Excellent product!',
    verifiedPurchase: true,
    helpfulCount: 24
  },
  {
    id: 'rev-102',
    productId: 'prod-tech-01',
    authorName: 'Elena Rostova',
    rating: 5,
    date: '2026-01-28',
    title: 'Solid build quality and great nightstand aesthetic',
    comment: 'Replaced 3 separate cables on my nightstand with just this one dock. Heavy base means it stays put when removing the phone.',
    verifiedPurchase: true,
    helpfulCount: 18
  },
  {
    id: 'rev-103',
    productId: 'prod-tech-02',
    authorName: 'David K.',
    rating: 5,
    date: '2026-02-04',
    title: 'ANC rivals earbuds twice the price',
    comment: 'I take the subway daily in NYC and these completely cut out the screeching train noise. Battery life lasts me almost the whole week.',
    verifiedPurchase: true,
    helpfulCount: 31
  },
  {
    id: 'rev-104',
    productId: 'prod-ess-01',
    authorName: 'Sarah Jenkins',
    rating: 5,
    date: '2026-01-22',
    title: 'The perfect daily commute & flight backpack',
    comment: 'Packed for a 3-day business trip using only this backpack. Fits comfortably under airplane seats and the laptop sleeve padding is top notch.',
    verifiedPurchase: true,
    helpfulCount: 42
  },
  {
    id: 'rev-105',
    productId: 'prod-trv-01',
    authorName: 'Robert Sterling',
    rating: 5,
    date: '2026-01-30',
    title: 'Front laptop pocket is a game changer at TSA',
    comment: 'No more unzipping my whole suitcase at security checkpoints. The wheels roll silently on terminal floors. Highly recommend!',
    verifiedPurchase: true,
    helpfulCount: 19
  }
];

export const INITIAL_COUPONS = [
  {
    code: 'WELCOME10',
    discountType: 'percentage' as const,
    discountValue: 10,
    minOrderValue: 30,
    description: 'Get 10% off your first order on ELITEHIVE STORE'
  },
  {
    code: 'SAVE15',
    discountType: 'percentage' as const,
    discountValue: 15,
    minOrderValue: 75,
    description: 'Save 15% on orders over $75'
  },
  {
    code: 'FREESHIP',
    discountType: 'fixed' as const,
    discountValue: 5.99,
    minOrderValue: 0,
    description: 'Free Shipping discount applied'
  }
];
