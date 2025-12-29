import { Link } from 'react-router-dom';
import { GitCompare, X, ShoppingCart, Star, Check, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { useCompare } from '@/context/CompareContext';
import { useCart } from '@/context/CartContext';
import { vendors } from '@/data/mockData';
import { StarRating } from '@/components/StarRating';
import { EmptyState } from '@/components/StateComponents';

export default function Compare() {
  const { getCompareProducts, removeFromCompare, clearCompare } = useCompare();
  const { addToCart } = useCart();
  const products = getCompareProducts();

  if (products.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <EmptyState
          icon={<GitCompare className="h-12 w-12 text-muted-foreground" />}
          title="No products to compare"
          description="Add products to compare by clicking the compare icon on product cards."
          action={
            <Button asChild>
              <Link to="/products">Browse Products</Link>
            </Button>
          }
        />
      </div>
    );
  }

  const getVendor = (vendorId: string) => vendors.find(v => v.id === vendorId);

  // Get all unique tags across products
  const allTags = [...new Set(products.flatMap(p => p.tags))];

  // Comparison attributes
  const attributes = [
    { label: 'Price', getValue: (p: typeof products[0]) => `₱${p.price.toLocaleString()}` },
    { label: 'Original Price', getValue: (p: typeof products[0]) => p.compareAtPrice ? `₱${p.compareAtPrice.toLocaleString()}` : '-' },
    { label: 'Rating', getValue: (p: typeof products[0]) => p.rating.toFixed(1), render: (p: typeof products[0]) => (
      <div className="flex items-center gap-2">
        <StarRating rating={p.rating} size="sm" />
        <span>{p.rating.toFixed(1)}</span>
      </div>
    )},
    { label: 'Reviews', getValue: (p: typeof products[0]) => p.reviewCount.toString() },
    { label: 'Stock', getValue: (p: typeof products[0]) => p.stock > 0 ? `${p.stock} available` : 'Out of stock' },
    { label: 'Category', getValue: (p: typeof products[0]) => p.category },
    { label: 'Vendor', getValue: (p: typeof products[0]) => getVendor(p.vendorId)?.name || '-' },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary/10 via-accent/30 to-background py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold font-serif flex items-center gap-3">
                <GitCompare className="h-8 w-8 text-primary" />
                Compare Products
              </h1>
              <p className="text-muted-foreground mt-2">
                Comparing {products.length} product{products.length !== 1 ? 's' : ''}
              </p>
            </div>
            <Button variant="outline" onClick={clearCompare}>
              Clear All
            </Button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        {/* Product Cards */}
        <div className="grid gap-4" style={{ gridTemplateColumns: `200px repeat(${products.length}, 1fr)` }}>
          {/* Header Row */}
          <div className="font-semibold text-muted-foreground p-4">Product</div>
          {products.map(product => {
            const vendor = getVendor(product.vendorId);
            const discount = product.compareAtPrice
              ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
              : 0;

            return (
              <Card key={product.id} className="relative p-4">
                <button
                  onClick={() => removeFromCompare(product.id)}
                  className="absolute top-2 right-2 p-1 hover:bg-destructive/20 rounded-full transition-colors"
                >
                  <X className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                </button>
                
                <Link to={`/product/${product.slug}`}>
                  <div className="aspect-square rounded-lg overflow-hidden mb-4 bg-muted/30">
                    <img 
                      src={product.images[0]} 
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                </Link>

                {discount > 0 && (
                  <Badge className="absolute top-4 left-4 bg-destructive text-destructive-foreground">
                    -{discount}%
                  </Badge>
                )}

                {vendor && (
                  <Link to={`/shop/${vendor.slug}`} className="text-xs text-muted-foreground hover:text-primary">
                    {vendor.name} {vendor.isVerified && '✓'}
                  </Link>
                )}

                <Link to={`/product/${product.slug}`}>
                  <h3 className="font-semibold mt-1 hover:text-primary transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                </Link>

                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xl font-bold text-primary">
                    ₱{product.price.toLocaleString()}
                  </span>
                </div>

                <Button 
                  className="w-full mt-4" 
                  onClick={() => addToCart(product.id)}
                  disabled={product.stock === 0}
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
              </Card>
            );
          })}

          {/* Comparison Rows */}
          {attributes.map((attr, i) => (
            <>
              <div 
                key={`label-${i}`}
                className={`font-medium p-4 flex items-center ${i % 2 === 0 ? 'bg-muted/30' : ''}`}
              >
                {attr.label}
              </div>
              {products.map(product => (
                <div 
                  key={`${product.id}-${i}`}
                  className={`p-4 flex items-center ${i % 2 === 0 ? 'bg-muted/30' : ''}`}
                >
                  {attr.render ? attr.render(product) : attr.getValue(product)}
                </div>
              ))}
            </>
          ))}

          {/* Tags Row */}
          <div className="font-medium p-4 flex items-center bg-muted/30">Tags</div>
          {products.map(product => (
            <div key={`${product.id}-tags`} className="p-4 bg-muted/30">
              <div className="flex flex-wrap gap-1">
                {product.tags.slice(0, 4).map(tag => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          ))}

          {/* Feature Comparison */}
          <div className="font-semibold text-muted-foreground p-4 pt-8 col-span-full border-t border-border mt-4">
            Feature Comparison
          </div>

          {allTags.slice(0, 8).map((tag, i) => (
            <>
              <div 
                key={`feature-label-${i}`}
                className={`p-4 flex items-center text-sm ${i % 2 === 0 ? 'bg-muted/30' : ''}`}
              >
                {tag}
              </div>
              {products.map(product => (
                <div 
                  key={`${product.id}-feature-${i}`}
                  className={`p-4 flex items-center justify-center ${i % 2 === 0 ? 'bg-muted/30' : ''}`}
                >
                  {product.tags.includes(tag) ? (
                    <Check className="h-5 w-5 text-primary" />
                  ) : (
                    <Minus className="h-5 w-5 text-muted-foreground/50" />
                  )}
                </div>
              ))}
            </>
          ))}
        </div>
      </div>
    </div>
  );
}
