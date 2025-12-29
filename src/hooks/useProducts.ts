import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';

export interface ProductFilters {
    category?: string;
    vendorId?: string;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    rating?: number;
    brands?: string[];
    sortBy?: string;
}

export function useProducts(filters?: ProductFilters) {
    return useQuery({
        queryKey: ['products', filters],
        queryFn: () => api.products.getAll(filters),
    });
}

export function useProduct(slug?: string) {
    return useQuery({
        queryKey: ['product', slug],
        queryFn: () => {
            if (!slug) throw new Error('Slug is required');
            return api.products.get(slug);
        },
        enabled: !!slug,
    });
}

export function useRelatedProducts(category?: string, currentId?: string) {
    return useQuery({
        queryKey: ['related-products', category, currentId],
        queryFn: () => {
            if (!category || !currentId) return [];
            return api.products.getRelated(category, currentId);
        },
        enabled: !!category && !!currentId,
    });
}

export function useVendor(id?: string) {
    return useQuery({
        queryKey: ['vendor', id],
        queryFn: () => {
            if (!id) return null;
            return api.vendors.getById(id);
        },
        enabled: !!id,
    });
}

export function useProductReviews(productId?: string) {
    return useQuery({
        queryKey: ['reviews', productId],
        queryFn: () => {
            if (!productId) return [];
            return api.products.getReviews(productId);
        },
        enabled: !!productId,
    });
}

export function useFeaturedProducts() {
    return useQuery({
        queryKey: ['products', 'featured'],
        queryFn: () => api.products.getFeatured(),
    });
}

export function useTopVendors() {
    return useQuery({
        queryKey: ['vendors', 'top'],
        queryFn: () => api.vendors.getTop(),
    });
}
