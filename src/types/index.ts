// Core types for the multi-vendor dropshipping platform

export interface Vendor {
  id: string;
  name: string;
  slug: string;
  logo: string;
  coverImage: string;
  description: string;
  rating: number;
  totalSales: number;
  totalProducts: number;
  isVerified: boolean;
  isActive: boolean;
  vacationMode: boolean;
  joinedDate: string;
  categories: string[];
  location: string;
}

export interface Product {
  id: string;
  vendorId: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  brand?: string;
  images: string[];
  category: string;
  tags: string[];
  stock: number;
  rating: number;
  reviewCount: number;
  isActive: boolean;
  variants?: ProductVariant[];
  createdAt: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  options: string[];
  priceModifier: number;
  stock: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
  variant?: string;
}

export interface Order {
  id: string;
  customerId: string;
  vendorId: string;
  items: OrderItem[];
  status: OrderStatus;
  total: number;
  shippingAddress: Address;
  paymentMethod: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  variant?: string;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded'
  | 'disputed';

export interface Address {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
}

export interface Review {
  id: string;
  productId: string;
  customerId: string;
  customerName: string;
  rating: number;
  comment: string;
  images?: string[];
  isVerified: boolean;
  isApproved: boolean;
  vendorReply?: string;
  createdAt: string;
}

export interface Wallet {
  vendorId: string;
  balance: number;
  pendingBalance: number;
  totalEarnings: number;
  transactions: Transaction[];
}

export interface Transaction {
  id: string;
  type: 'sale' | 'payout' | 'refund' | 'fee';
  amount: number;
  description: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt: string;
}

export interface Dispute {
  id: string;
  orderId: string;
  customerId: string;
  vendorId: string;
  reason: string;
  description: string;
  status: 'open' | 'investigating' | 'resolved' | 'closed';
  resolution?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  userType: 'customer' | 'vendor';
  subject: string;
  description: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high';
  messages: TicketMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface TicketMessage {
  id: string;
  senderId: string;
  senderType: 'user' | 'admin';
  message: string;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'customer' | 'vendor' | 'admin';
  avatar?: string;
  vendorId?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  productCount: number;
  banner?: string;
  description?: string;
}
