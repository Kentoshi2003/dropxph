import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Truck, MapPin, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';
import { useCreateOrder } from '@/hooks/useOrders';

const paymentMethods = [
  { id: 'card', name: 'Credit/Debit Card', icon: '💳' },
  { id: 'gcash', name: 'GCash', icon: '📱' },
  { id: 'maya', name: 'PayMaya', icon: '📲' },
  { id: 'cod', name: 'Cash on Delivery', icon: '💵' },
];

export default function Checkout() {
  const navigate = useNavigate();
  const { getCartProducts, getCartTotal, clearCart } = useCart();
  const [step, setStep] = useState<'shipping' | 'payment' | 'confirm'>('shipping');
  
  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    province: '',
    postalCode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('card');

  const cartProducts = getCartProducts();
  const subtotal = getCartTotal();
  const shippingFee = subtotal >= 1500 ? 0 : 100;
  const total = subtotal + shippingFee;

  if (cartProducts.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">🛒</span>
        </div>
        <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
        <p className="text-muted-foreground mb-6">Add some products before checking out.</p>
        <Button asChild>
          <Link to="/products">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('confirm');
  };

  const { mutateAsync: createOrder, isPending } = useCreateOrder();

  const handlePlaceOrder = async () => {
    try {
      await createOrder({
        items: cartProducts,
        shippingInfo,
        paymentMethod,
        total,
      });
      
      clearCart();
      toast.success('Order placed successfully!');
      navigate('/order-success');
    } catch (error) {
      toast.error('Failed to place order. Please try again.');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-2xl font-bold">Checkout</h1>
      </div>

      {/* Progress */}
      <div className="flex items-center justify-center gap-4 mb-8">
        {['shipping', 'payment', 'confirm'].map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step === s 
                ? 'bg-primary text-primary-foreground' 
                : ['shipping', 'payment', 'confirm'].indexOf(step) > i
                  ? 'bg-primary/20 text-primary'
                  : 'bg-muted text-muted-foreground'
            }`}>
              {['shipping', 'payment', 'confirm'].indexOf(step) > i ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            <span className="hidden sm:block text-sm capitalize">{s}</span>
            {i < 2 && <div className="w-8 h-0.5 bg-border" />}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Forms */}
        <div className="lg:col-span-2">
          {step === 'shipping' && (
            <form onSubmit={handleShippingSubmit} className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-semibold">Shipping Address</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    value={shippingInfo.fullName}
                    onChange={e => setShippingInfo(p => ({ ...p, fullName: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="For order confirmation"
                    value={shippingInfo.email}
                    onChange={e => setShippingInfo(p => ({ ...p, email: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={shippingInfo.phone}
                    onChange={e => setShippingInfo(p => ({ ...p, phone: e.target.value }))}
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="street">Street Address</Label>
                  <Input
                    id="street"
                    value={shippingInfo.street}
                    onChange={e => setShippingInfo(p => ({ ...p, street: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={shippingInfo.city}
                    onChange={e => setShippingInfo(p => ({ ...p, city: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="province">Province</Label>
                  <Input
                    id="province"
                    value={shippingInfo.province}
                    onChange={e => setShippingInfo(p => ({ ...p, province: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="postalCode">Postal Code</Label>
                  <Input
                    id="postalCode"
                    value={shippingInfo.postalCode}
                    onChange={e => setShippingInfo(p => ({ ...p, postalCode: e.target.value }))}
                    required
                  />
                </div>
              </div>
              <Button type="submit" className="w-full mt-6">
                Continue to Payment
              </Button>
            </form>
          )}

          {step === 'payment' && (
            <form onSubmit={handlePaymentSubmit} className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <CreditCard className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-semibold">Payment Method</h2>
              </div>
              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                {paymentMethods.map(method => (
                  <Label
                    key={method.id}
                    htmlFor={method.id}
                    className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${
                      paymentMethod === method.id ? 'border-primary bg-primary/5' : 'border-border'
                    }`}
                  >
                    <RadioGroupItem value={method.id} id={method.id} />
                    <span className="text-2xl">{method.icon}</span>
                    <span className="font-medium">{method.name}</span>
                  </Label>
                ))}
              </RadioGroup>
              <div className="flex gap-4 mt-6">
                <Button type="button" variant="outline" onClick={() => setStep('shipping')}>
                  Back
                </Button>
                <Button type="submit" className="flex-1">
                  Review Order
                </Button>
              </div>
            </form>
          )}

          {step === 'confirm' && (
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-6">Review Your Order</h2>
              
              {/* Shipping Summary */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <Truck className="h-4 w-4 text-primary" />
                  <span className="font-medium">Shipping to:</span>
                </div>
                <p className="text-muted-foreground text-sm">
                  {shippingInfo.fullName}<br />
                  {shippingInfo.street}<br />
                  {shippingInfo.city}, {shippingInfo.province} {shippingInfo.postalCode}<br />
                  {shippingInfo.phone}
                </p>
              </div>

              {/* Payment Summary */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <CreditCard className="h-4 w-4 text-primary" />
                  <span className="font-medium">Payment:</span>
                </div>
                <p className="text-muted-foreground text-sm">
                  {paymentMethods.find(m => m.id === paymentMethod)?.icon}{' '}
                  {paymentMethods.find(m => m.id === paymentMethod)?.name}
                </p>
              </div>

              <Separator className="my-6" />

              {/* Items */}
              <div className="space-y-4">
                {cartProducts.map(product => (
                  <div key={product.id} className="flex gap-4">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-sm line-clamp-1">{product.name}</p>
                      <p className="text-muted-foreground text-sm">Qty: {product.quantity}</p>
                    </div>
                    <p className="font-medium">₱{(product.price * product.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-4 mt-6">
                <Button type="button" variant="outline" onClick={() => setStep('payment')}>
                  Back
                </Button>
                <Button className="flex-1" onClick={handlePlaceOrder} disabled={isPending}>
                  {isPending ? 'Processing...' : 'Place Order'}
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
            <h2 className="font-semibold mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-4">
              {cartProducts.map(product => (
                <div key={product.id} className="flex gap-3">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm line-clamp-1">{product.name}</p>
                    <p className="text-xs text-muted-foreground">x{product.quantity}</p>
                  </div>
                  <p className="text-sm font-medium">₱{(product.price * product.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>

            <Separator className="my-4" />

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>₱{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>{shippingFee === 0 ? <span className="text-primary">Free</span> : `₱${shippingFee}`}</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between text-base font-semibold">
                <span>Total</span>
                <span className="text-primary">₱{total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
