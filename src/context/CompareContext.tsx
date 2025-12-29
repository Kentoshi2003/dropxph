import { createContext, useContext, useState, ReactNode } from 'react';
import { Product } from '@/types';
import { products } from '@/data/mockData';
import { toast } from 'sonner';

interface CompareContextType {
  compareItems: string[];
  addToCompare: (productId: string) => void;
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  isInCompare: (productId: string) => boolean;
  getCompareProducts: () => Product[];
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [compareItems, setCompareItems] = useState<string[]>([]);

  const addToCompare = (productId: string) => {
    if (compareItems.includes(productId)) {
      toast.info('Product already in comparison');
      return;
    }
    if (compareItems.length >= 3) {
      toast.error('You can only compare up to 3 products');
      return;
    }
    setCompareItems(prev => [...prev, productId]);
    toast.success('Added to comparison');
  };

  const removeFromCompare = (productId: string) => {
    setCompareItems(prev => prev.filter(id => id !== productId));
  };

  const clearCompare = () => {
    setCompareItems([]);
  };

  const isInCompare = (productId: string) => {
    return compareItems.includes(productId);
  };

  const getCompareProducts = () => {
    return compareItems
      .map(id => products.find(p => p.id === id))
      .filter((p): p is Product => p !== undefined);
  };

  return (
    <CompareContext.Provider value={{
      compareItems,
      addToCompare,
      removeFromCompare,
      clearCompare,
      isInCompare,
      getCompareProducts,
    }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
}
