import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { categories, products } from '@/data/mockData';

// Category images mapping
const categoryImages: Record<string, string> = {
  electronics: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop',
  fashion: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop',
  'home-living': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
  beauty: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop',
  sports: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400&h=300&fit=crop',
  'toys-games': 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=300&fit=crop',
  automotive: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop',
  gadgets: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=300&fit=crop',
};

// Get featured products for a category
const getFeaturedProducts = (categoryName: string, limit: number = 3) => {
  return products
    .filter(p => p.category.toLowerCase() === categoryName.toLowerCase())
    .slice(0, limit);
};

export function MegaMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsOpen(true);
    if (!activeCategory && categories.length > 0) {
      setActiveCategory(categories[0].slug);
    }
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
      setActiveCategory(null);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const activeCategoryData = categories.find(c => c.slug === activeCategory);
  const featuredProducts = activeCategory 
    ? getFeaturedProducts(activeCategoryData?.name || '', 3) 
    : [];

  return (
    <div
      ref={menuRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Button
        variant="ghost"
        size="sm"
        className={`gap-1 text-sm font-medium transition-colors ${isOpen ? 'text-primary' : ''}`}
      >
        Categories 
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </Button>

      {/* Mega Menu Dropdown */}
      {isOpen && (
        <div 
          className="absolute left-1/2 -translate-x-1/2 top-full pt-2 z-50 animate-fade-in"
          style={{ width: 'min(900px, 90vw)' }}
        >
          <div className="bg-popover border border-border rounded-xl shadow-2xl overflow-hidden">
            <div className="flex">
              {/* Categories List */}
              <div className="w-56 bg-muted/30 border-r border-border p-3">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2">
                  Browse Categories
                </p>
                <nav className="space-y-0.5">
                  {categories.map((category) => (
                    <Link
                      key={category.id}
                      to={`/products?category=${category.slug}`}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        activeCategory === category.slug
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-muted text-foreground'
                      }`}
                      onMouseEnter={() => setActiveCategory(category.slug)}
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="text-lg">{category.icon}</span>
                      <span className="flex-1">{category.name}</span>
                      <span className={`text-xs ${activeCategory === category.slug ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                        {category.productCount}
                      </span>
                    </Link>
                  ))}
                </nav>
              </div>

              {/* Category Content */}
              <div className="flex-1 p-5">
                {activeCategoryData && (
                  <div className="animate-fade-in">
                    {/* Category Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                          <span className="text-xl">{activeCategoryData.icon}</span>
                          {activeCategoryData.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {activeCategoryData.productCount} products available
                        </p>
                      </div>
                      <Link
                        to={`/products?category=${activeCategoryData.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="text-sm text-primary font-medium hover:underline flex items-center gap-1"
                      >
                        View All <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {/* Category Image */}
                      <div className="relative rounded-xl overflow-hidden group">
                        <img
                          src={categoryImages[activeCategoryData.slug] || categoryImages.electronics}
                          alt={activeCategoryData.name}
                          className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
                        <div className="absolute bottom-3 left-3 right-3">
                          <p className="text-sm font-semibold text-foreground">
                            Shop {activeCategoryData.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Discover trending products
                          </p>
                        </div>
                      </div>

                      {/* Featured Products */}
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                          Featured Products
                        </p>
                        {featuredProducts.length > 0 ? (
                          <div className="space-y-2">
                            {featuredProducts.map((product) => (
                              <Link
                                key={product.id}
                                to={`/products/${product.slug}`}
                                onClick={() => setIsOpen(false)}
                                className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors group"
                              >
                                <img
                                  src={product.images[0]}
                                  alt={product.name}
                                  className="w-12 h-12 object-cover rounded-lg"
                                />
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
                                    {product.name}
                                  </p>
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-semibold text-primary">
                                      ₱{product.price.toLocaleString()}
                                    </span>
                                    {product.compareAtPrice && (
                                      <span className="text-xs text-muted-foreground line-through">
                                        ₱{product.compareAtPrice.toLocaleString()}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-muted-foreground py-4">
                            No featured products yet
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Quick Links */}
                    <div className="mt-4 pt-4 border-t border-border flex items-center gap-4 flex-wrap">
                      <span className="text-xs text-muted-foreground">Popular:</span>
                      <Link
                        to={`/products?category=${activeCategoryData.slug}&sort=popular`}
                        onClick={() => setIsOpen(false)}
                        className="text-xs px-2.5 py-1 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                      >
                        Best Sellers
                      </Link>
                      <Link
                        to={`/products?category=${activeCategoryData.slug}&sort=newest`}
                        onClick={() => setIsOpen(false)}
                        className="text-xs px-2.5 py-1 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                      >
                        New Arrivals
                      </Link>
                      <Link
                        to={`/products?category=${activeCategoryData.slug}&sale=true`}
                        onClick={() => setIsOpen(false)}
                        className="text-xs px-2.5 py-1 rounded-full bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"
                      >
                        On Sale
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}