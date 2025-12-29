import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, Grid, List, SlidersHorizontal, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Slider } from '@/components/ui/slider';
import { ProductCard } from '@/components/ProductCard';
import { useProducts, ProductFilters } from '@/hooks/useProducts';
import { categories } from '@/data/mockData';
import { EmptyState } from '@/components/StateComponents';
import { SEO } from '@/components/SEO';
import { ParallaxSection } from '@/components/ui/ParallaxSection';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  // Filters State
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState('newest');

  // Initialize filters from URL
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategories([categoryParam]);
    } else {
      setSelectedCategories([]);
    }
  }, [searchParams]);

  const searchQuery = searchParams.get('search') || undefined;

  // Fetch Products with Filters
  const filters: ProductFilters = {
    search: searchQuery,
    category: selectedCategories.length === 1 ? selectedCategories[0] : undefined, // API currently supports single category strict filtering for simplicity, or we can update API
    minPrice: priceRange.min || undefined,
    maxPrice: priceRange.max || undefined,
    rating: minRating > 0 ? minRating : undefined,
    brands: selectedBrands.length > 0 ? selectedBrands : undefined,
    sortBy
  };

  const { data: products = [], isLoading } = useProducts(filters);

  // Derive unique brands from all products (for sidebar options)
  // In a real app, we'd have a separate useBrands hook
  const availableBrands = useMemo(() => {
    const brands = new Set<string>();
    products.forEach(p => {
      if (p.brand) brands.add(p.brand);
      // Fallback to tags if brand not set, or just skip
    });
    return Array.from(brands);
  }, [products]);

  const currentCategory = selectedCategories.length === 1 
    ? categories.find(c => c.slug === selectedCategories[0]) 
    : null;

  const toggleCategory = (slug: string) => {
    const newCategories = selectedCategories.includes(slug)
      ? selectedCategories.filter(c => c !== slug)
      : [...selectedCategories, slug];
    
    setSelectedCategories(newCategories);
    
    // Update URL if single selection to keep it sync
    if (newCategories.length === 1) {
      setSearchParams({ category: newCategories[0] });
    } else {
      const newParams = new URLSearchParams(searchParams);
      newParams.delete('category');
      setSearchParams(newParams);
    }
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const FilterSidebar = () => (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Categories</h3>
        <div className="space-y-2">
          {categories.map(cat => (
            <div key={cat.id} className="flex items-center space-x-2">
              <Checkbox 
                id={`cat-${cat.id}`}
                checked={selectedCategories.includes(cat.slug)}
                onCheckedChange={() => toggleCategory(cat.slug)}
              />
              <label 
                htmlFor={`cat-${cat.id}`} 
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-2 cursor-pointer w-full"
              >
                <span>{cat.icon}</span>
                <span className="flex-1">{cat.name}</span>
                <span className="text-xs text-muted-foreground">({cat.productCount})</span>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Price Range</h3>
        <div className="px-2">
          <Slider
            defaultValue={[0, 10000]}
            max={20000}
            step={100}
            value={[priceRange.min, priceRange.max]}
            onValueChange={([min, max]) => setPriceRange({ min, max })}
            className="mb-4"
          />
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground">Min</span>
              <Input
                type="number"
                value={priceRange.min}
                onChange={e => setPriceRange(prev => ({ ...prev, min: Number(e.target.value) }))}
                className="h-8"
              />
            </div>
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground">Max</span>
              <Input
                type="number"
                value={priceRange.max}
                onChange={e => setPriceRange(prev => ({ ...prev, max: Number(e.target.value) }))}
                className="h-8"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Brands */}
      {availableBrands.length > 0 && (
        <div>
          <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Brands</h3>
          <div className="space-y-2">
            {availableBrands.map(brand => (
              <div key={brand} className="flex items-center space-x-2">
                <Checkbox 
                  id={`brand-${brand}`}
                  checked={selectedBrands.includes(brand)}
                  onCheckedChange={() => toggleBrand(brand)}
                />
                <label 
                  htmlFor={`brand-${brand}`} 
                  className="text-sm font-medium leading-none cursor-pointer"
                >
                  {brand}
                </label>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Rating */}
      <div>
        <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Rating</h3>
        <div className="space-y-2">
          {[4, 3, 2, 1].map(rating => (
            <div 
              key={rating} 
              className={`flex items-center gap-2 cursor-pointer p-2 rounded-md hover:bg-muted ${minRating === rating ? 'bg-muted' : ''}`}
              onClick={() => setMinRating(prev => prev === rating ? 0 : rating)}
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-4 w-4 ${i < rating ? 'fill-primary text-primary' : 'text-muted-foreground'}`} 
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">& Up</span>
            </div>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      <Button
        variant="outline"
        className="w-full"
        onClick={() => {
          setSelectedCategories([]);
          setPriceRange({ min: 0, max: 10000 });
          setSelectedBrands([]);
          setMinRating(0);
          setSearchParams({});
        }}
      >
        Clear All Filters
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen page-transition">
      <SEO 
        title={currentCategory ? `${currentCategory.name} - Drop X PH` : "All Products - Drop X PH"}
        description={currentCategory?.description || "Browse our extensive collection of products."}
      />
      
      {/* Category Banner (Storefront Header) */}
      {currentCategory && (
        <ParallaxSection 
          backgroundImage={currentCategory.banner || "https://images.unsplash.com/photo-1557821552-17105176677c?w=1600&h=400&fit=crop"}
          className="h-[400px]"
          speed={0.5}
        >
          <div className="relative container mx-auto px-4 h-full flex flex-col justify-center text-white">
            <div className="flex items-center gap-6 mb-4 animate-fade-in-up">
              <span className="text-7xl drop-shadow-lg">{currentCategory.icon}</span>
              <div>
                <h1 className="text-6xl font-bold mb-4 text-shadow-lg">Drop X {currentCategory.name} Store</h1>
                <p className="text-xl text-white/90 max-w-2xl font-medium drop-shadow-md">{currentCategory.description}</p>
              </div>
            </div>
            
            {/* Quick Category Stats/Sub-nav */}
            <div className="flex gap-8 mt-8 text-base font-semibold backdrop-blur-md bg-black/20 p-4 rounded-xl inline-flex w-fit">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
                {currentCategory.productCount} Products
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                Verified Vendors
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)]" />
                24/7 Support
              </div>
            </div>
          </div>
        </ParallaxSection>
      )}

      <div className="container mx-auto px-4 py-8">
        {/* Header (if no banner) */}
        {!currentCategory && (
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              {searchQuery ? `Search results for "${searchQuery}"` : 'All Products'}
            </h1>
            <p className="text-muted-foreground">
              {products.length} products found
            </p>
          </div>
        )}

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-72 shrink-0 sticky top-24 self-start h-[calc(100vh-8rem)] overflow-y-auto pr-4 custom-scrollbar">
            <FilterSidebar />
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-wrap gap-4 items-center justify-between mb-6 p-4 bg-card rounded-xl border border-border shadow-sm">
              {/* Mobile Filter Button */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden">
                    <SlidersHorizontal className="h-4 w-4 mr-2" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] sm:w-[400px] overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <FilterSidebar />
                  </div>
                </SheetContent>
              </Sheet>

              {/* Sort */}
              <div className="flex items-center gap-2 ml-auto">
                <span className="text-sm text-muted-foreground hidden sm:inline">Sort by:</span>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* View Mode */}
              <div className="flex gap-1 bg-muted p-1 rounded-lg">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="icon"
                  className="h-8 w-8 rounded-md"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="icon"
                  className="h-8 w-8 rounded-md"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Products Grid */}
            {isLoading ? (
               <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                 {[...Array(8)].map((_, i) => (
                   <div key={i} className="aspect-[3/4] bg-muted/30 rounded-xl animate-pulse" />
                 ))}
               </div>
            ) : products.length === 0 ? (
              <EmptyState
                icon={<Filter className="h-12 w-12 text-muted-foreground/50" />}
                title="No products found"
                description="Try adjusting your filters or search terms for better results."
                action={
                  <Button onClick={() => {
                    setSelectedCategories([]);
                    setPriceRange({ min: 0, max: 10000 });
                    setSearchParams({});
                  }}>
                    Clear All Filters
                  </Button>
                }
              />
            ) : (
              <div className={
                viewMode === 'grid'
                  ? "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6"
                  : "space-y-6"
              }>
                {products.map(product => (
                  <div 
                    key={product.id} 
                    className="group"
                  >
                    <ProductCard
                      product={product}
                      variant={viewMode === 'list' ? 'compact' : 'default'}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
