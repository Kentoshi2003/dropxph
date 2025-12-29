import { Vendor, Product, Order, Review, Category, Wallet, Dispute, SupportTicket, User } from '@/types';

// Mock Categories
export const categories: Category[] = [
  {
    id: '1',
    name: 'Electronics',
    slug: 'electronics',
    icon: '📱',
    productCount: 156,
    banner: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1200&h=300&fit=crop',
    description: 'Latest gadgets and tech accessories from top brands.'
  },
  {
    id: '2',
    name: 'Fashion',
    slug: 'fashion',
    icon: '👗',
    productCount: 234,
    banner: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&h=300&fit=crop',
    description: 'Trendy clothing and accessories for every style.'
  },
  {
    id: '3',
    name: 'Home & Living',
    slug: 'home-living',
    icon: '🏠',
    productCount: 189,
    banner: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=1200&h=300&fit=crop',
    description: 'Transform your space with unique home decor.'
  },
  {
    id: '4',
    name: 'Beauty',
    slug: 'beauty',
    icon: '💄',
    productCount: 145,
    banner: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200&h=300&fit=crop',
    description: 'Skincare and beauty essentials.'
  },
  { id: '5', name: 'Sports', slug: 'sports', icon: '⚽', productCount: 98 },
  { id: '6', name: 'Toys & Games', slug: 'toys-games', icon: '🎮', productCount: 76 },
  { id: '7', name: 'Automotive', slug: 'automotive', icon: '🚗', productCount: 54 },
  { id: '8', name: 'Gadgets', slug: 'gadgets', icon: '🔧', productCount: 123 },
];

// Mock Vendors
export const vendors: Vendor[] = [
  {
    id: 'v1',
    name: 'TechHub Philippines',
    slug: 'techhub-ph',
    logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=200&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1200&h=400&fit=crop',
    description: 'Your one-stop shop for the latest gadgets and electronics. Quality products at competitive prices.',
    rating: 4.8,
    totalSales: 2543,
    totalProducts: 156,
    isVerified: true,
    isActive: true,
    vacationMode: false,
    joinedDate: '2023-01-15',
    categories: ['Electronics', 'Gadgets'],
    location: 'Manila, Philippines',
  },
  {
    id: 'v2',
    name: 'Fashion Forward',
    slug: 'fashion-forward',
    logo: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&h=200&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=400&fit=crop',
    description: 'Trendy fashion pieces for the modern Filipino. From casual wear to formal attire.',
    rating: 4.6,
    totalSales: 1876,
    totalProducts: 234,
    isVerified: true,
    isActive: true,
    vacationMode: false,
    joinedDate: '2023-03-20',
    categories: ['Fashion', 'Beauty'],
    location: 'Cebu City, Philippines',
  },
  {
    id: 'v3',
    name: 'HomeStyle PH',
    slug: 'homestyle-ph',
    logo: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=400&fit=crop',
    description: 'Transform your living space with our curated home decor and furniture collection.',
    rating: 4.9,
    totalSales: 987,
    totalProducts: 89,
    isVerified: true,
    isActive: true,
    vacationMode: false,
    joinedDate: '2023-05-10',
    categories: ['Home & Living'],
    location: 'Davao City, Philippines',
  },
  {
    id: 'v4',
    name: 'Beauty Bliss',
    slug: 'beauty-bliss',
    logo: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&h=200&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200&h=400&fit=crop',
    description: 'Premium beauty and skincare products from trusted brands worldwide.',
    rating: 4.7,
    totalSales: 1234,
    totalProducts: 145,
    isVerified: false,
    isActive: true,
    vacationMode: false,
    joinedDate: '2023-07-01',
    categories: ['Beauty', 'Fashion'],
    location: 'Quezon City, Philippines',
  },
  {
    id: 'v5',
    name: 'Sports Central',
    slug: 'sports-central',
    logo: 'https://images.unsplash.com/photo-1461896836934- voices-8abb71f?w=200&h=200&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1200&h=400&fit=crop',
    description: 'Get fit with our sports equipment and activewear collection.',
    rating: 4.5,
    totalSales: 654,
    totalProducts: 98,
    isVerified: true,
    isActive: true,
    vacationMode: true,
    joinedDate: '2023-08-15',
    categories: ['Sports'],
    location: 'Makati, Philippines',
  },
];

