import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Star, MapPin, Calendar, ShieldCheck, Package, MessageCircle, Share2, 
  Grid, List, Truck, CreditCard, Award, ArrowRight, ChevronLeft, ChevronRight,
  Clock, Users, Heart, Facebook, Instagram, Youtube
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { vendors, products, reviews } from '@/data/mockData';
import { ProductCard } from '@/components/ProductCard';
import { StarRating } from '@/components/StarRating';
import { EmptyState } from '@/components/StateComponents';
import { useCart } from '@/context/CartContext';

// Mock testimonials for vendors
const vendorTestimonials = [
  { id: 1, name: 'Maria Santos', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', text: 'Amazing products and super fast delivery! The quality exceeded my expectations. Will definitely order again!', date: '2 hours ago', rating: 5 },
  { id: 2, name: 'Juan Dela Cruz', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', text: 'Great customer service and the products are exactly as described. Highly recommended!', date: '1 day ago', rating: 5 },
  { id: 3, name: 'Ana Reyes', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', text: 'Best seller in the market! Very professional packaging and the items arrived in perfect condition.', date: '3 days ago', rating: 4 },
];

export default function VendorShop() {
  const { slug } = useParams();
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [heroSlide, setHeroSlide] = useState(0);
  const { addToCart } = useCart();

  const vendor = vendors.find(v => v.slug === slug);
  const vendorProducts = vendor 
    ? products.filter(p => p.vendorId === vendor.id && p.isActive)
    : [];

  // Get featured products for hero carousel
  const featuredProducts = vendorProducts.slice(0, 3);

  const sortedProducts = useMemo(() => {
    const sorted = [...vendorProducts];
    switch (sortBy) {
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price);
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      default:
        return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
  }, [vendorProducts, sortBy]);

  const nextSlide = () => setHeroSlide((prev) => (prev + 1) % featuredProducts.length);
  const prevSlide = () => setHeroSlide((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length);

  if (!vendor) {
    return (
      <div className="container mx-auto px-4 py-16">
        <EmptyState
          icon={<span className="text-4xl">🏪</span>}
          title="Vendor not found"
          description="This vendor doesn't exist or has been removed."
          action={<Button asChild><Link to="/vendors">Browse Vendors</Link></Button>}
        />
      </div>
    );
  }

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/10 rounded-full translate-x-1/2" />
        
        <div className="container mx-auto px-4 py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Vendor Info */}
            <div className="relative z-10 animate-fade-in">
              {/* Vendor Logo & Badge */}
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={vendor.logo}
                  alt={vendor.name}
                  className="w-16 h-16 rounded-xl border-2 border-border object-cover shadow-lg"
                />
                {vendor.isVerified && (
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    <ShieldCheck className="h-3.5 w-3.5 mr-1" />
                    Verified Seller
                  </Badge>
                )}
              </div>

              {/* Title */}
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-2">
                Discover Amazing{' '}
                <span className="text-primary">Products</span>
                <br />
                at {vendor.name}
              </h1>
              
              <p className="text-muted-foreground text-lg mb-8 max-w-lg">
                {vendor.description}
              </p>

              {/* Stats */}
              <div className="flex items-center gap-8 mb-8">
                <div className="text-center">
                  <p className="text-2xl lg:text-3xl font-bold text-primary">{vendor.totalSales.toLocaleString()}+</p>
                  <p className="text-sm text-muted-foreground">Happy Customers</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl lg:text-3xl font-bold text-primary">Premium</p>
                  <p className="text-sm text-muted-foreground">Products</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl lg:text-3xl font-bold text-primary">24/7</p>
                  <p className="text-sm text-muted-foreground">Support</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <Button size="lg" className="gap-2" asChild>
                  <a href="#products">
                    <Package className="h-4 w-4" />
                    Shop Now
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="gap-2">
                  <MessageCircle className="h-4 w-4" />
                  Contact Seller
                </Button>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">Follow us:</span>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" className="h-9 w-9 rounded-full">
                    <Facebook className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="h-9 w-9 rounded-full">
                    <Instagram className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="h-9 w-9 rounded-full">
                    <Youtube className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Right - Product Carousel */}
            <div className="relative">
              {/* Trust badges floating */}
              <div className="absolute -left-4 top-1/4 z-20 hidden lg:block animate-fade-in">
                <div className="bg-card border border-border rounded-xl p-3 shadow-lg flex items-center gap-2">
                  <Truck className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Trusted Shipping</span>
                </div>
              </div>
              <div className="absolute -right-4 top-1/2 z-20 hidden lg:block animate-fade-in">
                <div className="bg-card border border-border rounded-xl p-3 shadow-lg flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Secure Payment</span>
                </div>
              </div>
              <div className="absolute -left-4 bottom-1/4 z-20 hidden lg:block animate-fade-in">
                <div className="bg-card border border-border rounded-xl p-3 shadow-lg flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Premium Quality</span>
                </div>
              </div>

              {/* Carousel Container */}
              <div className="relative bg-muted/30 rounded-2xl p-6 lg:p-8">
                {featuredProducts.length > 0 ? (
                  <>
                    {/* Badge */}
                    <div className="absolute top-4 right-4 z-10">
                      <Badge variant="secondary" className="bg-card">
                        {heroSlide === 0 ? 'NEW ARRIVAL' : heroSlide === 1 ? 'BEST SELLER' : 'PREMIUM'}
                      </Badge>
                    </div>

                    {/* Product Image */}
                    <div className="relative aspect-square max-w-md mx-auto">
                      <img
                        src={featuredProducts[heroSlide]?.images[0]}
                        alt={featuredProducts[heroSlide]?.name}
                        className="w-full h-full object-contain transition-all duration-500"
                      />
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-between mt-4">
                      <Button variant="outline" size="icon" className="rounded-full" onClick={prevSlide}>
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      <div className="flex items-center gap-2">
                        {featuredProducts.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setHeroSlide(idx)}
                            className={`w-2.5 h-2.5 rounded-full transition-colors ${
                              idx === heroSlide ? 'bg-primary' : 'bg-muted-foreground/30'
                            }`}
                          />
                        ))}
                      </div>
                      <Button variant="outline" size="icon" className="rounded-full" onClick={nextSlide}>
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="aspect-square flex items-center justify-center">
                    <p className="text-muted-foreground">No products available</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges - Mobile */}
      <section className="lg:hidden py-6 border-y border-border bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-around gap-4 text-center">
            <div className="flex flex-col items-center gap-1">
              <Truck className="h-5 w-5 text-primary" />
              <span className="text-xs font-medium">Fast Shipping</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <CreditCard className="h-5 w-5 text-primary" />
              <span className="text-xs font-medium">Secure Payment</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Award className="h-5 w-5 text-primary" />
              <span className="text-xs font-medium">Premium Quality</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Bar */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm">Customer Services</p>
                <p className="text-xs text-muted-foreground">Top notch support</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10">
                <Truck className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm">Fast Delivery</p>
                <p className="text-xs text-muted-foreground">J&T Express Shipping</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10">
                <CreditCard className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm">Secured Payment</p>
                <p className="text-xs text-muted-foreground">All payment methods</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10">
                <Package className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm">Free Returns</p>
                <p className="text-xs text-muted-foreground">30-day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Banner */}
      {featuredProducts[0] && (
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Main Banner */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 p-6 lg:p-8 group">
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary text-primary-foreground">NEW PRODUCT</Badge>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex-1">
                    <h3 className="text-2xl lg:text-3xl font-bold mb-2">{featuredProducts[0].name}</h3>
                    <p className="text-muted-foreground mb-4 line-clamp-2">{featuredProducts[0].description}</p>
                    <Button asChild>
                      <Link to={`/products/${featuredProducts[0].slug}`}>
                        Buy Now <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                  <img
                    src={featuredProducts[0].images[0]}
                    alt={featuredProducts[0].name}
                    className="w-32 lg:w-48 h-32 lg:h-48 object-contain transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
              </div>

              {/* Secondary Banner */}
              {featuredProducts[1] && (
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent/30 to-accent/10 p-6 lg:p-8 group">
                  <div className="flex items-center gap-6">
                    <img
                      src={featuredProducts[1].images[0]}
                      alt={featuredProducts[1].name}
                      className="w-32 lg:w-40 h-32 lg:h-40 object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">Best Seller</p>
                      <h3 className="text-xl lg:text-2xl font-bold mb-4">{featuredProducts[1].name}</h3>
                      <Button variant="outline" asChild>
                        <Link to={`/products/${featuredProducts[1].slug}`}>
                          Shop Now
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Top Selling Products */}
      <section id="products" className="py-12 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-sm text-primary font-medium uppercase tracking-wider mb-2">Shop Collection</p>
            <h2 className="text-3xl lg:text-4xl font-bold">
              Top Selling Products of {vendor.name}
            </h2>
          </div>

          {/* Product Grid - Stylized Cards */}
          {sortedProducts.length === 0 ? (
            <EmptyState
              icon={<Package className="h-8 w-8 text-muted-foreground" />}
              title="No products yet"
              description="This vendor hasn't listed any products."
            />
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {sortedProducts.slice(0, 8).map((product, index) => (
                <Card key={product.id} className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="relative">
                    {/* Background Image */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
                    
                    {/* Product Image */}
                    <div className="relative aspect-square p-4 flex items-center justify-center">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>

                    {/* Quick Add Button */}
                    <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button 
                        size="sm" 
                        className="w-full"
                        onClick={() => addToCart(product.id, 1)}
                      >
                        Add to Cart
                      </Button>
                    </div>

                    {/* Badges */}
                    {product.compareAtPrice && (
                      <Badge className="absolute top-2 left-2 bg-destructive text-destructive-foreground">
                        Sale
                      </Badge>
                    )}
                  </div>
                  
                  <CardContent className="p-4 bg-card">
                    <Link to={`/products/${product.slug}`} className="block">
                      <h3 className="font-semibold text-sm line-clamp-2 mb-2 group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-primary">
                          ₱{product.price.toLocaleString()}
                        </span>
                        {product.compareAtPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            ₱{product.compareAtPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">*Options Available</p>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* View All Button */}
          {sortedProducts.length > 8 && (
            <div className="text-center mt-8">
              <Button variant="outline" size="lg" asChild>
                <a href="#all-products">
                  View All Products <ArrowRight className="h-4 w-4 ml-2" />
                </a>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <img 
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=80&h=80&fit=crop" 
                  alt="Choose Products"
                  className="w-12 h-12 object-cover rounded-lg"
                />
              </div>
              <h3 className="text-lg font-semibold mb-2">Choose Your Products</h3>
              <p className="text-muted-foreground text-sm">
                Browse our selection of premium products to find what best suits your needs.
              </p>
              <Button variant="link" className="mt-2 text-primary">
                Read More <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <img 
                  src="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=80&h=80&fit=crop" 
                  alt="Track Order"
                  className="w-12 h-12 object-cover rounded-lg"
                />
              </div>
              <h3 className="text-lg font-semibold mb-2">Track Your Order</h3>
              <p className="text-muted-foreground text-sm">
                Monitor your shipment with real-time updates from our warehouse to your doorstep.
              </p>
              <Button variant="link" className="mt-2 text-primary">
                Read More <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <img 
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=80&h=80&fit=crop" 
                  alt="Receive & Enjoy"
                  className="w-12 h-12 object-cover rounded-lg"
                />
              </div>
              <h3 className="text-lg font-semibold mb-2">Receive & Enjoy</h3>
              <p className="text-muted-foreground text-sm">
                Experience the benefits of our premium products with convenient doorstep delivery.
              </p>
              <Button variant="link" className="mt-2 text-primary">
                Read More <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold">What Our Customers Say</h2>
            <p className="text-muted-foreground mt-2">Real feedback from our valued customers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {vendorTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold">{testimonial.name}</h4>
                      <span className="text-xs text-muted-foreground">{testimonial.date}</span>
                    </div>
                    <StarRating rating={testimonial.rating} size="sm" />
                    <p className="text-muted-foreground text-sm mt-3">{testimonial.text}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* All Products Section */}
      <section id="all-products" className="py-12 bg-muted/20 scroll-mt-20">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="products">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <TabsList>
                <TabsTrigger value="products">All Products ({vendorProducts.length})</TabsTrigger>
                <TabsTrigger value="about">About</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <div className="flex items-center gap-4">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-44">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex gap-1 border border-border rounded-lg p-1 bg-card">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setViewMode('list')}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <TabsContent value="products" className="mt-6">
              {sortedProducts.length === 0 ? (
                <EmptyState
                  icon={<Package className="h-8 w-8 text-muted-foreground" />}
                  title="No products yet"
                  description="This vendor hasn't listed any products."
                />
              ) : (
                <div className={
                  viewMode === 'grid'
                    ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                    : "space-y-4"
                }>
                  {sortedProducts.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      variant={viewMode === 'list' ? 'compact' : 'default'}
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="about" className="mt-6">
              <Card className="p-6">
                <div className="max-w-2xl">
                  <h3 className="font-semibold text-lg mb-3">About {vendor.name}</h3>
                  <p className="text-muted-foreground mb-6">{vendor.description}</p>
                  
                  <div className="grid sm:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm font-medium">Location</p>
                        <p className="text-sm text-muted-foreground">{vendor.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm font-medium">Member Since</p>
                        <p className="text-sm text-muted-foreground">{new Date(vendor.joinedDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {vendor.categories.map(cat => (
                      <Badge key={cat} variant="secondary">{cat}</Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6">
              <Card className="p-6">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-6 mb-6 p-4 bg-muted/30 rounded-xl">
                    <div className="text-center">
                      <p className="text-4xl font-bold text-primary">{vendor.rating}</p>
                      <StarRating rating={vendor.rating} />
                      <p className="text-sm text-muted-foreground mt-1">{vendor.totalSales} sales</p>
                    </div>
                    <div className="flex-1">
                      <p className="text-muted-foreground">
                        Based on customer reviews from all products by this vendor.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Vacation Mode Banner */}
      {vendor.vacationMode && (
        <div className="fixed bottom-4 left-4 right-4 z-40 animate-fade-in">
          <div className="container mx-auto">
            <div className="bg-accent text-accent-foreground rounded-xl p-4 flex items-center justify-between shadow-lg">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🏖️</span>
                <div>
                  <p className="font-semibold">Vendor on Vacation</p>
                  <p className="text-sm opacity-90">Orders may be delayed. Thank you for your patience!</p>
                </div>
              </div>
              <Button variant="secondary" size="sm">
                Got it
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
