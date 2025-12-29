import { Link } from 'react-router-dom';
import { X, GitCompare, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCompare } from '@/context/CompareContext';

export function CompareBar() {
  const { compareItems, getCompareProducts, removeFromCompare, clearCompare } = useCompare();
  const products = getCompareProducts();

  if (compareItems.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-lg animate-slide-in-right">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <GitCompare className="h-5 w-5 text-primary" />
            <span className="font-medium text-sm">
              Compare ({compareItems.length}/3)
            </span>
          </div>

          <div className="flex items-center gap-3 flex-1 justify-center">
            {products.map(product => (
              <div 
                key={product.id} 
                className="relative flex items-center gap-2 bg-muted/50 rounded-lg p-2 pr-8"
              >
                <img 
                  src={product.images[0]} 
                  alt={product.name}
                  className="w-10 h-10 rounded object-cover"
                />
                <span className="text-sm font-medium max-w-[120px] truncate hidden sm:block">
                  {product.name}
                </span>
                <button
                  onClick={() => removeFromCompare(product.id)}
                  className="absolute top-1 right-1 p-1 hover:bg-destructive/20 rounded-full transition-colors"
                >
                  <X className="h-3 w-3 text-muted-foreground hover:text-destructive" />
                </button>
              </div>
            ))}
            
            {/* Empty slots */}
            {Array.from({ length: 3 - products.length }).map((_, i) => (
              <div 
                key={`empty-${i}`}
                className="w-10 h-10 sm:w-auto sm:h-auto sm:px-4 sm:py-3 border-2 border-dashed border-border rounded-lg flex items-center justify-center"
              >
                <span className="text-xs text-muted-foreground hidden sm:block">Add product</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={clearCompare}
              className="text-muted-foreground"
            >
              <Trash2 className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Clear</span>
            </Button>
            <Button size="sm" asChild disabled={compareItems.length < 2}>
              <Link to="/compare">
                <GitCompare className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Compare Now</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
