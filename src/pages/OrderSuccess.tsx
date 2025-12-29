import { Link } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function OrderSuccess() {
  const orderId = `ORD-${Date.now().toString(36).toUpperCase()}`;

  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <div className="max-w-md mx-auto">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-10 w-10 text-primary" />
        </div>
        
        <h1 className="text-3xl font-bold mb-2">Order Placed!</h1>
        <p className="text-muted-foreground mb-6">
          Thank you for your order. You will receive a confirmation email shortly.
        </p>

        <div className="bg-card border border-border rounded-xl p-6 mb-8">
          <p className="text-sm text-muted-foreground mb-1">Order Number</p>
          <p className="text-xl font-mono font-bold text-primary">{orderId}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild className="flex-1">
            <Link to="/orders">
              <Package className="h-4 w-4 mr-2" />
              View Orders
            </Link>
          </Button>
          <Button variant="outline" asChild className="flex-1">
            <Link to="/products">
              Continue Shopping
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
