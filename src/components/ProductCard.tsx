import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Eye, GitCompare } from 'lucide-react';
import { Product } from '@/types';
import { vendors } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/context/CartContext';
import { useCompare } from '@/context/CompareContext';
import { cn } from '@/lib/utils';
import { QuickViewModal } from '@/components/QuickViewModal';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'compact';
}

export function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const { addToCart } = useCart();
  const { addToCompare, isInCompare } = useCompare();
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const vendor = vendors.find(v => v.id === product.vendorId);
  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewOpen(true);
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCompare(product.id);
  };

  return (
    <>
      <Link
        to={`/product/${product.slug}`}
        className={cn(
          "group block bg-card rounded-2xl overflow-hidden border-2 border-border product-float",
          "hover:border-primary/50",
          variant === 'compact' && "flex flex-row"
        )}
      >
        {/* Image container */}
        <div className={cn(
          "relative overflow-hidden bg-muted/10",
          variant === 'default' ? "aspect-square" : "w-32 h-32 shrink-0"
        )}>
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          
          {/* Discount badge */}
          {discount > 0 && (
            <Badge className="absolute top-2 left-2 bg-destructive text-destructive-foreground">
              -{discount}%
            </Badge>
          )}

          {/* Quick actions */}
          <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 rounded-full shadow-md"
              onClick={handleQuickView}
              title="Quick View"
            >
              <Eye className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant={isInCompare(product.id) ? "default" : "secondary"}
              className="h-8 w-8 rounded-full shadow-md"
              onClick={handleCompare}
              title="Add to Compare"
            >
              <GitCompare className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 rounded-full shadow-md"
              onClick={handleAddToCart}
              title="Add to Cart"
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 rounded-full shadow-md"
              onClick={(e) => e.preventDefault()}
              title="Add to Wishlist"
            >
              <Heart className="h-4 w-4" />
            </Button>
          </div>

          {/* Out of stock overlay */}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
              <span className="text-background font-semibold px-3 py-1 bg-destructive rounded-full text-sm">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className={cn("p-4", variant === 'compact' && "flex-1")}>
          {/* Vendor */}
          {vendor && (
            <p className="text-xs text-muted-foreground mb-1 truncate">
              {vendor.name}
              {vendor.isVerified && (
                <span className="ml-1 text-primary">✓</span>
              )}
            </p>
          )}

          {/* Product name */}
          <h3 className="font-medium text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <Star className="h-4 w-4 fill-accent-foreground text-accent-foreground" />
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
          </div>

          {/* Price */}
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

          {/* Add to cart button - visible on mobile */}
          {variant === 'default' && (
            <Button
              className="w-full mt-4 md:opacity-0 md:group-hover:opacity-100 transition-opacity"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Add to Cart
            </Button>
          )}
        </div>
      </Link>

      <QuickViewModal 
        product={product} 
        open={quickViewOpen} 
        onOpenChange={setQuickViewOpen} 
      />
    </>
  );
}
