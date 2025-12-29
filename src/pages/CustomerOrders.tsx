import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, 
  Truck, 
  CheckCircle, 
  Clock, 
  XCircle,
  ChevronRight,
  Eye,
  RotateCcw,
  MessageSquare,
  MapPin,
  Calendar,
  CreditCard
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { orders, vendors, products } from '@/data/mockData';
import { Order, OrderStatus } from '@/types';
import { EmptyState } from '@/components/StateComponents';
import { toast } from 'sonner';

const statusConfig: Record<OrderStatus, { icon: React.ElementType; color: string; label: string }> = {
  pending: { icon: Clock, color: 'bg-muted text-muted-foreground', label: 'Pending' },
  confirmed: { icon: CheckCircle, color: 'bg-secondary/50 text-secondary-foreground', label: 'Confirmed' },
  processing: { icon: Package, color: 'bg-accent text-accent-foreground', label: 'Processing' },
  shipped: { icon: Truck, color: 'bg-primary/20 text-primary', label: 'Shipped' },
  delivered: { icon: CheckCircle, color: 'bg-primary text-primary-foreground', label: 'Delivered' },
  cancelled: { icon: XCircle, color: 'bg-destructive/10 text-destructive', label: 'Cancelled' },
  refunded: { icon: RotateCcw, color: 'bg-destructive/10 text-destructive', label: 'Refunded' },
  disputed: { icon: MessageSquare, color: 'bg-destructive text-destructive-foreground', label: 'Disputed' },
};

const trackingSteps = [
  { status: 'pending', label: 'Order Placed' },
  { status: 'confirmed', label: 'Confirmed' },
  { status: 'processing', label: 'Processing' },
  { status: 'shipped', label: 'Shipped' },
  { status: 'delivered', label: 'Delivered' },
];

