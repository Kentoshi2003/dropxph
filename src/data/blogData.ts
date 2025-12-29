export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorImage: string;
  coverImage: string;
  category: string;
  tags: string[];
  readTime: number;
  publishedAt: string;
  isFeatured: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: 'b1',
    slug: 'how-to-start-dropshipping-business-philippines',
    title: 'How to Start a Dropshipping Business in the Philippines',
    excerpt: 'Learn the essential steps to launch your own dropshipping business and join thousands of successful Filipino entrepreneurs.',
    content: `
## Getting Started with Dropshipping

Dropshipping has become one of the most popular e-commerce models in the Philippines. With minimal upfront investment, you can start selling products without holding inventory.

### What is Dropshipping?

Dropshipping is a retail fulfillment method where you don't keep products in stock. Instead, when you sell a product, you purchase the item from a third party who ships it directly to your customer.

### Benefits of Dropshipping

1. **Low Startup Costs** - No need for inventory investment
2. **Flexibility** - Work from anywhere with internet access
3. **Wide Product Selection** - Offer a variety of products
4. **Scalability** - Easy to scale as your business grows

### Steps to Start

1. Choose your niche
2. Research suppliers
3. Set up your online store
4. Create compelling product listings
5. Market your business
6. Handle customer service
7. Optimize and scale

### Tips for Success

- Focus on customer experience
- Build strong supplier relationships
- Use social media marketing
- Stay updated with trends
    `,
    author: 'Drop X Team',
    authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=600&fit=crop',
    category: 'Business Tips',
    tags: ['dropshipping', 'business', 'startup', 'philippines'],
    readTime: 8,
    publishedAt: '2024-02-15',
    isFeatured: true,
  },
  {
    id: 'b2',
    slug: 'top-10-trending-products-2024',
    title: 'Top 10 Trending Products to Sell in 2024',
    excerpt: 'Discover the hottest products that Filipino consumers are buying this year and how you can capitalize on these trends.',
    content: `
## Trending Products for 2024

Stay ahead of the competition by stocking these trending products that Filipino consumers love.

### 1. Smart Home Devices
From smart plugs to voice assistants, Filipinos are embracing home automation.

### 2. Sustainable Products
Eco-friendly items are gaining popularity as consumers become more environmentally conscious.

### 3. Health & Wellness
Products supporting physical and mental health continue to be in demand.

### 4. Tech Accessories
Phone cases, wireless chargers, and laptop stands remain bestsellers.

### 5. Korean Beauty Products
K-beauty continues to dominate the skincare and cosmetics market.

### 6. Home Office Equipment
With remote work here to stay, home office products are essential.

### 7. Fitness Equipment
Home workout gear remains popular post-pandemic.

### 8. Pet Products
The pet industry is booming with premium pet care products.

### 9. Gaming Accessories
Gaming peripherals are in high demand among Filipino gamers.

### 10. Fashion Accessories
Minimalist jewelry and accessories are trending.
    `,
    author: 'Marketing Team',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=600&fit=crop',
    category: 'Product Trends',
    tags: ['trends', 'products', '2024', 'ecommerce'],
    readTime: 6,
    publishedAt: '2024-02-10',
    isFeatured: true,
  },
  {
    id: 'b3',
    slug: 'vendor-success-story-techhub',
    title: 'Vendor Success Story: How TechHub PH Grew to 2000+ Sales',
    excerpt: 'Read the inspiring story of TechHub Philippines and their journey from startup to one of our top-performing vendors.',
    content: `
## From Startup to Success

TechHub Philippines started as a small garage operation and has grown to become one of Drop X's top vendors.

### The Beginning

In 2023, founder Mark started selling electronics from his home. With just 5 products and a dream, he joined Drop X.

### The Growth Strategy

- Focus on quality products
- Excellent customer service
- Competitive pricing
- Fast shipping

### Results

Today, TechHub has:
- 2,500+ successful sales
- 4.8 star rating
- 150+ products
- Verified vendor status

### Key Takeaways

1. Start small but dream big
2. Customer satisfaction is priority
3. Consistency builds trust
4. Adapt to market changes
    `,
    author: 'Drop X Stories',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1200&h=600&fit=crop',
    category: 'Success Stories',
    tags: ['vendor', 'success', 'inspiration', 'electronics'],
    readTime: 5,
    publishedAt: '2024-02-05',
    isFeatured: false,
  },
  {
    id: 'b4',
    slug: 'complete-guide-gcash-payments',
    title: 'Complete Guide to Accepting GCash Payments',
    excerpt: 'Everything you need to know about setting up and accepting GCash payments for your online store.',
    content: `
## Accepting GCash Payments

GCash is the most popular e-wallet in the Philippines. Here's how to integrate it into your business.

### Why Accept GCash?

- Over 70 million users in the Philippines
- Instant payment confirmation
- Lower transaction fees
- Easy refund process

### Setup Process

1. Register for GCash Business
2. Complete verification
3. Connect to your store
4. Test transactions

### Best Practices

- Display GCash payment option prominently
- Provide clear payment instructions
- Send payment confirmation
- Keep records of all transactions
    `,
    author: 'Finance Team',
    authorImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=600&fit=crop',
    category: 'Guides',
    tags: ['gcash', 'payments', 'finance', 'guide'],
    readTime: 7,
    publishedAt: '2024-01-28',
    isFeatured: false,
  },
  {
    id: 'b5',
    slug: 'shipping-tips-faster-delivery',
    title: '5 Shipping Tips for Faster Delivery Times',
    excerpt: 'Improve your delivery times and customer satisfaction with these proven shipping strategies.',
    content: `
## Speed Up Your Deliveries

Fast shipping is crucial for customer satisfaction. Here are 5 tips to improve your delivery times.

### 1. Choose Reliable Couriers

Partner with multiple couriers to ensure coverage across all regions.

### 2. Process Orders Quickly

Aim to process and ship orders within 24 hours of payment confirmation.

### 3. Optimize Packaging

Use appropriate packaging sizes to avoid delays and reduce costs.

### 4. Provide Tracking Information

Always share tracking numbers with customers promptly.

### 5. Set Realistic Expectations

Be transparent about delivery timelines to avoid disappointment.
    `,
    author: 'Operations Team',
    authorImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=600&fit=crop',
    category: 'Operations',
    tags: ['shipping', 'delivery', 'logistics', 'tips'],
    readTime: 4,
    publishedAt: '2024-01-20',
    isFeatured: false,
  },
];

export const blogCategories = [
  'All',
  'Business Tips',
  'Product Trends',
  'Success Stories',
  'Guides',
  'Operations',
];
