import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingCart, Heart, ChevronLeft, ChevronRight, Truck, Shield, ExternalLink, GitCompare } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Product } from '@/types';
import { vendors } from '@/data/mockData';
import { useCart } from '@/context/CartContext';
import { useCompare } from '@/context/CompareContext';
import { StarRating } from '@/components/StarRating';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

interface QuickViewModalProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuickViewModal({ product, open, onOpenChange }: QuickViewModalProps) {
  const { addToCart } = useCart();
  const { addToCompare, isInCompare } = useCompare();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});

  if (!product) return null;

  const vendor = vendors.find(v => v.id === product.vendorId);
  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    const variantString = Object.values(selectedVariants).join(', ');
    addToCart(product.id, quantity, variantString || undefined);
    onOpenChange(false);
  };

  const handlePrevImage = () => {
    setSelectedImage(i => i === 0 ? product.images.length - 1 : i - 1);
  };

  const handleNextImage = () => {
    setSelectedImage(i => i === product.images.length - 1 ? 0 : i + 1);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden">
        <VisuallyHidden>
          <DialogTitle>Quick view: {product.name}</DialogTitle>
        </VisuallyHidden>
        <div className="grid md:grid-cols-2">
          {/* Image Gallery */}
          <div className="relative bg-muted/30">
            <div className="aspect-square relative">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {discount > 0 && (
                <Badge className="absolute top-4 left-4 bg-destructive text-destructive-foreground">
                  -{discount}%
                </Badge>
              )}
              {product.images.length > 1 && (
                <>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full h-8 w-8"
                    onClick={handlePrevImage}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full h-8 w-8"
                    onClick={handleNextImage}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2 p-4 overflow-auto">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 shrink-0 ${
                      selectedImage === i ? 'border-primary' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="p-6 flex flex-col max-h-[80vh] overflow-y-auto">
            {/* Vendor */}
            {vendor && (
              <Link 
                to={`/shop/${vendor.slug}`} 
                className="inline-flex items-center gap-2 mb-3 hover:text-primary text-sm"
                onClick={() => onOpenChange(false)}
              >
                <img src={vendor.logo} alt={vendor.name} className="w-6 h-6 rounded-full object-cover" />
                <span className="font-medium">{vendor.name}</span>
                {vendor.isVerified && <Badge variant="secondary" className="text-xs">Verified</Badge>}
              </Link>
            )}

            <h2 className="text-xl font-bold mb-3">{product.name}</h2>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <StarRating rating={product.rating} />
              <span className="font-medium text-sm">{product.rating}</span>
              <span className="text-muted-foreground text-sm">({product.reviewCount} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl font-bold text-primary">₱{product.price.toLocaleString()}</span>
              {product.compareAtPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  ₱{product.compareAtPrice.toLocaleString()}
                </span>
              )}
            </div>

            {/* Stock */}
            <div className="mb-4">
              {product.stock > 0 ? (
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  {product.stock} in stock
                </Badge>
              ) : (
                <Badge variant="destructive">Out of Stock</Badge>
              )}
            </div>

            <Separator className="my-4" />

            {/* Description */}
            <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
              {product.description}
            </p>

            {/* Variants */}
            {product.variants?.map(variant => (
              <div key={variant.id} className="mb-4">
                <p className="text-sm font-medium mb-2">{variant.name}</p>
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
            <div className="mb-4">
              <p className="text-sm font-medium mb-2">Quantity</p>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-border rounded-lg">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9"
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-10 text-center font-medium">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9"
                    onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <span className="text-sm text-muted-foreground">{product.stock} available</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-auto pt-4">
              <Button 
                className="flex-1" 
                onClick={handleAddToCart} 
                disabled={product.stock === 0}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add to Cart
              </Button>
              <Button 
                variant={isInCompare(product.id) ? "default" : "outline"} 
                size="icon"
                onClick={() => addToCompare(product.id)}
                title="Add to Compare"
              >
                <GitCompare className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" title="Add to Wishlist">
                <Heart className="h-4 w-4" />
              </Button>
            </div>

            {/* View Full Details */}
            <Link 
              to={`/product/${product.slug}`}
              onClick={() => onOpenChange(false)}
              className="mt-4 text-center"
            >
              <Button variant="ghost" className="w-full text-primary">
                View Full Details <ExternalLink className="h-4 w-4 ml-2" />
              </Button>
            </Link>

            {/* Features */}
            <div className="flex items-center gap-6 mt-4 pt-4 border-t border-border text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Truck className="h-4 w-4 text-primary" />
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center gap-1">
                <Shield className="h-4 w-4 text-primary" />
                <span>Buyer Protection</span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
