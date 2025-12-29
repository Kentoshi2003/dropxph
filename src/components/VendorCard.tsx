import { Link } from 'react-router-dom';
import { Star, MapPin, ShieldCheck, Package } from 'lucide-react';
import { Vendor } from '@/types';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface VendorCardProps {
  vendor: Vendor;
  variant?: 'default' | 'compact' | 'featured';
}

export function VendorCard({ vendor, variant = 'default' }: VendorCardProps) {
  return (
    <Link
      to={`/shop/${vendor.slug}`}
      className={cn(
        "group block bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg",
        variant === 'featured' && "md:flex"
      )}
    >
      {/* Cover image */}
      <div className={cn(
        "relative overflow-hidden",
        variant === 'featured' ? "md:w-1/2 h-48 md:h-auto" : "h-32"
      )}>
        <img
          src={vendor.coverImage}
          alt={vendor.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
        
        {/* Vacation mode badge */}
        {vendor.vacationMode && (
          <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">
            On Vacation
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className={cn(
        "p-4",
        variant === 'featured' && "md:w-1/2 md:p-6 flex flex-col justify-center"
      )}>
        {/* Logo and name */}
        <div className="flex items-center gap-3 -mt-10 relative z-10 mb-3">
          <img
            src={vendor.logo}
            alt={vendor.name}
            className="w-16 h-16 rounded-xl border-4 border-card object-cover shadow-md"
          />
          <div className={cn(variant === 'featured' ? "" : "mt-8")}>
            <div className="flex items-center gap-2">
              <h3 className={cn(
                "font-semibold text-foreground group-hover:text-primary transition-colors",
                variant === 'featured' ? "text-xl" : "text-lg"
              )}>
                {vendor.name}
              </h3>
              {vendor.isVerified && (
                <ShieldCheck className="h-5 w-5 text-primary fill-primary/20" />
              )}
            </div>
          </div>
        </div>

        {/* Description - only for featured */}
        {variant === 'featured' && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {vendor.description}
          </p>
        )}

        {/* Stats */}
        <div className={cn(
          "flex items-center gap-4 text-sm",
          variant === 'compact' && "mt-2"
        )}>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-accent-foreground text-accent-foreground" />
            <span className="font-medium">{vendor.rating}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Package className="h-4 w-4" />
            <span>{vendor.totalProducts} products</span>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1 mt-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{vendor.location}</span>
        </div>

        {/* Categories */}
        {variant !== 'compact' && (
          <div className="flex flex-wrap gap-2 mt-3">
            {vendor.categories.slice(0, 3).map((cat) => (
              <Badge key={cat} variant="secondary" className="text-xs">
                {cat}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