export default function CustomerOrders() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isRefundOpen, setIsRefundOpen] = useState(false);
  const [isDisputeOpen, setIsDisputeOpen] = useState(false);
  const [refundReason, setRefundReason] = useState('');
  const [refundType, setRefundType] = useState('full');
  const [disputeReason, setDisputeReason] = useState('');
  const [disputeDescription, setDisputeDescription] = useState('');

  // Mock customer orders (in production, filter by logged-in user)
  const customerOrders = orders;

  const activeOrders = customerOrders.filter(o => 
    !['delivered', 'cancelled', 'refunded'].includes(o.status)
  );
  const completedOrders = customerOrders.filter(o => o.status === 'delivered');
  const cancelledOrders = customerOrders.filter(o => 
    ['cancelled', 'refunded', 'disputed'].includes(o.status)
  );

  const getVendor = (vendorId: string) => vendors.find(v => v.id === vendorId);
  const getProduct = (productId: string) => products.find(p => p.id === productId);

  const getStatusIndex = (status: OrderStatus) => {
    const index = trackingSteps.findIndex(s => s.status === status);
    return index >= 0 ? index : 0;
  };

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailOpen(true);
  };

  const handleRequestRefund = (order: Order) => {
    setSelectedOrder(order);
    setIsRefundOpen(true);
  };

  const handleFileDispute = (order: Order) => {
    setSelectedOrder(order);
    setIsDisputeOpen(true);
  };

  const submitRefund = () => {
    if (!refundReason) {
      toast.error('Please select a reason for the refund');
      return;
    }
    toast.success('Refund request submitted successfully!');
    setIsRefundOpen(false);
    setRefundReason('');
    setRefundType('full');
  };

  const submitDispute = () => {
    if (!disputeReason || !disputeDescription) {
      toast.error('Please fill in all fields');
      return;
    }
    toast.success('Dispute filed successfully! Our team will review it shortly.');
    setIsDisputeOpen(false);
    setDisputeReason('');
    setDisputeDescription('');
  };

  const OrderCard = ({ order }: { order: Order }) => {
    const vendor = getVendor(order.vendorId);
    const statusInfo = statusConfig[order.status];
    const StatusIcon = statusInfo.icon;

    return (
      <div className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/30 transition-colors">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
          <div className="flex items-center gap-4">
            <div className="text-sm">
              <span className="text-muted-foreground">Order </span>
              <span className="font-mono font-medium">{order.id}</span>
            </div>
            <Badge className={statusInfo.color}>
              <StatusIcon className="h-3 w-3 mr-1" />
              {statusInfo.label}
            </Badge>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            {order.createdAt}
          </div>
        </div>

        {/* Items */}
        <div className="p-4">
          <div className="space-y-3">
            {order.items.slice(0, 2).map((item, i) => {
              const product = getProduct(item.productId);
              return (
                <div key={i} className="flex gap-4">
                  {product && (
                    <img
                      src={product.images[0]}
                      alt={item.productName}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium line-clamp-1">{item.productName}</p>
                    {item.variant && (
                      <p className="text-sm text-muted-foreground">{item.variant}</p>
                    )}
                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-medium">₱{(item.price * item.quantity).toLocaleString()}</p>
                </div>
              );
            })}
            {order.items.length > 2 && (
              <p className="text-sm text-muted-foreground">
                +{order.items.length - 2} more item(s)
              </p>
            )}
          </div>

          {/* Vendor */}
          {vendor && (
            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
              <img
                src={vendor.logo}
                alt={vendor.name}
                className="w-6 h-6 rounded-full object-cover"
              />
              <span className="text-sm text-muted-foreground">{vendor.name}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-4 border-t border-border bg-muted/20">
          <div>
            <span className="text-sm text-muted-foreground">Total: </span>
            <span className="text-lg font-bold text-primary">₱{order.total.toLocaleString()}</span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => handleViewOrder(order)}>
              <Eye className="h-4 w-4 mr-1" />
              View Details
            </Button>
            {order.status === 'delivered' && (
              <>
                <Button variant="outline" size="sm" onClick={() => handleRequestRefund(order)}>
                  <RotateCcw className="h-4 w-4 mr-1" />
                  Refund
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleFileDispute(order)}>
                  <MessageSquare className="h-4 w-4 mr-1" />
                  Dispute
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Orders</h1>
        <p className="text-muted-foreground">Track your orders and manage returns</p>
      </div>

      <Tabs defaultValue="active" className="space-y-6">
        <TabsList>
          <TabsTrigger value="active">
            Active ({activeOrders.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({completedOrders.length})
          </TabsTrigger>
          <TabsTrigger value="cancelled">
            Cancelled/Refunded ({cancelledOrders.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="active">
          {activeOrders.length === 0 ? (
            <EmptyState
              icon={<Package className="h-8 w-8 text-muted-foreground" />}
              title="No active orders"
              description="Your active orders will appear here"
              action={<Button asChild><Link to="/products">Start Shopping</Link></Button>}
            />
          ) : (
            <div className="space-y-4">
              {activeOrders.map(order => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed">
          {completedOrders.length === 0 ? (
            <EmptyState
              icon={<CheckCircle className="h-8 w-8 text-muted-foreground" />}
              title="No completed orders"
              description="Your delivered orders will appear here"
            />
          ) : (
            <div className="space-y-4">
              {completedOrders.map(order => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="cancelled">
          {cancelledOrders.length === 0 ? (
            <EmptyState
              icon={<XCircle className="h-8 w-8 text-muted-foreground" />}
              title="No cancelled orders"
              description="Your cancelled or refunded orders will appear here"
            />
          ) : (
            <div className="space-y-4">
              {cancelledOrders.map(order => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Order Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-6 mt-4">
              {/* Status Badge */}
              <div className="flex items-center justify-between">
                <Badge className={`${statusConfig[selectedOrder.status].color} text-sm px-3 py-1`}>
                  {statusConfig[selectedOrder.status].label}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  Order {selectedOrder.id}
                </span>
              </div>

              {/* Order Tracking */}
              {!['cancelled', 'refunded', 'disputed'].includes(selectedOrder.status) && (
                <div>
                  <h4 className="font-medium mb-4">Order Tracking</h4>
                  <div className="relative">
                    <div className="flex justify-between">
                      {trackingSteps.map((step, i) => {
                        const currentIndex = getStatusIndex(selectedOrder.status);
                        const isCompleted = i <= currentIndex;
                        const isCurrent = i === currentIndex;
                        return (
                          <div key={step.status} className="flex flex-col items-center flex-1">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 ${
                              isCompleted 
                                ? 'bg-primary text-primary-foreground' 
                                : 'bg-muted text-muted-foreground'
                            } ${isCurrent ? 'ring-4 ring-primary/20' : ''}`}>
                              {isCompleted ? (
                                <CheckCircle className="h-4 w-4" />
                              ) : (
                                <span className="text-xs">{i + 1}</span>
                              )}
                            </div>
                            <p className={`text-xs mt-2 text-center ${
                              isCompleted ? 'text-primary font-medium' : 'text-muted-foreground'
                            }`}>
                              {step.label}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                    {/* Progress Line */}
                    <div className="absolute top-4 left-0 right-0 h-0.5 bg-muted -z-0">
                      <div 
                        className="h-full bg-primary transition-all"
                        style={{ width: `${(getStatusIndex(selectedOrder.status) / (trackingSteps.length - 1)) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Items */}
              <div>
                <h4 className="font-medium mb-3">Items</h4>
                <div className="space-y-3">
                  {selectedOrder.items.map((item, i) => {
                    const product = getProduct(item.productId);
                    return (
                      <div key={i} className="flex gap-4 p-3 bg-muted/30 rounded-lg">
                        {product && (
                          <img
                            src={product.images[0]}
                            alt={item.productName}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                        )}
                        <div className="flex-1">
                          <p className="font-medium">{item.productName}</p>
                          {item.variant && (
                            <p className="text-sm text-muted-foreground">{item.variant}</p>
                          )}
                          <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                        <p className="font-medium">₱{(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Shipping */}
              <div>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Shipping Address
                </h4>
                <div className="p-4 bg-muted/30 rounded-lg text-sm">
                  <p className="font-medium">{selectedOrder.shippingAddress.fullName}</p>
                  <p className="text-muted-foreground">{selectedOrder.shippingAddress.phone}</p>
                  <p className="text-muted-foreground">
                    {selectedOrder.shippingAddress.street}, {selectedOrder.shippingAddress.city}
                  </p>
                  <p className="text-muted-foreground">
                    {selectedOrder.shippingAddress.province} {selectedOrder.shippingAddress.postalCode}
                  </p>
                </div>
              </div>

              {/* Payment */}
              <div>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  Payment
                </h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Method</span>
                    <span className="capitalize">{selectedOrder.paymentMethod.replace('_', ' ')}</span>
                  </div>
                  <div className="flex justify-between text-base font-semibold">
                    <span>Total</span>
                    <span className="text-primary">₱{selectedOrder.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              {selectedOrder.status === 'delivered' && (
                <div className="flex gap-4">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => {
                      setIsDetailOpen(false);
                      handleRequestRefund(selectedOrder);
                    }}
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Request Refund
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => {
                      setIsDetailOpen(false);
                      handleFileDispute(selectedOrder);
                    }}
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    File Dispute
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Refund Request Dialog */}
      <Dialog open={isRefundOpen} onOpenChange={setIsRefundOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request Refund</DialogTitle>
            <DialogDescription>
              Please provide details for your refund request
            </DialogDescription>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4 mt-4">
              <div className="p-4 bg-muted/30 rounded-lg">
                <p className="font-mono text-sm">{selectedOrder.id}</p>
                <p className="font-semibold mt-1">₱{selectedOrder.total.toLocaleString()}</p>
              </div>

              <div>
                <Label>Refund Type</Label>
                <RadioGroup value={refundType} onValueChange={setRefundType} className="mt-2 space-y-2">
                  <Label
                    htmlFor="full"
                    className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer ${
                      refundType === 'full' ? 'border-primary bg-primary/5' : 'border-border'
                    }`}
                  >
                    <RadioGroupItem value="full" id="full" />
                    <div>
                      <p className="font-medium">Full Refund</p>
                      <p className="text-sm text-muted-foreground">Refund entire order amount</p>
                    </div>
                  </Label>
                  <Label
                    htmlFor="partial"
                    className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer ${
                      refundType === 'partial' ? 'border-primary bg-primary/5' : 'border-border'
                    }`}
                  >
                    <RadioGroupItem value="partial" id="partial" />
                    <div>
                      <p className="font-medium">Partial Refund</p>
                      <p className="text-sm text-muted-foreground">Refund specific items only</p>
                    </div>
                  </Label>
                </RadioGroup>
              </div>

              <div>
                <Label htmlFor="refund-reason">Reason for Refund</Label>
                <Select value={refundReason} onValueChange={setRefundReason}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select a reason" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="damaged">Item arrived damaged</SelectItem>
                    <SelectItem value="wrong-item">Received wrong item</SelectItem>
                    <SelectItem value="not-as-described">Item not as described</SelectItem>
                    <SelectItem value="quality">Poor quality</SelectItem>
                    <SelectItem value="changed-mind">Changed my mind</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-4 pt-4">
                <Button variant="outline" className="flex-1" onClick={() => setIsRefundOpen(false)}>
                  Cancel
                </Button>
                <Button className="flex-1" onClick={submitRefund}>
                  Submit Request
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* File Dispute Dialog */}
      <Dialog open={isDisputeOpen} onOpenChange={setIsDisputeOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>File a Dispute</DialogTitle>
            <DialogDescription>
              Describe your issue and our team will investigate
            </DialogDescription>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4 mt-4">
              <div className="p-4 bg-muted/30 rounded-lg">
                <p className="font-mono text-sm">{selectedOrder.id}</p>
                <p className="font-semibold mt-1">₱{selectedOrder.total.toLocaleString()}</p>
              </div>

              <div>
                <Label htmlFor="dispute-reason">Issue Type</Label>
                <Select value={disputeReason} onValueChange={setDisputeReason}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select issue type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="not-received">Order not received</SelectItem>
                    <SelectItem value="counterfeit">Counterfeit product</SelectItem>
                    <SelectItem value="seller-unresponsive">Seller unresponsive</SelectItem>
                    <SelectItem value="refund-denied">Refund wrongly denied</SelectItem>
                    <SelectItem value="fraud">Suspected fraud</SelectItem>
                    <SelectItem value="other">Other issue</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="dispute-description">Describe Your Issue</Label>
                <Textarea
                  id="dispute-description"
                  placeholder="Please provide as much detail as possible..."
                  value={disputeDescription}
                  onChange={e => setDisputeDescription(e.target.value)}
                  rows={4}
                  className="mt-1"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button variant="outline" className="flex-1" onClick={() => setIsDisputeOpen(false)}>
                  Cancel
                </Button>
                <Button className="flex-1" onClick={submitDispute}>
                  Submit Dispute
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
