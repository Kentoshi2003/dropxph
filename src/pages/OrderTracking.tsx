import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, Package, Truck, CheckCircle, XCircle, Clock, AlertTriangle,
  MapPin, Calendar, CreditCard, ArrowRight, RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { orders, vendors, products } from '@/data/mockData';

type OrderStatus = 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';

interface TrackingStep {
  status: OrderStatus;
  label: string;
  date?: string;
  isComplete: boolean;
  isCurrent: boolean;
}

const statusConfig: Record<OrderStatus, { icon: typeof Package; color: string; label: string }> = {
  pending: { icon: Clock, color: 'text-yellow-500', label: 'Pending Payment' },
  paid: { icon: CreditCard, color: 'text-blue-500', label: 'Payment Confirmed' },
  processing: { icon: Package, color: 'text-orange-500', label: 'Processing' },
  shipped: { icon: Truck, color: 'text-purple-500', label: 'Shipped' },
  delivered: { icon: CheckCircle, color: 'text-green-500', label: 'Delivered' },
  cancelled: { icon: XCircle, color: 'text-destructive', label: 'Cancelled' },
  refunded: { icon: RefreshCw, color: 'text-muted-foreground', label: 'Refunded' },
};

const statusFlow: OrderStatus[] = ['pending', 'paid', 'processing', 'shipped', 'delivered'];