// Mock Products
export const products: Product[] = [
  {
    id: 'p1',
    vendorId: 'v1',
    name: 'Wireless Bluetooth Earbuds Pro',
    slug: 'wireless-bluetooth-earbuds-pro',
    description: 'Premium wireless earbuds with active noise cancellation, 24-hour battery life, and crystal-clear audio quality.',
    price: 2499,
    compareAtPrice: 3499,
    brand: 'SoundCore',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1598331668826-20cecc596b86?w=600&h=600&fit=crop',
    ],
    category: 'Electronics',
    tags: ['wireless', 'bluetooth', 'earbuds', 'audio'],
    stock: 150,
    rating: 4.8,
    reviewCount: 234,
    isActive: true,
    createdAt: '2024-01-15',
  },
  {
    id: 'p2',
    vendorId: 'v1',
    name: 'Smart Watch Series X',
    slug: 'smart-watch-series-x',
    description: 'Advanced smartwatch with health monitoring, GPS tracking, and seamless smartphone integration.',
    price: 4999,
    compareAtPrice: 6999,
    brand: 'Apex',
    images: [
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&h=600&fit=crop',
    ],
    category: 'Electronics',
    tags: ['smartwatch', 'fitness', 'wearable'],
    stock: 75,
    rating: 4.6,
    reviewCount: 156,
    isActive: true,
    createdAt: '2024-01-20',
  },
  {
    id: 'p3',
    vendorId: 'v2',
    name: 'Korean Style Oversized Hoodie',
    slug: 'korean-style-oversized-hoodie',
    description: 'Comfortable and trendy oversized hoodie perfect for casual outings. Available in multiple colors.',
    price: 899,
    compareAtPrice: 1299,
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=600&fit=crop',
    ],
    category: 'Fashion',
    tags: ['hoodie', 'streetwear', 'korean'],
    stock: 200,
    rating: 4.7,
    reviewCount: 89,
    isActive: true,
    variants: [
      { id: 'v1', name: 'Color', options: ['Black', 'White', 'Gray', 'Navy'], priceModifier: 0, stock: 50 },
      { id: 'v2', name: 'Size', options: ['S', 'M', 'L', 'XL'], priceModifier: 0, stock: 50 },
    ],
    createdAt: '2024-02-01',
  },
  {
    id: 'p4',
    vendorId: 'v2',
    name: 'Designer Canvas Sneakers',
    slug: 'designer-canvas-sneakers',
    description: 'Stylish canvas sneakers with premium comfort. Perfect for everyday wear.',
    price: 1599,
    compareAtPrice: 2199,
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=600&fit=crop',
    ],
    category: 'Fashion',
    tags: ['sneakers', 'shoes', 'casual'],
    stock: 120,
    rating: 4.5,
    reviewCount: 67,
    isActive: true,
    createdAt: '2024-02-05',
  },
  {
    id: 'p5',
    vendorId: 'v3',
    name: 'Minimalist Desk Lamp',
    slug: 'minimalist-desk-lamp',
    description: 'Modern LED desk lamp with adjustable brightness and color temperature. USB powered.',
    price: 799,
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&h=600&fit=crop',
    ],
    category: 'Home & Living',
    tags: ['lamp', 'desk', 'LED', 'minimalist'],
    stock: 85,
    rating: 4.9,
    reviewCount: 45,
    isActive: true,
    createdAt: '2024-02-10',
  },
  {
    id: 'p6',
    vendorId: 'v3',
    name: 'Bohemian Throw Pillow Set',
    slug: 'bohemian-throw-pillow-set',
    description: 'Set of 4 decorative throw pillows with bohemian patterns. Includes pillow inserts.',
    price: 1299,
    compareAtPrice: 1799,
    images: [
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&h=600&fit=crop',
    ],
    category: 'Home & Living',
    tags: ['pillows', 'decor', 'bohemian'],
    stock: 60,
    rating: 4.8,
    reviewCount: 32,
    isActive: true,
    createdAt: '2024-02-15',
  },
  {
    id: 'p7',
    vendorId: 'v4',
    name: 'Korean Skincare Set',
    slug: 'korean-skincare-set',
    description: 'Complete 10-step Korean skincare routine set. Includes cleanser, toner, serum, and more.',
    price: 2999,
    compareAtPrice: 4499,
    images: [
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=600&fit=crop',
    ],
    category: 'Beauty',
    tags: ['skincare', 'korean', 'beauty', 'set'],
    stock: 45,
    rating: 4.7,
    reviewCount: 156,
    isActive: true,
    createdAt: '2024-02-20',
  },
  {
    id: 'p8',
    vendorId: 'v4',
    name: 'Professional Makeup Brush Set',
    slug: 'professional-makeup-brush-set',
    description: '15-piece professional makeup brush set with synthetic bristles and leather case.',
    price: 1499,
    images: [
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=600&fit=crop',
    ],
    category: 'Beauty',
    tags: ['makeup', 'brushes', 'professional'],
    stock: 100,
    rating: 4.6,
    reviewCount: 89,
    isActive: true,
    createdAt: '2024-02-25',
  },
  {
    id: 'p9',
    vendorId: 'v1',
    name: 'Portable Power Bank 20000mAh',
    slug: 'portable-power-bank-20000mah',
    description: 'High-capacity portable charger with fast charging support. Charge 3 devices simultaneously.',
    price: 1299,
    compareAtPrice: 1799,
    images: [
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&h=600&fit=crop',
    ],
    category: 'Electronics',
    tags: ['power bank', 'charger', 'portable'],
    stock: 200,
    rating: 4.5,
    reviewCount: 178,
    isActive: true,
    createdAt: '2024-03-01',
  },
  {
    id: 'p10',
    vendorId: 'v5',
    name: 'Premium Yoga Mat',
    slug: 'premium-yoga-mat',
    description: 'Extra thick eco-friendly yoga mat with carrying strap. Non-slip surface for all yoga styles.',
    price: 999,
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=600&fit=crop',
    ],
    category: 'Sports',
    tags: ['yoga', 'fitness', 'exercise'],
    stock: 80,
    rating: 4.8,
    reviewCount: 54,
    isActive: true,
    createdAt: '2024-03-05',
  },
  {
    id: 'p11',
    vendorId: 'v1',
    name: 'RGB Gaming Keyboard',
    slug: 'rgb-gaming-keyboard',
    description: 'Mechanical gaming keyboard with customizable RGB backlighting and programmable keys.',
    price: 3499,
    compareAtPrice: 4299,
    images: [
      'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600&h=600&fit=crop',
    ],
    category: 'Electronics',
    tags: ['gaming', 'keyboard', 'RGB', 'mechanical'],
    stock: 65,
    rating: 4.7,
    reviewCount: 112,
    isActive: true,
    createdAt: '2024-03-10',
  },
  {
    id: 'p12',
    vendorId: 'v2',
    name: 'Vintage Denim Jacket',
    slug: 'vintage-denim-jacket',
    description: 'Classic vintage-style denim jacket with distressed details. Unisex design.',
    price: 1899,
    compareAtPrice: 2499,
    images: [
      'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&h=600&fit=crop',
    ],
    category: 'Fashion',
    tags: ['denim', 'jacket', 'vintage', 'unisex'],
    stock: 90,
    rating: 4.6,
    reviewCount: 78,
    isActive: true,
    createdAt: '2024-03-15',
  },
];

