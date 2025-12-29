import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, CreditCard, Headphones, Store, ShoppingBag, PackageCheck, Star, Quote, HelpCircle, Sparkles, Zap, ChevronRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ProductCard } from '@/components/ProductCard';
import { VendorCard } from '@/components/VendorCard';
import { FAQ, defaultFAQs } from '@/components/FAQ';
import { products as mockProducts, vendors as mockVendors, categories } from '@/data/mockData';
import { blogPosts } from '@/data/blogData';
import { useFeaturedProducts, useTopVendors } from '@/hooks/useProducts';
import { SEO } from '@/components/SEO';

export default function Index() {
  const { data: featuredProducts = [] } = useFeaturedProducts();
  const { data: topVendors = [] } = useTopVendors();
  const recentBlogPosts = blogPosts.slice(0, 3);

  const testimonials = [
    {
      name: 'Maria Santos',
      location: 'Manila',
      avatar: 'M',
      rating: 5,
      comment: 'Amazing experience! Found unique products from local vendors. Fast shipping and great customer support.',
    },
    {
      name: 'Juan Cruz',
      location: 'Cebu City',
      avatar: 'J',
      rating: 5,
      comment: 'As a vendor, Drop X PH has helped me reach more customers. The platform is easy to use and payments are always on time.',
    },
    {
      name: 'Ana Reyes',
      location: 'Davao',
      avatar: 'A',
      rating: 5,
      comment: 'Love the variety of products! The buyer protection gives me confidence to shop from different vendors.',
    },
  ];

  const features = [
    { icon: Truck, title: "Free Shipping", desc: "Orders over ₱1,500" },
    { icon: Shield, title: "Buyer Protection", desc: "100% secure" },
    { icon: CreditCard, title: "Easy Payments", desc: "Multiple options" },
    { icon: Headphones, title: "24/7 Support", desc: "Always available" },
  ];

  const howItWorks = [
    { 
      icon: Store, 
      step: '01', 
      title: 'Browse Shops', 
      desc: 'Explore our curated selection of verified vendors and discover unique products.' 
    },
    { 
      icon: ShoppingBag, 
      step: '02', 
      title: 'Add to Cart', 
      desc: 'Select your favorite items, choose variants, and add them to your cart.' 
    },
    { 
      icon: PackageCheck, 
      step: '03', 
      title: 'Checkout & Track', 
      desc: 'Complete your order securely and track your delivery in real-time.' 
    },
  ];

  return (
    <div className="overflow-hidden page-transition">
      <SEO 
        title="Drop X PH - Philippines' #1 Multi-Vendor Dropshipping Marketplace"
        description="Shop emerging brands and unique products from verified local vendors. Fast shipping, buyer protection, and secure payments."
      />
      {/* Hero Section - Modern Futuristic Design */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-hero">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-[10%] w-96 h-96 bg-primary/20 rounded-full blur-3xl floating" />
          <div className="absolute bottom-20 left-[5%] w-80 h-80 bg-primary/15 rounded-full blur-3xl floating floating-delay-1" />
          <div className="absolute top-1/2 right-[30%] w-64 h-64 bg-accent/40 rounded-full blur-3xl floating floating-delay-2" />
          
          {/* Decorative shapes */}
          <div className="absolute top-32 right-20 w-20 h-20 border-2 border-primary/20 rounded-2xl rotate-12 floating floating-delay-3" />
          <div className="absolute bottom-40 left-20 w-16 h-16 bg-primary/10 rounded-full floating floating-delay-1" />
          <div className="absolute top-1/3 left-[15%] w-8 h-8 bg-primary/30 rounded-lg rotate-45 floating floating-delay-2" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <Badge className="mb-6 animate-fade-in bg-primary text-primary-foreground border-0 shadow-glow px-4 py-2 text-sm font-medium">
                <Sparkles className="h-4 w-4 mr-2" />
                #1 Marketplace in the Philippines
              </Badge>
              
              <h1 className="text-4xl md:text-display-sm lg:text-display text-foreground mb-8 animate-fade-in-up text-balance leading-tight">
                Shop Smarter, 
                <span className="text-primary block">Live Better</span>
              </h1>
              
              <p className="text-base md:text-xl text-muted-foreground mb-10 max-w-xl animate-fade-in-up leading-relaxed" style={{ animationDelay: '150ms' }}>
                Discover thousands of products from verified vendors across the Philippines. Quality guaranteed, fast delivery, best prices.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '250ms' }}>
                <Button size="lg" className="h-12 md:h-14 px-8 text-base shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300 btn-neon touch-target" asChild>
                  <Link to="/products">
                    Shop All Products
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="h-12 md:h-14 px-8 text-base hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 touch-target" asChild>
                  <Link to="/vendors">
                    <Play className="mr-2 h-5 w-5" />
                    Explore Vendors
                  </Link>
                </Button>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap items-center justify-between sm:justify-start gap-4 md:gap-8 mt-10 md:mt-14 pt-8 border-t border-border/50 animate-fade-in-up" style={{ animationDelay: '350ms' }}>
                {[
                  { value: '500+', label: 'Verified Vendors' },
                  { value: '10K+', label: 'Products' },
                  { value: '50K+', label: 'Happy Customers' },
                ].map((stat, i) => (
                  <div key={i} className="text-left">
                    <p className="text-2xl md:text-4xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs md:text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
              
              {/* Spacer for mobile to prevent cramping */}
              <div className="h-8 lg:hidden"></div>
            </div>

              <div className="hidden lg:block relative h-[500px]">
                <div className="absolute top-0 right-0 w-72 h-72 bg-card rounded-3xl shadow-2xl overflow-hidden floating border-2 border-primary/20 hover:border-primary/50 transition-colors">
                  <img 
                    src={mockProducts[0]?.images[0]} 
                    alt="Featured product" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent p-4">
                  <p className="text-card text-sm font-medium">Best Seller</p>
                </div>
              </div>
              <div className="absolute top-32 left-0 w-56 h-56 bg-card rounded-3xl shadow-xl overflow-hidden floating floating-delay-2 border-2 border-primary/10 hover:border-primary/40 transition-colors">
                <img 
                  src={mockProducts[1]?.images[0]} 
                  alt="Featured product" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-20 w-48 h-48 bg-card rounded-2xl shadow-lg overflow-hidden floating floating-delay-1 border-2 border-primary/10">
                <img 
                  src={mockProducts[2]?.images[0]} 
                  alt="Featured product" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute top-20 left-20 bg-primary text-primary-foreground px-4 py-2 rounded-full shadow-glow floating floating-delay-3 text-sm font-medium">
                <Zap className="inline h-4 w-4 mr-1" />
                Flash Sale!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bar - Floating Card */}
      <section className="py-4 md:py-8 relative z-10 mt-4 md:mt-8 mx-4 md:mx-auto max-w-6xl">
        <div className="bg-card rounded-3xl shadow-xl border-2 border-primary/10 p-5 md:p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {features.map((f, i) => (
              <div 
                key={i} 
                className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 md:gap-4 group cursor-pointer hover-lift p-2 rounded-2xl hover:bg-accent/50 transition-all duration-300"
              >
                <div className="w-10 h-10 md:w-14 md:h-14 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:shadow-glow transition-all duration-300">
                  <f.icon className="h-5 w-5 md:h-7 md:w-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <div>
                  <p className="font-semibold text-xs md:text-base">{f.title}</p>
                  <p className="text-[10px] md:text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Browse</Badge>
            <h2 className="text-2xl md:text-display-sm text-foreground mb-4">Shop by Category</h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-xl mx-auto">
              Explore our wide range of categories and find exactly what you're looking for
            </p>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-8 gap-3 md:gap-4">
            {categories.map((cat, i) => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.slug}`}
                className="category-hover flex flex-col items-center p-3 md:p-6 rounded-2xl bg-card border-2 border-border hover:border-primary group"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <span className="category-icon text-2xl md:text-4xl mb-2 md:mb-3 transition-all duration-300">{cat.icon}</span>
                <span className="text-[10px] md:text-sm font-medium text-center group-hover:text-primary transition-colors line-clamp-1">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-muted/50 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Simple Process</Badge>
            <h2 className="text-display-xs md:text-display-sm text-foreground mb-4 text-balance">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Shopping on Drop X PH is simple and secure. Follow these easy steps to get started.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {howItWorks.map((item, i) => (
              <div key={i} className="relative text-center group">
                {/* Connector line */}
                {i < 2 && (
                  <div className="hidden md:flex absolute top-12 left-[60%] w-[80%] items-center">
                    <div className="flex-1 h-0.5 bg-gradient-to-r from-primary/40 to-primary/10" />
                    <ChevronRight className="h-5 w-5 text-primary/40" />
                  </div>
                )}
                
                <div className="relative inline-block mb-6">
                  <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto group-hover:bg-primary group-hover:shadow-glow-lg transition-all duration-500 hover-scale">
                    <item.icon className="h-12 w-12 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-10 h-10 bg-primary text-primary-foreground rounded-xl flex items-center justify-center text-lg font-bold shadow-lg">
                    {item.step.replace('0', '')}
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground max-w-xs mx-auto">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-12">
            <div>
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Hot Items</Badge>
              <h2 className="text-display-xs md:text-display-sm text-foreground">Featured Products</h2>
              <p className="text-muted-foreground mt-2">Handpicked products just for you</p>
            </div>
            <Link to="/products" className="text-primary font-semibold hover:underline flex items-center gap-2 group text-lg">
              View All Products 
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 stagger-children">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vendors */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-12">
            <div>
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Top Rated</Badge>
              <h2 className="text-display-xs md:text-display-sm text-foreground">Featured Vendors</h2>
              <p className="text-muted-foreground mt-2">Shop from trusted sellers</p>
            </div>
            <Link to="/vendors" className="text-primary font-semibold hover:underline flex items-center gap-2 group text-lg">
              View All Vendors 
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-children">
            {topVendors.map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} variant="featured" />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Vibrant Orange */}
      <section className="py-24 md:py-32 bg-gradient-cta text-primary-foreground relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.08%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%223%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <Badge className="mb-6 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 px-4 py-2">
            <Sparkles className="h-4 w-4 mr-2" />
            Join Our Community
          </Badge>
          <h2 className="text-display-xs md:text-display-sm font-bold mb-6 text-balance">Start Selling Today</h2>
          <p className="text-primary-foreground/80 mb-10 max-w-xl mx-auto text-lg md:text-xl">
            Join thousands of successful vendors and reach millions of customers across the Philippines.
          </p>
          <Button size="lg" variant="secondary" className="h-16 px-12 text-lg shadow-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300 touch-target" asChild>
            <Link to="/become-vendor">
              Become a Vendor
              <ArrowRight className="ml-3 h-6 w-6" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Testimonials</Badge>
            <h2 className="text-display-xs md:text-display-sm text-foreground mb-4">What Our Customers Say</h2>
            <p className="text-muted-foreground text-lg">Real reviews from our community</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, i) => (
              <Card key={i} className="testimonial-card relative overflow-hidden">
                <CardContent className="pt-8 pb-6">
                  <Quote className="absolute top-4 right-4 h-12 w-12 text-primary/10" />
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                      <span className="font-bold text-2xl text-primary">{testimonial.avatar}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-lg">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, j) => (
                      <Star key={j} className="h-5 w-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-base">{testimonial.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <HelpCircle className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-display-xs md:text-display-sm text-foreground mb-4">Frequently Asked Questions</h2>
              <p className="text-muted-foreground text-lg">Quick answers to common questions</p>
            </div>
            <Card className="border-2 border-primary/10 shadow-xl">
              <CardContent className="p-6 md:p-8">
                <FAQ items={defaultFAQs.slice(0, 6)} />
              </CardContent>
            </Card>
            <div className="text-center mt-8">
              <Button variant="outline" size="lg" className="h-14 px-8 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300" asChild>
                <Link to="/contact">Have more questions? Contact us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-12">
            <div>
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Latest Updates</Badge>
              <h2 className="text-display-xs md:text-display-sm text-foreground">From Our Blog</h2>
              <p className="text-muted-foreground mt-2">Tips, guides, and updates from Drop X PH</p>
            </div>
            <Link to="/blog" className="text-primary font-semibold hover:underline flex items-center gap-2 group text-lg">
              View All Articles 
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {recentBlogPosts.map((post) => (
              <Link key={post.id} to={`/blog/${post.slug}`} className="group">
                <Card className="overflow-hidden h-full card-hover border-2 border-border hover:border-primary/30">
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={post.coverImage} 
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-6">
                    <Badge className="mb-3 bg-primary/10 text-primary border-primary/20 text-xs">{post.category}</Badge>
                    <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground line-clamp-2">{post.excerpt}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
