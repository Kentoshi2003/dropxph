import { Link } from 'react-router-dom';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-bold font-serif mb-2">Terms of Service</h1>
        <p className="text-muted-foreground mb-8">Last updated: January 1, 2024</p>

        <div className="prose prose-lg max-w-none dark:prose-invert space-y-8">
          <section>
            <h2 className="text-xl font-semibold mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground">
              By accessing and using Drop X ("Platform"), you agree to be bound by these Terms of Service. 
              If you do not agree to these terms, please do not use our platform.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">2. Description of Service</h2>
            <p className="text-muted-foreground">
              Drop X is a multi-vendor e-commerce marketplace that connects buyers with independent vendors. 
              We facilitate transactions but are not directly responsible for the products sold by vendors.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">3. User Accounts</h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>You must provide accurate and complete information when creating an account.</li>
              <li>You are responsible for maintaining the confidentiality of your account credentials.</li>
              <li>You must be at least 18 years old to use this platform.</li>
              <li>You agree not to share your account with others.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">4. Vendor Responsibilities</h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Vendors must provide accurate product descriptions and pricing.</li>
              <li>Vendors are responsible for fulfilling orders in a timely manner.</li>
              <li>Vendors must comply with all applicable laws and regulations.</li>
              <li>Vendors must maintain adequate stock levels or update listings accordingly.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">5. Buyer Responsibilities</h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Buyers must provide accurate shipping information.</li>
              <li>Buyers agree to pay for products ordered.</li>
              <li>Buyers should review product descriptions before purchasing.</li>
              <li>Buyers must report issues within the specified timeframe.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">6. Prohibited Activities</h2>
            <p className="text-muted-foreground mb-3">Users are prohibited from:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Selling counterfeit or illegal products</li>
              <li>Engaging in fraudulent activities</li>
              <li>Harassing other users</li>
              <li>Manipulating reviews or ratings</li>
              <li>Circumventing platform fees</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">7. Intellectual Property</h2>
            <p className="text-muted-foreground">
              All content on the platform, including logos, designs, and text, is the property of Drop X 
              or its licensors. Users may not reproduce, distribute, or create derivative works without permission.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">8. Limitation of Liability</h2>
            <p className="text-muted-foreground">
              Drop X is not liable for any indirect, incidental, or consequential damages arising from 
              the use of our platform. Our total liability shall not exceed the amount paid by you in the 
              past 12 months.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">9. Dispute Resolution</h2>
            <p className="text-muted-foreground">
              Any disputes shall be resolved through our internal dispute resolution process first. 
              If unresolved, disputes will be subject to binding arbitration in accordance with Philippine law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">10. Changes to Terms</h2>
            <p className="text-muted-foreground">
              We reserve the right to modify these terms at any time. Users will be notified of significant 
              changes via email or platform notification.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">11. Contact Information</h2>
            <p className="text-muted-foreground">
              For questions about these Terms of Service, please contact us at{' '}
              <Link to="/contact" className="text-primary hover:underline">support@dropx.ph</Link>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