// Mock Reviews
export const reviews: Review[] = [
  {
    id: 'r1',
    productId: 'p1',
    customerId: 'c1',
    customerName: 'Maria Santos',
    rating: 5,
    comment: 'Excellent sound quality! The noise cancellation is amazing. Worth every peso.',
    isVerified: true,
    isApproved: true,
    createdAt: '2024-02-15',
  },
  {
    id: 'r2',
    productId: 'p1',
    customerId: 'c2',
    customerName: 'Juan Dela Cruz',
    rating: 4,
    comment: 'Great earbuds for the price. Battery life is impressive. Minor issue with the charging case.',
    isVerified: true,
    isApproved: true,
    createdAt: '2024-02-20',
  },
  {
    id: 'r3',
    productId: 'p3',
    customerId: 'c3',
    customerName: 'Ana Reyes',
    rating: 5,
    comment: 'Super comfy and stylish! The quality exceeded my expectations. Will buy more colors!',
    isVerified: true,
    isApproved: true,
    createdAt: '2024-02-25',
  },
];

// Mock Orders
export const orders: Order[] = [
  {
    id: 'ord1',
    customerId: 'c1',
    vendorId: 'v1',
    items: [
      { productId: 'p1', productName: 'Wireless Bluetooth Earbuds Pro', quantity: 1, price: 2499 },
    ],
    status: 'delivered',
    total: 2499,
    shippingAddress: {
      fullName: 'Maria Santos',
      phone: '+63 912 345 6789',
      street: '123 Rizal Street',
      city: 'Manila',
      province: 'Metro Manila',
      postalCode: '1000',
      country: 'Philippines',
    },
    paymentMethod: 'gcash',
    createdAt: '2024-02-10',
    updatedAt: '2024-02-15',
  },
  {
    id: 'ord2',
    customerId: 'c2',
    vendorId: 'v2',
    items: [
      { productId: 'p3', productName: 'Korean Style Oversized Hoodie', quantity: 2, price: 899, variant: 'Black, L' },
    ],
    status: 'shipped',
    total: 1798,
    shippingAddress: {
      fullName: 'Juan Dela Cruz',
      phone: '+63 923 456 7890',
      street: '456 Bonifacio Avenue',
      city: 'Cebu City',
      province: 'Cebu',
      postalCode: '6000',
      country: 'Philippines',
    },
    paymentMethod: 'cod',
    createdAt: '2024-02-12',
    updatedAt: '2024-02-14',
  },
  {
    id: 'ord3',
    customerId: 'c3',
    vendorId: 'v1',
    items: [
      { productId: 'p2', productName: 'Smart Watch Series X', quantity: 1, price: 4999 },
      { productId: 'p9', productName: 'Portable Power Bank 20000mAh', quantity: 1, price: 1299 },
    ],
    status: 'processing',
    total: 6298,
    shippingAddress: {
      fullName: 'Ana Reyes',
      phone: '+63 934 567 8901',
      street: '789 Mabini Boulevard',
      city: 'Davao City',
      province: 'Davao del Sur',
      postalCode: '8000',
      country: 'Philippines',
    },
    paymentMethod: 'bank_transfer',
    createdAt: '2024-02-14',
    updatedAt: '2024-02-14',
  },
];

