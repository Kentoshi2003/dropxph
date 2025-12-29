import { useState } from 'react';
import { Search, MessageSquare, AlertTriangle, CheckCircle, Clock, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { disputes, orders, vendors } from '@/data/mockData';
import { Dispute } from '@/types';
import { toast } from 'sonner';

const statusColors: Record<string, string> = {
  open: 'bg-destructive/10 text-destructive',
  investigating: 'bg-accent text-accent-foreground',
  resolved: 'bg-primary/10 text-primary',
  closed: 'bg-muted text-muted-foreground',
};

export default function AdminDisputes() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedDispute, setSelectedDispute] = useState<Dispute | null>(null);
  const [resolution, setResolution] = useState('');

  // Add more mock disputes for demo
  const allDisputes: Dispute[] = [
    ...disputes,
    {
      id: 'd2',
      orderId: 'ord2',
      customerId: 'c2',
      vendorId: 'v2',
      reason: 'Package not received',
      description: 'Order shows delivered but I never received the package.',
      status: 'open',
      createdAt: '2024-02-20',
      updatedAt: '2024-02-20',
    },
    {
      id: 'd3',
      orderId: 'ord3',
      customerId: 'c3',
      vendorId: 'v1',
      reason: 'Damaged item',
      description: 'The product arrived with scratches and dents on the packaging.',
      status: 'resolved',
      resolution: 'Full refund issued to customer. Vendor warned about packaging quality.',
      createdAt: '2024-02-15',
      updatedAt: '2024-02-18',
    },
  ];

  const filteredDisputes = allDisputes
    .filter(d => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return d.orderId.toLowerCase().includes(query) || 
          d.reason.toLowerCase().includes(query);
      }
      return true;
    })
    .filter(d => statusFilter === 'all' || d.status === statusFilter);

  const openCount = allDisputes.filter(d => d.status === 'open').length;

  const getOrder = (orderId: string) => orders.find(o => o.id === orderId);
  const getVendor = (vendorId: string) => vendors.find(v => v.id === vendorId);

  const handleUpdateStatus = (dispute: Dispute, status: string) => {
    toast.success(`Dispute status updated to ${status}`);
    setSelectedDispute(null);
  };

  const handleResolve = () => {
    if (!resolution.trim()) {
      toast.error('Please provide a resolution');
      return;
    }
    toast.success('Dispute resolved successfully!');
    setSelectedDispute(null);
    setResolution('');
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1">Dispute Management</h1>
          <p className="text-muted-foreground">
            {openCount} open disputes require attention
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search disputes..."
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
            <SelectItem value="all">All Disputes</SelectItem>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="investigating">Investigating</SelectItem>
            <SelectItem value="resolved">Resolved</SelectItem>
            <SelectItem value="closed">Closed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Disputes List */}
      <div className="space-y-4">
        {filteredDisputes.map(dispute => {
          const order = getOrder(dispute.orderId);
          const vendor = getVendor(dispute.vendorId);
          return (
            <div
              key={dispute.id}
              className={`bg-card border rounded-xl p-6 ${
                dispute.status === 'open' ? 'border-destructive/50' : 'border-border'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${
                  dispute.status === 'open' ? 'bg-destructive/10' :
                  dispute.status === 'investigating' ? 'bg-accent' :
                  dispute.status === 'resolved' ? 'bg-primary/10' :
                  'bg-muted'
                }`}>
                  {dispute.status === 'open' && <AlertTriangle className="h-6 w-6 text-destructive" />}
                  {dispute.status === 'investigating' && <Clock className="h-6 w-6 text-accent-foreground" />}
                  {dispute.status === 'resolved' && <CheckCircle className="h-6 w-6 text-primary" />}
                  {dispute.status === 'closed' && <MessageSquare className="h-6 w-6 text-muted-foreground" />}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="font-semibold">{dispute.reason}</h3>
                    <Badge className={statusColors[dispute.status]}>
                      {dispute.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{dispute.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Order: </span>
                      <span className="font-mono">{dispute.orderId}</span>
                    </div>
                    {vendor && (
                      <div>
                        <span className="text-muted-foreground">Vendor: </span>
                        <span>{vendor.name}</span>
                      </div>
                    )}
                    <div>
                      <span className="text-muted-foreground">Created: </span>
                      <span>{dispute.createdAt}</span>
                    </div>
                  </div>
                  {dispute.resolution && (
                    <div className="mt-3 p-3 bg-primary/5 rounded-lg">
                      <p className="text-sm font-medium text-primary">Resolution:</p>
                      <p className="text-sm text-muted-foreground">{dispute.resolution}</p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex md:flex-col gap-2 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedDispute(dispute)}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                  {dispute.status === 'open' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleUpdateStatus(dispute, 'investigating')}
                    >
                      <Clock className="h-4 w-4 mr-1" />
                      Investigate
                    </Button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dispute Detail Dialog */}
      <Dialog open={!!selectedDispute} onOpenChange={() => setSelectedDispute(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Dispute Details</DialogTitle>
          </DialogHeader>
          {selectedDispute && (
            <div className="space-y-6 mt-4">
              {/* Status & Info */}
              <div className="flex items-center justify-between">
                <Badge className={`${statusColors[selectedDispute.status]} text-sm px-3 py-1`}>
                  {selectedDispute.status}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  Updated: {selectedDispute.updatedAt}
                </span>
              </div>

              {/* Reason */}
              <div>
                <h4 className="font-medium mb-2">Reason</h4>
                <p className="text-lg font-semibold">{selectedDispute.reason}</p>
              </div>

              {/* Description */}
              <div>
                <h4 className="font-medium mb-2">Description</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <p className="text-muted-foreground">{selectedDispute.description}</p>
                </div>
              </div>

              {/* Order Info */}
              {getOrder(selectedDispute.orderId) && (
                <div>
                  <h4 className="font-medium mb-2">Order Information</h4>
                  <div className="p-4 border border-border rounded-lg">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Order ID:</span>
                        <p className="font-mono">{selectedDispute.orderId}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Total:</span>
                        <p className="font-semibold">
                          ₱{getOrder(selectedDispute.orderId)!.total.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Customer:</span>
                        <p>{getOrder(selectedDispute.orderId)!.shippingAddress.fullName}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Vendor:</span>
                        <p>{getVendor(selectedDispute.vendorId)?.name}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Resolution (if exists) */}
              {selectedDispute.resolution && (
                <div>
                  <h4 className="font-medium mb-2">Resolution</h4>
                  <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                    <p className="text-muted-foreground">{selectedDispute.resolution}</p>
                  </div>
                </div>
              )}

              {/* Resolve Form */}
              {selectedDispute.status !== 'resolved' && selectedDispute.status !== 'closed' && (
                <div>
                  <h4 className="font-medium mb-2">Add Resolution</h4>
                  <Textarea
                    placeholder="Describe how this dispute was resolved..."
                    value={resolution}
                    onChange={e => setResolution(e.target.value)}
                    rows={4}
                  />
                </div>
              )}

              {/* Actions */}
              {selectedDispute.status !== 'closed' && (
                <div className="flex gap-4">
                  {selectedDispute.status === 'open' && (
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => handleUpdateStatus(selectedDispute, 'investigating')}
                    >
                      <Clock className="h-4 w-4 mr-2" />
                      Start Investigation
                    </Button>
                  )}
                  {selectedDispute.status !== 'resolved' && (
                    <Button className="flex-1" onClick={handleResolve}>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Mark as Resolved
                    </Button>
                  )}
                  {selectedDispute.status === 'resolved' && (
                    <Button
                      variant="secondary"
                      className="flex-1"
                      onClick={() => handleUpdateStatus(selectedDispute, 'closed')}
                    >
                      Close Dispute
                    </Button>
                  )}
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
