import { useState } from 'react';
import { Search, CheckCircle, XCircle, Eye, Flag, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { reviews, products } from '@/data/mockData';
import { Review } from '@/types';
import { StarRating } from '@/components/StarRating';
import { toast } from 'sonner';

export default function AdminReviews() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);

  // Add some mock pending reviews for demo
  const allReviews: Review[] = [
    ...reviews,
    {
      id: 'r4',
      productId: 'p2',
      customerId: 'c4',
      customerName: 'Pedro Garcia',
      rating: 1,
      comment: 'This is a fake product! Total scam, do not buy!',
      isVerified: false,
      isApproved: false,
      createdAt: '2024-02-28',
    },
    {
      id: 'r5',
      productId: 'p5',
      customerId: 'c5',
      customerName: 'Lisa Tan',
      rating: 5,
      comment: 'Absolutely love this lamp! Great quality and fast shipping.',
      isVerified: true,
      isApproved: false,
      createdAt: '2024-02-27',
    },
    {
      id: 'r6',
      productId: 'p7',
      customerId: 'c6',
      customerName: 'Carlo Reyes',
      rating: 4,
      comment: 'Good skincare set. My skin feels much better after using it.',
      isVerified: true,
      isApproved: false,
      createdAt: '2024-02-26',
    },
  ];

  const filteredReviews = allReviews
    .filter(r => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return r.customerName.toLowerCase().includes(query) || 
          r.comment.toLowerCase().includes(query);
      }
      return true;
    })
    .filter(r => {
      if (statusFilter === 'pending') return !r.isApproved;
      if (statusFilter === 'approved') return r.isApproved;
      if (statusFilter === 'flagged') return r.rating <= 2;
      return true;
    });

  const pendingCount = allReviews.filter(r => !r.isApproved).length;

  const getProduct = (productId: string) => products.find(p => p.id === productId);

  const handleApproveReview = (review: Review) => {
    toast.success('Review approved!');
    setSelectedReview(null);
  };

  const handleRejectReview = (review: Review) => {
    toast.success('Review rejected and removed');
    setSelectedReview(null);
  };

  const handleFlagReview = (review: Review) => {
    toast.success('Review flagged for further investigation');
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1">Review Moderation</h1>
          <p className="text-muted-foreground">
            {pendingCount} reviews pending moderation
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search reviews..."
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
            <SelectItem value="all">All Reviews</SelectItem>
            <SelectItem value="pending">Pending Approval</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="flagged">Low Rating (1-2★)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map(review => {
          const product = getProduct(review.productId);
          return (
            <div
              key={review.id}
              className={`bg-card border rounded-xl p-6 ${
                !review.isApproved ? 'border-accent' : 'border-border'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                {/* Product Info */}
                {product && (
                  <div className="flex items-center gap-3 md:w-48 shrink-0">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="min-w-0">
                      <p className="font-medium text-sm line-clamp-1">{product.name}</p>
                      <p className="text-xs text-muted-foreground">{product.category}</p>
                    </div>
                  </div>
                )}

                {/* Review Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary">
                        {review.customerName[0]}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">{review.customerName}</p>
                      <div className="flex items-center gap-2">
                        <StarRating rating={review.rating} size="sm" />
                        <span className="text-xs text-muted-foreground">{review.createdAt}</span>
                      </div>
                    </div>
                    {review.isVerified && (
                      <Badge variant="secondary" className="text-xs">Verified Purchase</Badge>
                    )}
                    {!review.isApproved && (
                      <Badge className="bg-accent text-accent-foreground border-0 text-xs">
                        Pending
                      </Badge>
                    )}
                    {review.rating <= 2 && (
                      <Badge variant="destructive" className="text-xs">
                        <Flag className="h-3 w-3 mr-1" />
                        Low Rating
                      </Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground text-sm">{review.comment}</p>
                </div>

                {/* Actions */}
                <div className="flex md:flex-col gap-2 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedReview(review)}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                  {!review.isApproved && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-primary border-primary hover:bg-primary hover:text-primary-foreground"
                        onClick={() => handleApproveReview(review)}
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                        onClick={() => handleRejectReview(review)}
                      >
                        <XCircle className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Review Detail Dialog */}
      <Dialog open={!!selectedReview} onOpenChange={() => setSelectedReview(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Review Details</DialogTitle>
          </DialogHeader>
          {selectedReview && (
            <div className="space-y-4 mt-4">
              {/* Customer */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-lg font-semibold text-primary">
                    {selectedReview.customerName[0]}
                  </span>
                </div>
                <div>
                  <p className="font-semibold">{selectedReview.customerName}</p>
                  <p className="text-sm text-muted-foreground">{selectedReview.createdAt}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-3">
                <StarRating rating={selectedReview.rating} size="lg" />
                <span className="text-2xl font-bold">{selectedReview.rating}/5</span>
              </div>

              {/* Comment */}
              <div className="p-4 bg-muted/30 rounded-lg">
                <p className="text-muted-foreground">{selectedReview.comment}</p>
              </div>

              {/* Product */}
              {getProduct(selectedReview.productId) && (
                <div className="flex items-center gap-3 p-3 border border-border rounded-lg">
                  <img
                    src={getProduct(selectedReview.productId)!.images[0]}
                    alt=""
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <p className="font-medium">{getProduct(selectedReview.productId)!.name}</p>
                    <p className="text-sm text-muted-foreground">
                      ₱{getProduct(selectedReview.productId)!.price.toLocaleString()}
                    </p>
                  </div>
                </div>
              )}

              {/* Actions */}
              {!selectedReview.isApproved && (
                <div className="flex gap-4 pt-4">
                  <Button
                    variant="outline"
                    className="flex-1 text-destructive border-destructive"
                    onClick={() => handleRejectReview(selectedReview)}
                  >
                    <XCircle className="h-4 w-4 mr-2" />
                    Reject
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={() => handleApproveReview(selectedReview)}
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