// Mock Wallet Data
export const wallets: Wallet[] = [
  {
    vendorId: 'v1',
    balance: 45678.50,
    pendingBalance: 12345.00,
    totalEarnings: 234567.89,
    transactions: [
      { id: 't1', type: 'sale', amount: 2499, description: 'Order #ord1 - Wireless Bluetooth Earbuds Pro', status: 'completed', createdAt: '2024-02-15' },
      { id: 't2', type: 'sale', amount: 6298, description: 'Order #ord3 - Smart Watch + Power Bank', status: 'pending', createdAt: '2024-02-14' },
      { id: 't3', type: 'payout', amount: -10000, description: 'Weekly payout to GCash', status: 'completed', createdAt: '2024-02-12' },
      { id: 't4', type: 'fee', amount: -249.90, description: 'Platform fee (10%) - Order #ord1', status: 'completed', createdAt: '2024-02-15' },
    ],
  },
];

// Mock Disputes
export const disputes: Dispute[] = [
  {
    id: 'd1',
    orderId: 'ord1',
    customerId: 'c1',
    vendorId: 'v1',
    reason: 'Item not as described',
    description: 'The earbuds received have different specifications than advertised.',
    status: 'investigating',
    createdAt: '2024-02-16',
    updatedAt: '2024-02-17',
  },
];

// Mock Support Tickets
export const supportTickets: SupportTicket[] = [
  {
    id: 'st1',
    userId: 'v1',
    userType: 'vendor',
    subject: 'Product listing approval delay',
    description: 'My product has been pending approval for 3 days.',
    status: 'in_progress',
    priority: 'medium',
    messages: [
      { id: 'm1', senderId: 'v1', senderType: 'user', message: 'My product has been pending approval for 3 days. Please check.', createdAt: '2024-02-15' },
      { id: 'm2', senderId: 'admin1', senderType: 'admin', message: 'We apologize for the delay. Your product is now approved.', createdAt: '2024-02-16' },
    ],
    createdAt: '2024-02-15',
    updatedAt: '2024-02-16',
  },
];

// Mock Users
export const users: User[] = [
  { id: 'admin1', email: 'admin@dropx.ph', name: 'Admin User', role: 'admin' },
  { id: 'v1', email: 'vendor@techhub.ph', name: 'TechHub Admin', role: 'vendor', vendorId: 'v1' },
  { id: 'c1', email: 'maria@email.com', name: 'Maria Santos', role: 'customer' },
  { id: 'c2', email: 'juan@email.com', name: 'Juan Dela Cruz', role: 'customer' },
];

// Helper functions for mock API calls (backend-ready structure)
export const mockApi = {
  // Products
  getProducts: (filters?: { category?: string; vendorId?: string; search?: string }) => {
    let filtered = [...products];
    if (filters?.category) {
      filtered = filtered.filter(p => p.category === filters.category);
    }
    if (filters?.vendorId) {
      filtered = filtered.filter(p => p.vendorId === filters.vendorId);
    }
    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search)
      );
    }
    return Promise.resolve(filtered);
  },

  getProduct: (id: string) => {
    return Promise.resolve(products.find(p => p.id === id));
  },

  // Vendors
  getVendors: () => Promise.resolve(vendors.filter(v => v.isActive)),
  getVendor: (slug: string) => Promise.resolve(vendors.find(v => v.slug === slug)),
  getVendorById: (id: string) => Promise.resolve(vendors.find(v => v.id === id)),

  // Orders
  getOrders: (vendorId?: string) => {
    if (vendorId) {
      return Promise.resolve(orders.filter(o => o.vendorId === vendorId));
    }
    return Promise.resolve(orders);
  },

  // Reviews
  getProductReviews: (productId: string) => {
    return Promise.resolve(reviews.filter(r => r.productId === productId && r.isApproved));
  },

  // Categories
  getCategories: () => Promise.resolve(categories),

  // Wallet
  getVendorWallet: (vendorId: string) => {
    return Promise.resolve(wallets.find(w => w.vendorId === vendorId));
  },
};
