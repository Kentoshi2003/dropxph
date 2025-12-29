import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, CheckCircle, Store, TrendingUp, Shield, CreditCard, 
  Headphones, Package, Upload, FileText, User, Building
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const benefits = [
  { icon: Store, title: 'Your Own Shop', description: 'Get a personalized storefront with your branding' },
  { icon: TrendingUp, title: 'Grow Your Business', description: 'Access millions of potential customers nationwide' },
  { icon: Shield, title: 'Secure Payments', description: 'Protected transactions with buyer & seller guarantee' },
  { icon: CreditCard, title: 'Easy Payouts', description: 'Weekly payouts to your preferred bank or e-wallet' },
  { icon: Headphones, title: '24/7 Support', description: 'Dedicated vendor support team ready to help' },
  { icon: Package, title: 'Fulfillment Tools', description: 'Order management and shipping integrations' },
];

const steps = [
  { step: 1, title: 'Register', description: 'Create your vendor account' },
  { step: 2, title: 'Verify', description: 'Submit required documents' },
  { step: 3, title: 'Setup Shop', description: 'Customize your storefront' },
  { step: 4, title: 'Start Selling', description: 'List products and earn' },
];

export default function BecomeVendor() {
  const { toast } = useToast();
  const [currentTab, setCurrentTab] = useState('info');
  const [formData, setFormData] = useState({
    // Business Info
    businessName: '',
    businessType: '',
    businessCategory: '',
    description: '',
    // Contact
    fullName: '',
    email: '',
    phone: '',
    // Address
    street: '',
    city: '',
    province: '',
    postalCode: '',
    // Documents
    idType: '',
    agreeTerms: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Application Submitted!",
      description: "We'll review your application and get back to you within 2-3 business days.",
    });
  };

  const updateField = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold font-serif mb-6">
              Start Selling on Drop X
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Join thousands of successful vendors and reach millions of customers across the Philippines.
              No setup fees, no monthly charges - just a small commission on sales.
            </p>
            <Button size="lg" variant="secondary" asChild>
              <a href="#apply">
                Apply Now <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-12 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-bold mx-auto mb-3">
                  {s.step}
                </div>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Why Sell on Drop X?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <Card key={i}>
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <b.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{b.title}</h3>
                  <p className="text-sm text-muted-foreground">{b.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply" className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Vendor Application</h2>
              <p className="text-muted-foreground">
                Complete the form below to apply. We'll review your application within 2-3 business days.
              </p>
            </div>

            <Card>
              <CardContent className="pt-6">
                <form onSubmit={handleSubmit}>
                  <Tabs value={currentTab} onValueChange={setCurrentTab}>
                    <TabsList className="grid grid-cols-3 mb-8">
                      <TabsTrigger value="info" className="flex items-center gap-2">
                        <Building className="h-4 w-4" />
                        <span className="hidden sm:inline">Business</span>
                      </TabsTrigger>
                      <TabsTrigger value="contact" className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        <span className="hidden sm:inline">Contact</span>
                      </TabsTrigger>
                      <TabsTrigger value="documents" className="flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        <span className="hidden sm:inline">Documents</span>
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="info" className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="businessName">Business/Shop Name *</Label>
                        <Input
                          id="businessName"
                          value={formData.businessName}
                          onChange={(e) => updateField('businessName', e.target.value)}
                          placeholder="Your shop name"
                          required
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="businessType">Business Type *</Label>
                          <Select
                            value={formData.businessType}
                            onValueChange={(v) => updateField('businessType', v)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="individual">Individual/Sole Proprietor</SelectItem>
                              <SelectItem value="partnership">Partnership</SelectItem>
                              <SelectItem value="corporation">Corporation</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="businessCategory">Main Category *</Label>
                          <Select
                            value={formData.businessCategory}
                            onValueChange={(v) => updateField('businessCategory', v)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="electronics">Electronics</SelectItem>
                              <SelectItem value="fashion">Fashion</SelectItem>
                              <SelectItem value="home">Home & Living</SelectItem>
                              <SelectItem value="beauty">Beauty</SelectItem>
                              <SelectItem value="sports">Sports</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="description">Business Description *</Label>
                        <Textarea
                          id="description"
                          value={formData.description}
                          onChange={(e) => updateField('description', e.target.value)}
                          placeholder="Tell us about your business and products..."
                          rows={4}
                          required
                        />
                      </div>

                      <Button type="button" onClick={() => setCurrentTab('contact')} className="w-full">
                        Continue <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </TabsContent>

                    <TabsContent value="contact" className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name *</Label>
                        <Input
                          id="fullName"
                          value={formData.fullName}
                          onChange={(e) => updateField('fullName', e.target.value)}
                          placeholder="Your full name"
                          required
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => updateField('email', e.target.value)}
                            placeholder="your@email.com"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone *</Label>
                          <Input
                            id="phone"
                            value={formData.phone}
                            onChange={(e) => updateField('phone', e.target.value)}
                            placeholder="+63 XXX XXX XXXX"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="street">Street Address *</Label>
                        <Input
                          id="street"
                          value={formData.street}
                          onChange={(e) => updateField('street', e.target.value)}
                          placeholder="Street address"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="city">City *</Label>
                          <Input
                            id="city"
                            value={formData.city}
                            onChange={(e) => updateField('city', e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="province">Province *</Label>
                          <Input
                            id="province"
                            value={formData.province}
                            onChange={(e) => updateField('province', e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-2 col-span-2 md:col-span-1">
                          <Label htmlFor="postalCode">Postal Code *</Label>
                          <Input
                            id="postalCode"
                            value={formData.postalCode}
                            onChange={(e) => updateField('postalCode', e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Button type="button" variant="outline" onClick={() => setCurrentTab('info')}>
                          Back
                        </Button>
                        <Button type="button" onClick={() => setCurrentTab('documents')} className="flex-1">
                          Continue <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </TabsContent>

                    <TabsContent value="documents" className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="idType">Valid ID Type *</Label>
                        <Select
                          value={formData.idType}
                          onValueChange={(v) => updateField('idType', v)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select ID type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="passport">Philippine Passport</SelectItem>
                            <SelectItem value="drivers">Driver's License</SelectItem>
                            <SelectItem value="philsys">PhilSys ID</SelectItem>
                            <SelectItem value="postal">Postal ID</SelectItem>
                            <SelectItem value="sss">SSS ID</SelectItem>
                            <SelectItem value="umid">UMID</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Upload ID (Front) *</Label>
                        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                          <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                          <p className="text-sm text-muted-foreground">
                            Click to upload or drag and drop
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            PNG, JPG up to 5MB
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Upload ID (Back)</Label>
                        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                          <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                          <p className="text-sm text-muted-foreground">
                            Click to upload or drag and drop
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                        <Checkbox
                          id="terms"
                          checked={formData.agreeTerms}
                          onCheckedChange={(checked) => updateField('agreeTerms', !!checked)}
                        />
                        <label htmlFor="terms" className="text-sm">
                          I agree to the{' '}
                          <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link>
                          {' '}and{' '}
                          <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>.
                          I confirm that all information provided is accurate.
                        </label>
                      </div>

                      <div className="flex gap-3">
                        <Button type="button" variant="outline" onClick={() => setCurrentTab('contact')}>
                          Back
                        </Button>
                        <Button type="submit" className="flex-1" disabled={!formData.agreeTerms}>
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Submit Application
                        </Button>
                      </div>
                    </TabsContent>
                  </Tabs>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          <div className="max-w-2xl mx-auto space-y-4">
            {[
              { q: 'How much does it cost to sell on Drop X?', a: 'There are no setup fees or monthly charges. We only charge a small commission (10%) on successful sales.' },
              { q: 'How long does verification take?', a: 'Typically 2-3 business days after submitting all required documents.' },
              { q: 'How do I receive payments?', a: 'Payments are processed weekly via GCash, PayMaya, or bank transfer.' },
              { q: 'Can I sell any type of product?', a: 'Most products are allowed, but prohibited items include counterfeit goods, illegal items, and hazardous materials.' },
            ].map((faq, i) => (
              <Card key={i}>
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">{faq.q}</h3>
                  <p className="text-sm text-muted-foreground">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