export default function OrderTracking() {
  const [orderId, setOrderId] = useState('');
  const [email, setEmail] = useState('');
  const [trackedOrder, setTrackedOrder] = useState<typeof orders[0] | null>(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      const order = orders.find(o => o.id.toLowerCase() === orderId.toLowerCase());
      if (order) {
        setTrackedOrder(order);
        setError('');
      } else {
        setTrackedOrder(null);
        setError('Order not found. Please check your order ID and try again.');
      }
      setIsLoading(false);
    }, 800);
  };

  const getTrackingSteps = (currentStatus: OrderStatus): TrackingStep[] => {
    if (currentStatus === 'cancelled' || currentStatus === 'refunded') {
      return statusFlow.map((status, index) => ({
        status,
        label: statusConfig[status].label,
        isComplete: false,
        isCurrent: false,
      })).concat({
        status: currentStatus,
        label: statusConfig[currentStatus].label,
        isComplete: true,
        isCurrent: true,
      });
    }

    const currentIndex = statusFlow.indexOf(currentStatus);
    return statusFlow.map((status, index) => ({
      status,
      label: statusConfig[status].label,
      isComplete: index <= currentIndex,
      isCurrent: index === currentIndex,
    }));
  };

  const vendor = trackedOrder ? vendors.find(v => v.id === trackedOrder.vendorId) : null;

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/10 via-accent/30 to-background py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold font-serif mb-4">
              Track Your Order
            </h1>
            <p className="text-muted-foreground mb-8">
              Enter your order ID to see real-time updates on your delivery status.
            </p>

            <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <Input
                placeholder="Order ID (e.g., ord1)"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                className="flex-1"
                required
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Tracking...
                  </>
                ) : (
                  <>
                    <Search className="h-4 w-4 mr-2" />
                    Track Order
                  </>
                )}
              </Button>
            </form>

            {error && (
              <Alert variant="destructive" className="mt-4 max-w-lg mx-auto">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {trackedOrder ? (
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Order Header */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Order #{trackedOrder.id}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Placed on {new Date(trackedOrder.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <Badge 
                  variant={trackedOrder.status === 'delivered' ? 'default' : 
                          trackedOrder.status === 'cancelled' ? 'destructive' : 'secondary'}
                  className="text-sm px-3 py-1"
                >
                  {statusConfig[trackedOrder.status as OrderStatus].label}
                </Badge>
              </CardHeader>
            </Card>

            {/* Tracking Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tracking Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  {getTrackingSteps(trackedOrder.status as OrderStatus).map((step, index, arr) => {
                    const Icon = statusConfig[step.status].icon;
                    const isLast = index === arr.length - 1;
                    
                    return (
                      <div key={step.status} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className={`
                            w-10 h-10 rounded-full flex items-center justify-center border-2
                            ${step.isComplete 
                              ? step.isCurrent 
                                ? 'bg-primary text-primary-foreground border-primary' 
                                : 'bg-primary/20 text-primary border-primary/50'
                              : 'bg-muted text-muted-foreground border-border'
                            }
                          `}>
                            <Icon className="h-5 w-5" />
                          </div>
                          {!isLast && (
                            <div className={`w-0.5 h-12 ${step.isComplete ? 'bg-primary/50' : 'bg-border'}`} />
                          )}
                        </div>
                        <div className="pb-12">
                          <p className={`font-medium ${step.isCurrent ? 'text-primary' : step.isComplete ? 'text-foreground' : 'text-muted-foreground'}`}>
                            {step.label}
                          </p>
                          {step.isCurrent && (
                            <p className="text-sm text-muted-foreground mt-1">
                              {trackedOrder.status === 'shipped' 
                                ? 'Your package is on its way!' 
                                : trackedOrder.status === 'delivered'
                                ? 'Package has been delivered successfully.'
                                : trackedOrder.status === 'cancelled'
                                ? 'This order has been cancelled.'
                                : 'In progress...'}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Order Items */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Order Items</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {trackedOrder.items.map((item, i) => {
                    const product = products.find(p => p.id === item.productId);
                    return (
                      <div key={i} className="flex gap-4">
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted shrink-0">
                          {product && (
                            <img 
                              src={product.images[0]} 
                              alt={item.productName}
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">{item.productName}</p>
                          {item.variant && (
                            <p className="text-xs text-muted-foreground">{item.variant}</p>
                          )}
                          <p className="text-sm mt-1">
                            ₱{item.price.toLocaleString()} × {item.quantity}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                  <Separator />
                  <div className="flex justify-between font-semibold">
                    <span>Total</span>
                    <span>₱{trackedOrder.total.toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping & Vendor Info */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      Shipping Address
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-medium">{trackedOrder.shippingAddress.fullName}</p>
                    <p className="text-sm text-muted-foreground">{trackedOrder.shippingAddress.phone}</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      {trackedOrder.shippingAddress.street}<br />
                      {trackedOrder.shippingAddress.city}, {trackedOrder.shippingAddress.province}<br />
                      {trackedOrder.shippingAddress.postalCode}
                    </p>
                  </CardContent>
                </Card>

                {vendor && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Sold by</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-3">
                        <img 
                          src={vendor.logo} 
                          alt={vendor.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <Link 
                            to={`/vendor/${vendor.slug}`}
                            className="font-medium hover:text-primary transition-colors"
                          >
                            {vendor.name}
                          </Link>
                          <p className="text-sm text-muted-foreground">{vendor.location}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>

            {/* Actions */}
            {trackedOrder.status !== 'cancelled' && trackedOrder.status !== 'refunded' && (
              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-wrap gap-3">
                    <Button variant="outline" asChild>
                      <Link to="/orders">View All Orders</Link>
                    </Button>
                    {trackedOrder.status === 'delivered' && (
                      <>
                        <Button variant="outline">Request Refund</Button>
                        <Button variant="outline">File Dispute</Button>
                      </>
                    )}
                    <Button variant="outline">Contact Support</Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        ) : (
          <div className="max-w-2xl mx-auto text-center py-12">
            <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold mb-2">Enter Your Order ID</h2>
            <p className="text-muted-foreground mb-6">
              Find your order ID in your order confirmation email or your{' '}
              <Link to="/orders" className="text-primary hover:underline">order history</Link>.
            </p>
            <p className="text-sm text-muted-foreground">
              Demo order IDs: ord1, ord2, ord3
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
