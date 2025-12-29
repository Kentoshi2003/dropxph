import { useMutation } from '@tanstack/react-query';
import { api } from '@/services/api';

export function useCreateOrder() {
    return useMutation({
        mutationFn: (orderData: any) => api.orders.create(orderData),
    });
}
