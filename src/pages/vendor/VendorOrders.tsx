import { useState } from 'react';
import { Search, Eye, Truck, Check, X, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { orders } from '@/data/mockData';
import { Order } from '@/types';
import { toast } from 'sonner';

const statusColors: Record<string, string> = {
  pending: 'bg-muted text-muted-foreground',
  confirmed: 'bg-secondary/50 text-secondary-foreground',
  processing: 'bg-accent text-accent-foreground',
  shipped: 'bg-primary/20 text-primary',
  delivered: 'bg-primary text-primary-foreground',
  cancelled: 'bg-destructive/10 text-destructive',
  refunded: 'bg-destructive/10 text-destructive',
  disputed: 'bg-destructive text-destructive-foreground',
};

export default function VendorOrders() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const vendorOrders = orders.filter(o => o.vendorId === 'v1');
  const filteredOrders = vendorOrders
    .filter(o => {
      if (searchQuery) {
        return o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
          o.shippingAddress.fullName.toLowerCase().includes(searchQuery.toLowerCase());
      }
      return true;
    })
    .filter(o => statusFilter === 'all' || o.status === statusFilter);

  const handleUpdateStatus = (orderId: string, status: string) => {
    toast.success(`Order status updated to ${status}`);
    setSelectedOrder(null);
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Orders</h1>
        <p className="text-muted-foreground">Manage and fulfill customer orders</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search orders..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="processing">Processing</SelectItem>
            <SelectItem value="shipped">Shipped</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Orders Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/30">
              <tr>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Order ID</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Customer</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Items</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Total</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Payment</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Date</th>
                <th className="text-right py-4 px-4 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map(order => (
                <tr key={order.id} className="border-t border-border hover:bg-muted/20">
                  <td className="py-4 px-4 font-mono text-sm">{order.id}</td>
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-medium">{order.shippingAddress.fullName}</p>
                      <p className="text-sm text-muted-foreground">{order.shippingAddress.city}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4">{order.items.length} items</td>
                  <td className="py-4 px-4 font-medium">₱{order.total.toLocaleString()}</td>
                  <td className="py-4 px-4 capitalize">{order.paymentMethod.replace('_', ' ')}</td>
                  <td className="py-4 px-4">
                    <Badge className={statusColors[order.status]}>
                      {order.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-4 text-muted-foreground">{order.createdAt}</td>
                  <td className="py-4 px-4">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => setSelectedOrder(order)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      {order.status === 'processing' && (
                        <Button variant="ghost" size="icon" onClick={() => handleUpdateStatus(order.id, 'shipped')}>
                          <Truck className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Order {selectedOrder?.id}</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-6 mt-4">
              {/* Status */}
              <div className="flex items-center justify-between">
                <Badge className={statusColors[selectedOrder.status]} size-lg>
                  {selectedOrder.status}
                </Badge>
                <div className="flex gap-2">
                  {selectedOrder.status === 'pending' && (
                    <>
                      <Button size="sm" onClick={() => handleUpdateStatus(selectedOrder.id, 'confirmed')}>
                        <Check className="h-4 w-4 mr-1" /> Confirm
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleUpdateStatus(selectedOrder.id, 'cancelled')}>
                        <X className="h-4 w-4 mr-1" /> Cancel
                      </Button>
                    </>
                  )}
                  {selectedOrder.status === 'confirmed' && (
                    <Button size="sm" onClick={() => handleUpdateStatus(selectedOrder.id, 'processing')}>
                      <Package className="h-4 w-4 mr-1" /> Start Processing
                    </Button>
                  )}
                  {selectedOrder.status === 'processing' && (
                    <Button size="sm" onClick={() => handleUpdateStatus(selectedOrder.id, 'shipped')}>
                      <Truck className="h-4 w-4 mr-1" /> Mark as Shipped
                    </Button>
                  )}
                </div>
              </div>

              {/* Items */}
              <div>
                <h4 className="font-medium mb-3">Order Items</h4>
                <div className="space-y-3">
                  {selectedOrder.items.map((item, i) => (
                    <div key={i} className="flex justify-between p-3 bg-muted/30 rounded-lg">
                      <div>
                        <p className="font-medium">{item.productName}</p>
                        {item.variant && <p className="text-sm text-muted-foreground">{item.variant}</p>}
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-medium">₱{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping */}
              <div>
                <h4 className="font-medium mb-3">Shipping Address</h4>
                <div className="p-3 bg-muted/30 rounded-lg text-sm">
                  <p className="font-medium">{selectedOrder.shippingAddress.fullName}</p>
                  <p>{selectedOrder.shippingAddress.street}</p>
                  <p>{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.province}</p>
                  <p>{selectedOrder.shippingAddress.postalCode}</p>
                  <p>{selectedOrder.shippingAddress.phone}</p>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center p-4 bg-primary/5 rounded-lg">
                <span className="font-medium">Total</span>
                <span className="text-xl font-bold text-primary">₱{selectedOrder.total.toLocaleString()}</span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
