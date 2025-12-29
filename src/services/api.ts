import { mockApi, users } from '@/data/mockData';
import { Product, Vendor, Order, Review } from '@/types';

// Configuration
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true' || true; // Default to true for now until backend is ready
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Simulate network delay for mock
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Real API Implementation
const realApi = {
    products: {
        getAll: async (filters?: any) => {
            const params = new URLSearchParams(filters);
            const response = await fetch(`${API_BASE_URL}/products?${params}`);
            if (!response.ok) throw new Error('Failed to fetch products');
            return response.json();
        },
        get: async (slug: string) => {
            const response = await fetch(`${API_BASE_URL}/products/${slug}`);
            if (!response.ok) throw new Error('Failed to fetch product');
            return response.json();
        },
        getReviews: async (productId: string) => {
            const response = await fetch(`${API_BASE_URL}/products/${productId}/reviews`);
            if (!response.ok) throw new Error('Failed to fetch reviews');
            return response.json();
        },
        getRelated: async (category: string, currentId: string) => {
            const response = await fetch(`${API_BASE_URL}/products/related?category=${category}&exclude=${currentId}`);
            if (!response.ok) throw new Error('Failed to fetch related products');
            return response.json();
        },
        getFeatured: async () => {
            const response = await fetch(`${API_BASE_URL}/products/featured`);
            if (!response.ok) throw new Error('Failed to fetch featured products');
            return response.json();
        }
    },
    vendors: {
        getAll: async () => {
            const response = await fetch(`${API_BASE_URL}/vendors`);
            if (!response.ok) throw new Error('Failed to fetch vendors');
            return response.json();
        },
        get: async (slug: string) => {
            const response = await fetch(`${API_BASE_URL}/vendors/${slug}`);
            if (!response.ok) throw new Error('Failed to fetch vendor');
            return response.json();
        },
        getById: async (id: string) => {
            const response = await fetch(`${API_BASE_URL}/vendors/${id}`);
            if (!response.ok) throw new Error('Failed to fetch vendor');
            return response.json();
        },
        getTop: async () => {
            const response = await fetch(`${API_BASE_URL}/vendors/top`);
            if (!response.ok) throw new Error('Failed to fetch top vendors');
            return response.json();
        }
    },
    orders: {
        create: async (orderData: any) => {
            const response = await fetch(`${API_BASE_URL}/orders`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData)
            });
            if (!response.ok) throw new Error('Failed to create order');
            return response.json();
        },
        getAll: async () => {
            const response = await fetch(`${API_BASE_URL}/orders`);
            if (!response.ok) throw new Error('Failed to fetch orders');
            return response.json();
        }
    },
    users: {
        getAll: async () => {
            const response = await fetch(`${API_BASE_URL}/users`);
            if (!response.ok) throw new Error('Failed to fetch users');
            return response.json();
        }
    }
};

// Mock API Wrapper
const mockApiWrapper = {
    products: {
        getAll: async (filters?: {
            category?: string;
            vendorId?: string;
            search?: string;
            minPrice?: number;
            maxPrice?: number;
            rating?: number;
            brands?: string[];
            sortBy?: string;
        }) => {
            await delay(800);
            let products = await mockApi.getProducts();

            // Apply Filters
            if (filters) {
                if (filters.category) {
                    products = products.filter(p => p.category.toLowerCase() === filters.category!.toLowerCase());
                }
                if (filters.vendorId) {
                    products = products.filter(p => p.vendorId === filters.vendorId);
                }
                if (filters.search) {
                    const search = filters.search.toLowerCase();
                    products = products.filter(p =>
                        p.name.toLowerCase().includes(search) ||
                        p.description.toLowerCase().includes(search) ||
                        p.brand?.toLowerCase().includes(search)
                    );
                }
                if (filters.minPrice !== undefined) {
                    products = products.filter(p => p.price >= filters.minPrice!);
                }
                if (filters.maxPrice !== undefined) {
                    products = products.filter(p => p.price <= filters.maxPrice!);
                }
                if (filters.rating !== undefined) {
                    products = products.filter(p => p.rating >= filters.rating!);
                }
                if (filters.brands && filters.brands.length > 0) {
                    products = products.filter(p => p.brand && filters.brands!.includes(p.brand));
                }

                // Apply Sorting
                if (filters.sortBy) {
                    switch (filters.sortBy) {
                        case 'price-low':
                            products.sort((a, b) => a.price - b.price);
                            break;
                        case 'price-high':
                            products.sort((a, b) => b.price - a.price);
                            break;
                        case 'rating':
                            products.sort((a, b) => b.rating - a.rating);
                            break;
                        case 'newest':
                        default:
                            products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
                    }
                }
            }

            return products;
        },
        get: async (slug: string) => {
            await delay(500);
            const products = await mockApi.getProducts();
            return products.find(p => p.slug === slug);
        },
        getReviews: async (productId: string) => {
            await delay(500);
            return mockApi.getProductReviews(productId);
        },
        getRelated: async (category: string, currentId: string) => {
            await delay(500);
            const products = await mockApi.getProducts({ category });
            return products.filter(p => p.id !== currentId).slice(0, 4);
        },
        getFeatured: async () => {
            await delay(600);
            const products = await mockApi.getProducts();
            return products.slice(0, 8);
        }
    },
    vendors: {
        getAll: async () => {
            await delay(600);
            return mockApi.getVendors();
        },
        get: async (slug: string) => {
            await delay(500);
            const vendors = await mockApi.getVendors();
            return vendors.find(v => v.slug === slug);
        },
        getById: async (id: string) => {
            await delay(500);
            const vendors = await mockApi.getVendors();
            return vendors.find(v => v.id === id);
        },
        getTop: async () => {
            await delay(600);
            const vendors = await mockApi.getVendors();
            return vendors.filter(v => v.rating >= 4.5 && v.isVerified).slice(0, 4);
        }
    },
    orders: {
        create: async (orderData: any) => {
            await delay(1500);
            return {
                id: `ord_${Math.random().toString(36).substr(2, 9)}`,
                status: 'pending',
                createdAt: new Date().toISOString(),
                ...orderData
            };
        },
        getAll: async () => {
            await delay(1000);
            return mockApi.getOrders();
        }
    },
    users: {
        getAll: async () => {
            await delay(500);
            return users;
        }
    }
};

export const api = USE_MOCK ? mockApiWrapper : realApi;
