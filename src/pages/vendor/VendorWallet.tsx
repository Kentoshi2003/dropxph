import { useState } from 'react';
import { Wallet, ArrowUpRight, ArrowDownRight, Clock, CreditCard, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { wallets } from '@/data/mockData';
import { toast } from 'sonner';

const payoutMethods = [
  { id: 'gcash', name: 'GCash', icon: CreditCard },
  { id: 'bank', name: 'Bank Transfer', icon: Building2 },
];

export default function VendorWallet() {
  const [isPayoutDialogOpen, setIsPayoutDialogOpen] = useState(false);
  const [payoutAmount, setPayoutAmount] = useState('');
  const [payoutMethod, setPayoutMethod] = useState('gcash');

  const wallet = wallets.find(w => w.vendorId === 'v1')!;

  const handleRequestPayout = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Payout request submitted!');
    setIsPayoutDialogOpen(false);
    setPayoutAmount('');
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Wallet</h1>
        <p className="text-muted-foreground">Manage your earnings and payouts</p>
      </div>

      {/* Balance Cards */}
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Wallet className="h-6 w-6" />
              <span className="text-sm opacity-80">Available Balance</span>
            </div>
            <p className="text-3xl font-bold">₱{wallet.balance.toLocaleString()}</p>
            <Dialog open={isPayoutDialogOpen} onOpenChange={setIsPayoutDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="secondary" className="mt-4 w-full">
                  Request Payout
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Request Payout</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleRequestPayout} className="space-y-4 mt-4">
                  <div>
                    <Label>Amount (₱)</Label>
                    <Input
                      type="number"
                      placeholder="Enter amount"
                      value={payoutAmount}
                      onChange={e => setPayoutAmount(e.target.value)}
                      max={wallet.balance}
                      required
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      Available: ₱{wallet.balance.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <Label>Payout Method</Label>
                    <RadioGroup value={payoutMethod} onValueChange={setPayoutMethod} className="mt-2 space-y-2">
                      {payoutMethods.map(method => (
                        <Label
                          key={method.id}
                          htmlFor={method.id}
                          className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer ${
                            payoutMethod === method.id ? 'border-primary bg-primary/5' : 'border-border'
                          }`}
                        >
                          <RadioGroupItem value={method.id} id={method.id} />
                          <method.icon className="h-5 w-5" />
                          <span>{method.name}</span>
                        </Label>
                      ))}
                    </RadioGroup>
                  </div>
                  <Button type="submit" className="w-full">
                    Submit Request
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="h-6 w-6 text-accent-foreground" />
              <span className="text-sm text-muted-foreground">Pending Balance</span>
            </div>
            <p className="text-3xl font-bold">₱{wallet.pendingBalance.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground mt-2">Clears in 7 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <ArrowUpRight className="h-6 w-6 text-primary" />
              <span className="text-sm text-muted-foreground">Total Earnings</span>
            </div>
            <p className="text-3xl font-bold">₱{wallet.totalEarnings.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground mt-2">All time</p>
          </CardContent>
        </Card>
      </div>

      {/* Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {wallet.transactions.map(tx => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-4 bg-muted/30 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    tx.type === 'sale' ? 'bg-primary/10' :
                    tx.type === 'payout' ? 'bg-accent' :
                    tx.type === 'refund' ? 'bg-destructive/10' :
                    'bg-muted'
                  }`}>
                    {tx.type === 'sale' && <ArrowUpRight className="h-5 w-5 text-primary" />}
                    {tx.type === 'payout' && <ArrowDownRight className="h-5 w-5 text-accent-foreground" />}
                    {tx.type === 'refund' && <ArrowDownRight className="h-5 w-5 text-destructive" />}
                    {tx.type === 'fee' && <CreditCard className="h-5 w-5 text-muted-foreground" />}
                  </div>
                  <div>
                    <p className="font-medium capitalize">{tx.type}</p>
                    <p className="text-sm text-muted-foreground">{tx.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${
                    tx.amount > 0 ? 'text-primary' : 'text-muted-foreground'
                  }`}>
                    {tx.amount > 0 ? '+' : ''}₱{Math.abs(tx.amount).toLocaleString()}
                  </p>
                  <p className="text-sm text-muted-foreground">{tx.createdAt}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
