import { Link } from 'react-router-dom';
import { AlertCircle, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-bold font-serif mb-2">Refund & Return Policy</h1>
        <p className="text-muted-foreground mb-8">Last updated: January 1, 2024</p>

        <Alert className="mb-8">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Important</AlertTitle>
          <AlertDescription>
            Refund policies may vary by vendor. Always check the vendor's specific policies before purchasing.
          </AlertDescription>
        </Alert>

        <div className="prose prose-lg max-w-none dark:prose-invert space-y-8">
          <section>
            <h2 className="text-xl font-semibold mb-4">1. General Refund Policy</h2>
            <p className="text-muted-foreground">
              Drop X facilitates refunds between buyers and vendors. Our platform provides buyer protection 
              to ensure fair resolution of disputes and refund requests.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">2. Eligibility for Refunds</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 rounded-lg border border-border">
                <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Eligible for Refund</p>
                  <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                    <li>• Item not as described in the listing</li>
                    <li>• Item arrived damaged or defective</li>
                    <li>• Wrong item received</li>
                    <li>• Item not delivered within estimated timeframe</li>
                    <li>• Order cancelled by vendor</li>
                  </ul>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-lg border border-border">
                <XCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Not Eligible for Refund</p>
                  <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                    <li>• Change of mind after delivery</li>
                    <li>• Items marked as "Final Sale" or "Non-refundable"</li>
                    <li>• Items damaged by buyer after delivery</li>
                    <li>• Items used or altered by buyer</li>
                    <li>• Requests made after refund period expires</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">3. Refund Timeframes</h2>
            <div className="flex items-start gap-3 p-4 rounded-lg border border-border">
              <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <ul className="text-muted-foreground space-y-2">
                  <li><strong>Request window:</strong> Within 7 days of delivery</li>
                  <li><strong>Vendor response:</strong> Within 3 business days</li>
                  <li><strong>Dispute resolution:</strong> Within 7 business days</li>
                  <li><strong>Refund processing:</strong> 5-10 business days after approval</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">4. How to Request a Refund</h2>
            <ol className="list-decimal pl-6 text-muted-foreground space-y-3">
              <li>
                <strong>Go to Your Orders:</strong> Navigate to your order history in your account.
              </li>
              <li>
                <strong>Select the Order:</strong> Find the order you want to request a refund for.
              </li>
              <li>
                <strong>Click "Request Refund":</strong> Choose the reason and provide details.
              </li>
              <li>
                <strong>Upload Evidence:</strong> Include photos if the item is damaged or not as described.
              </li>
              <li>
                <strong>Submit Request:</strong> The vendor will be notified and must respond within 3 days.
              </li>
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">5. Refund Types</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg border border-border">
                <h3 className="font-medium mb-2">Full Refund</h3>
                <p className="text-sm text-muted-foreground">
                  100% of the order total including shipping, applicable when item is completely defective 
                  or not delivered.
                </p>
              </div>
              <div className="p-4 rounded-lg border border-border">
                <h3 className="font-medium mb-2">Partial Refund</h3>
                <p className="text-sm text-muted-foreground">
                  Percentage of order total, applicable for minor defects or discrepancies where item is 
                  still usable.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">6. Return Shipping</h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>If the return is due to vendor error, the vendor pays return shipping.</li>
              <li>If the return is due to buyer preference (where allowed), the buyer pays return shipping.</li>
              <li>Some vendors offer free returns - check the product listing for details.</li>
              <li>Always use trackable shipping for returns.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">7. Dispute Resolution</h2>
            <p className="text-muted-foreground mb-3">
              If you and the vendor cannot reach an agreement:
            </p>
            <ol className="list-decimal pl-6 text-muted-foreground space-y-2">
              <li>You can escalate the case to Drop X Support.</li>
              <li>Our team will review all evidence from both parties.</li>
              <li>A decision will be made within 7 business days.</li>
              <li>Drop X's decision is final and binding.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">8. Refund Methods</h2>
            <p className="text-muted-foreground">
              Refunds will be processed to the original payment method:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
              <li><strong>Credit/Debit Card:</strong> 5-10 business days</li>
              <li><strong>GCash:</strong> 1-3 business days</li>
              <li><strong>PayMaya:</strong> 1-3 business days</li>
              <li><strong>Bank Transfer:</strong> 5-7 business days</li>
              <li><strong>COD:</strong> Via GCash or bank transfer</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">9. Vendor-Specific Policies</h2>
            <p className="text-muted-foreground">
              Individual vendors may have additional return policies. These will be displayed on their 
              shop page and product listings. Vendor policies cannot be less favorable than Drop X's 
              standard policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">10. Contact Us</h2>
            <p className="text-muted-foreground">
              For questions about refunds or returns, please contact our support team at{' '}
              <Link to="/contact" className="text-primary hover:underline">support@dropx.ph</Link>{' '}
              or visit our <Link to="/contact" className="text-primary hover:underline">Contact page</Link>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
