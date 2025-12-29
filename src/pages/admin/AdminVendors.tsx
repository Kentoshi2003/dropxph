import { useState } from 'react';
import { Search, ShieldCheck, ShieldX, Eye, MoreHorizontal, Ban, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { vendors } from '@/data/mockData';
import { Vendor } from '@/types';
import { toast } from 'sonner';

export default function AdminVendors() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [isApprovalDialogOpen, setIsApprovalDialogOpen] = useState(false);
  const [approvalAction, setApprovalAction] = useState<'approve' | 'reject'>('approve');
  const [rejectionReason, setRejectionReason] = useState('');

  const filteredVendors = vendors
    .filter(v => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return v.name.toLowerCase().includes(query) || v.location.toLowerCase().includes(query);
      }
      return true;
    })
    .filter(v => {
      if (statusFilter === 'verified') return v.isVerified;
      if (statusFilter === 'pending') return !v.isVerified;
      if (statusFilter === 'suspended') return !v.isActive;
      return true;
    });

  const pendingCount = vendors.filter(v => !v.isVerified).length;

  const handleApproveVendor = () => {
    toast.success(`${selectedVendor?.name} has been verified!`);
    setIsApprovalDialogOpen(false);
    setSelectedVendor(null);
  };

  const handleRejectVendor = () => {
    if (!rejectionReason.trim()) {
      toast.error('Please provide a reason for rejection');
      return;
    }
    toast.success(`${selectedVendor?.name} has been rejected`);
    setIsApprovalDialogOpen(false);
    setSelectedVendor(null);
    setRejectionReason('');
  };

  const handleSuspendVendor = (vendor: Vendor) => {
    toast.success(`${vendor.name} has been suspended`);
  };

  const openApprovalDialog = (vendor: Vendor, action: 'approve' | 'reject') => {
    setSelectedVendor(vendor);
    setApprovalAction(action);
    setIsApprovalDialogOpen(true);
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1">Vendor Management</h1>
          <p className="text-muted-foreground">
            {pendingCount} vendors pending approval
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search vendors..."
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
            <SelectItem value="all">All Vendors</SelectItem>
            <SelectItem value="pending">Pending Approval</SelectItem>
            <SelectItem value="verified">Verified</SelectItem>
            <SelectItem value="suspended">Suspended</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Vendors Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/30">
              <tr>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Vendor</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Location</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Products</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Sales</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Rating</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Joined</th>
                <th className="text-right py-4 px-4 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredVendors.map(vendor => (
                <tr key={vendor.id} className="border-t border-border hover:bg-muted/20">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={vendor.logo}
                        alt={vendor.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-medium">{vendor.name}</p>
                        <p className="text-xs text-muted-foreground">{vendor.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm">{vendor.location}</td>
                  <td className="py-4 px-4">{vendor.totalProducts}</td>
                  <td className="py-4 px-4">{vendor.totalSales.toLocaleString()}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-1">
                      <span className="text-accent-foreground">★</span>
                      {vendor.rating}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    {!vendor.isActive ? (
                      <Badge variant="destructive">Suspended</Badge>
                    ) : vendor.isVerified ? (
                      <Badge className="bg-primary/10 text-primary border-0">
                        <ShieldCheck className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    ) : (
                      <Badge className="bg-accent text-accent-foreground border-0">
                        Pending
                      </Badge>
                    )}
                  </td>
                  <td className="py-4 px-4 text-sm text-muted-foreground">{vendor.joinedDate}</td>
                  <td className="py-4 px-4">
                    <div className="flex justify-end gap-2">
                      {!vendor.isVerified && vendor.isActive && (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-primary border-primary hover:bg-primary hover:text-primary-foreground"
                            onClick={() => openApprovalDialog(vendor, 'approve')}
                          >
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                            onClick={() => openApprovalDialog(vendor, 'reject')}
                          >
                            <ShieldX className="h-4 w-4 mr-1" />
                            Reject
                          </Button>
                        </>
                      )}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {vendor.isActive ? (
                            <DropdownMenuItem 
                              className="text-destructive"
                              onClick={() => handleSuspendVendor(vendor)}
                            >
                              <Ban className="h-4 w-4 mr-2" />
                              Suspend Vendor
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem className="text-primary">
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Reactivate Vendor
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Approval Dialog */}
      <Dialog open={isApprovalDialogOpen} onOpenChange={setIsApprovalDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {approvalAction === 'approve' ? 'Approve Vendor' : 'Reject Vendor'}
            </DialogTitle>
            <DialogDescription>
              {approvalAction === 'approve'
                ? `Are you sure you want to verify ${selectedVendor?.name}?`
                : `Please provide a reason for rejecting ${selectedVendor?.name}.`
              }
            </DialogDescription>
          </DialogHeader>
          
          {selectedVendor && (
            <div className="space-y-4 mt-4">
              <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
                <img
                  src={selectedVendor.logo}
                  alt={selectedVendor.name}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div>
                  <p className="font-semibold">{selectedVendor.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedVendor.location}</p>
                  <p className="text-sm text-muted-foreground">{selectedVendor.totalProducts} products</p>
                </div>
              </div>

              {approvalAction === 'reject' && (
                <div>
                  <Label htmlFor="reason">Rejection Reason</Label>
                  <Textarea
                    id="reason"
                    placeholder="Explain why this vendor is being rejected..."
                    value={rejectionReason}
                    onChange={e => setRejectionReason(e.target.value)}
                    rows={4}
                  />
                </div>
              )}

              <div className="flex gap-4">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setIsApprovalDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  className={`flex-1 ${approvalAction === 'reject' ? 'bg-destructive hover:bg-destructive/90' : ''}`}
                  onClick={approvalAction === 'approve' ? handleApproveVendor : handleRejectVendor}
                >
                  {approvalAction === 'approve' ? 'Approve Vendor' : 'Reject Vendor'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
