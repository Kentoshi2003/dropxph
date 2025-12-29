import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Minus, Plus, ShoppingCart, Heart, Share2, Truck, Shield, RotateCcw, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/context/CartContext';
import { ProductCard } from '@/components/ProductCard';
import { StarRating } from '@/components/StarRating';
import { EmptyState } from '@/components/StateComponents';
import { Lightbox } from '@/components/ui/Lightbox';
import { SEO } from '@/components/SEO';
import { useProduct, useRelatedProducts, useVendor, useProductReviews } from '@/hooks/useProducts';

export default function ProductDetail() {
  const { slug } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});

  const { data: product, isLoading: isProductLoading } = useProduct(slug);
  const { data: vendor } = useVendor(product?.vendorId);
  const { data: productReviews = [] } = useProductReviews(product?.id);
  const { data: relatedProducts = [] } = useRelatedProducts(product?.category, product?.id);

  if (isProductLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-2 mb-6">
           <div className="h-4 w-12 bg-muted/40 animate-pulse rounded" />
           <span>/</span>
           <div className="h-4 w-20 bg-muted/40 animate-pulse rounded" />
        </div>
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Skeleton */}
          <div>
            <div className="aspect-square bg-muted/20 animate-pulse rounded-xl mb-4" />
            <div className="flex gap-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-20 h-20 bg-muted/20 animate-pulse rounded-lg" />
              ))}
            </div>
          </div>
          {/* Info Skeleton */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
               <div className="w-8 h-8 rounded-full bg-muted/30 animate-pulse" />
               <div className="w-32 h-4 bg-muted/30 animate-pulse rounded" />
            </div>
            <div className="space-y-2">
              <div className="h-8 w-3/4 bg-muted/20 animate-pulse rounded" />
              <div className="h-4 w-1/2 bg-muted/20 animate-pulse rounded" />
            </div>
            <div className="h-10 w-40 bg-muted/20 animate-pulse rounded" />
            <div className="space-y-3 pt-4">
               <div className="h-10 w-full bg-muted/20 animate-pulse rounded" />
               <div className="flex gap-4">
                 <div className="h-12 flex-1 bg-muted/20 animate-pulse rounded" />
                 <div className="h-12 w-12 bg-muted/20 animate-pulse rounded" />
               </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16">
        <EmptyState
          icon={<span className="text-4xl">🔍</span>}
          title="Product not found"
          description="The product you're looking for doesn't exist or has been deleted."
          action={<Button asChild><Link to="/products">Browse Products</Link></Button>}
        />
      </div>
    );
  }

  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    const variantString = Object.values(selectedVariants).join(', ');
    addToCart(product.id, quantity, variantString || undefined);
  };

  return (
    <div className="container mx-auto px-4 py-8 page-transition">
      {product && (
        <SEO 
          title={product.name}
          description={product.description.substring(0, 160)}
          image={product.images[0]}
          type="product"
          structuredData={{
            "@context": "https://schema.org",
            "@type": "Product",
            "name": product.name,
            "description": product.description,
            "image": product.images,
            "offers": {
              "@type": "Offer",
              "price": product.price,
              "priceCurrency": "PHP",
              "availability": product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": product.rating,
              "reviewCount": product.reviewCount
            }
          }}
        />
      )}
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-primary">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-primary">Products</Link>
        <span>/</span>
        <Link to={`/products?category=${product.category.toLowerCase()}`} className="hover:text-primary">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image Gallery */}
        <div>
          <div 
            className="relative aspect-square bg-muted/30 rounded-xl overflow-hidden mb-4 cursor-zoom-in group"
            onClick={() => setIsLightboxOpen(true)}
          >
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {discount > 0 && (
              <Badge className="absolute top-4 left-4 bg-destructive text-destructive-foreground text-lg px-3 py-1">
                -{discount}%
              </Badge>
            )}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
              <span className="bg-background/80 backdrop-blur text-foreground px-4 py-2 rounded-full text-sm font-medium">
                Click to Expand
              </span>
            </div>
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-auto">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 shrink-0 ${
                    selectedImage === i ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
          
          <Lightbox 
            images={product.images}
            initialIndex={selectedImage}
            isOpen={isLightboxOpen}
            onClose={() => setIsLightboxOpen(false)}
          />
        </div>

        {/* Product Info */}
        <div>
          {/* Vendor */}
          {vendor && (
            <Link to={`/vendor/${vendor.slug}`} className="inline-flex items-center gap-2 mb-4 hover:text-primary">
              <img src={vendor.logo} alt={vendor.name} className="w-8 h-8 rounded-full object-cover" />
              <span className="text-sm font-medium">{vendor.name}</span>
              {vendor.isVerified && <Badge variant="secondary" className="text-xs">Verified</Badge>}
            </Link>
          )}

          <h1 className="text-2xl md:text-3xl font-bold mb-4">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-4">
            <StarRating rating={product.rating} />
            <span className="font-medium">{product.rating}</span>
            <span className="text-muted-foreground">({product.reviewCount} reviews)</span>
            <span className="text-muted-foreground">|</span>
            <span className="text-muted-foreground">{product.stock} in stock</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-bold text-primary">₱{product.price.toLocaleString()}</span>
            {product.compareAtPrice && (
              <span className="text-xl text-muted-foreground line-through">
                ₱{product.compareAtPrice.toLocaleString()}
              </span>
            )}
          </div>

          <Separator className="my-6" />

          {/* Variants */}
          {product.variants?.map(variant => (
            <div key={variant.id} className="mb-4">
              <p className="font-medium mb-2">{variant.name}</p>
              <div className="flex flex-wrap gap-2">
                {variant.options.map(opt => (
                  <Button
                    key={opt}
                    variant={selectedVariants[variant.name] === opt ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedVariants(prev => ({ ...prev, [variant.name]: opt }))}
                  >
                    {opt}
                  </Button>
                ))}
              </div>
            </div>
          ))}

          {/* Quantity */}
          <div className="mb-6">
            <p className="font-medium mb-2">Quantity</p>
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-border rounded-lg">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <span className="text-sm text-muted-foreground">
                {product.stock} available
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 mb-6">
            <Button size="lg" className="flex-1" onClick={handleAddToCart} disabled={product.stock === 0}>
              <ShoppingCart className="h-5 w-5 mr-2" />
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </Button>
            <Button size="lg" variant="outline">
              <Heart className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline">
              <Share2 className="h-5 w-5" />
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg">
            <div className="text-center">
              <Truck className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-xs font-medium">Free Shipping</p>
            </div>
            <div className="text-center">
              <Shield className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-xs font-medium">Buyer Protection</p>
            </div>
            <div className="text-center">
              <RotateCcw className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-xs font-medium">Easy Returns</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="description" className="mt-12">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="description">Description</TabsTrigger>
          <TabsTrigger value="reviews">Reviews ({productReviews.length})</TabsTrigger>
          <TabsTrigger value="shipping">Shipping & Returns</TabsTrigger>
        </TabsList>
        <TabsContent value="description" className="mt-6">
          <div className="prose max-w-none">
            <p className="text-muted-foreground">{product.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {product.tags.map(tag => (
                <Badge key={tag} variant="secondary">{tag}</Badge>
              ))}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="reviews" className="mt-6">
          {/* Reviews Summary */}
          <div className="grid md:grid-cols-[300px_1fr] gap-8 mb-8">
            <div className="bg-muted/30 rounded-xl p-6">
              <div className="text-center mb-4">
                <div className="text-5xl font-bold text-foreground mb-2">{product.rating.toFixed(1)}</div>
                <StarRating rating={product.rating} size="lg" />
                <p className="text-sm text-muted-foreground mt-2">Based on {productReviews.length} reviews</p>
              </div>
              
              {/* Rating Breakdown */}
              <div className="space-y-2">
                {[5, 4, 3, 2, 1].map((stars) => {
                  const count = productReviews.filter(r => Math.round(r.rating) === stars).length;
                  const percentage = productReviews.length > 0 ? (count / productReviews.length) * 100 : 0;
                  return (
                    <div key={stars} className="flex items-center gap-2">
                      <span className="text-sm w-8">{stars} ★</span>
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground w-8">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Reviews List */}
            <div className="space-y-6">
              {productReviews.length === 0 ? (
                <div className="text-center py-12">
                  <Star className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                  <p className="text-lg font-medium mb-2">No reviews yet</p>
                  <p className="text-muted-foreground">Be the first to review this product!</p>
                </div>
              ) : (
                productReviews.map(review => (
                  <div key={review.id} className="border border-border rounded-lg p-5 hover:border-primary/30 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                        <span className="font-semibold text-primary text-lg">{review.customerName[0]}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="font-semibold">{review.customerName}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <StarRating rating={review.rating} size="sm" />
                              <span className="text-sm font-medium">{review.rating.toFixed(1)}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-sm text-muted-foreground">
                              {new Date(review.createdAt).toLocaleDateString('en-PH', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric'
                              })}
                            </span>
                            {review.isVerified && (
                              <Badge variant="secondary" className="block mt-1 text-xs">
                                ✓ Verified Purchase
                              </Badge>
                            )}
                          </div>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">{review.comment}</p>
                        
                        {/* Review Images (if any) */}
                        {review.images && review.images.length > 0 && (
                          <div className="flex gap-2 mt-4">
                            {review.images.map((img, idx) => (
                              <div key={idx} className="w-16 h-16 rounded-lg overflow-hidden border border-border">
                                <img src={img} alt={`Review image ${idx + 1}`} className="w-full h-full object-cover" />
                              </div>
                            ))}
                          </div>
                        )}
                        
                        {/* Vendor Reply */}
                        {review.vendorReply && (
                          <div className="mt-4 bg-muted/50 rounded-lg p-4 border-l-2 border-primary">
                            <p className="text-sm font-medium mb-1">Vendor Response:</p>
                            <p className="text-sm text-muted-foreground">{review.vendorReply}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="shipping" className="mt-6">
          <div className="space-y-4 text-muted-foreground">
            <p><strong className="text-foreground">Shipping:</strong> Free shipping on orders over ₱1,500. Standard delivery takes 3-7 business days.</p>
            <p><strong className="text-foreground">Returns:</strong> 7-day return policy. Items must be unused and in original packaging.</p>
          </div>
        </TabsContent>
      </Tabs>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Related Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
