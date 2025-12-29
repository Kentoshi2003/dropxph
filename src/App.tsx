import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { CompareProvider } from "@/context/CompareContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartModal } from "@/components/CartModal";
import { CompareBar } from "@/components/CompareBar";
import { ChatWidget } from "@/components/ChatWidget";
import { SEO } from "@/components/SEO";
import ScrollToTop from "@/components/ScrollToTop";

// Pages
import Index from "./pages/Index";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Vendors from "./pages/Vendors";
import VendorShop from "./pages/VendorShop";
import Auth from "./pages/Auth";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import CustomerOrders from "./pages/CustomerOrders";
import OrderTracking from "./pages/OrderTracking";
import Blog from "./pages/Blog";
import BlogArticle from "./pages/BlogArticle";
import BecomeVendor from "./pages/BecomeVendor";
import Contact from "./pages/Contact";
import Compare from "./pages/Compare";
import TermsOfService from "./pages/legal/TermsOfService";
import PrivacyPolicy from "./pages/legal/PrivacyPolicy";
import RefundPolicy from "./pages/legal/RefundPolicy";
import NotFound from "./pages/NotFound";

// Vendor Dashboard
import VendorDashboardLayout from "./pages/vendor/VendorDashboardLayout";
import VendorOverview from "./pages/vendor/VendorOverview";
import VendorProducts from "./pages/vendor/VendorProducts";
import VendorOrders from "./pages/vendor/VendorOrders";
import VendorWallet from "./pages/vendor/VendorWallet";
import VendorSettings from "./pages/vendor/VendorSettings";
import VendorSupport from "./pages/vendor/VendorSupport";
import VendorAnalytics from "./pages/vendor/VendorAnalytics";

// Admin Dashboard
import AdminDashboardLayout from "./pages/admin/AdminDashboardLayout";
import AdminOverview from "./pages/admin/AdminOverview";
import AdminVendors from "./pages/admin/AdminVendors";
import AdminReviews from "./pages/admin/AdminReviews";
import AdminDisputes from "./pages/admin/AdminDisputes";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminCustomers from "./pages/admin/AdminCustomers";
import AdminSettings from "./pages/admin/AdminSettings";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <CompareProvider>
            <TooltipProvider>
              <SEO 
                title="Drop X PH - Philippines' #1 Multi-Vendor Dropshipping Marketplace"
                description="Shop emerging brands and unique products from verified local vendors. Fast shipping, buyer protection, and secure payments."
              />
              <Toaster />
              <Sonner />
              <BrowserRouter>
                <ScrollToTop />
                <Routes>
                  <Route path="/vendor/dashboard" element={<VendorDashboardLayout />}>
                    <Route index element={<VendorOverview />} />
                    <Route path="products" element={<VendorProducts />} />
                    <Route path="orders" element={<VendorOrders />} />
                    <Route path="wallet" element={<VendorWallet />} />
                    <Route path="analytics" element={<VendorAnalytics />} />
                    <Route path="support" element={<VendorSupport />} />
                    <Route path="settings" element={<VendorSettings />} />
                  </Route>

                  <Route path="/admin/dashboard" element={<AdminDashboardLayout />}>
                    <Route index element={<AdminOverview />} />
                    <Route path="products" element={<AdminProducts />} />
                    <Route path="orders" element={<AdminOrders />} />
                    <Route path="customers" element={<AdminCustomers />} />
                    <Route path="vendors" element={<AdminVendors />} />
                    <Route path="reviews" element={<AdminReviews />} />
                    <Route path="disputes" element={<AdminDisputes />} />
                    <Route path="analytics" element={<AdminAnalytics />} />
                    <Route path="settings" element={<AdminSettings />} />
                  </Route>

                  {/* Main Store Pages */}
                  <Route path="/*" element={
                    <div className="min-h-screen flex flex-col">
                      <Header />
                      <main className="flex-1 pb-16">
                        <Routes>
                          <Route path="/" element={<Index />} />
                          <Route path="/products" element={<Products />} />
                          <Route path="/product/:slug" element={<ProductDetail />} />
                          <Route path="/vendors" element={<Vendors />} />
                          <Route path="/shop/:slug" element={<VendorShop />} />
                          <Route path="/vendor/:slug" element={<VendorShop />} />
                          <Route path="/auth" element={<Auth />} />
                          <Route path="/checkout" element={<Checkout />} />
                          <Route path="/order-success" element={<OrderSuccess />} />
                          <Route path="/orders" element={<CustomerOrders />} />
                          <Route path="/track" element={<OrderTracking />} />
                          <Route path="/blog" element={<Blog />} />
                          <Route path="/blog/:slug" element={<BlogArticle />} />
                          <Route path="/become-vendor" element={<BecomeVendor />} />
                          <Route path="/contact" element={<Contact />} />
                          <Route path="/compare" element={<Compare />} />
                          <Route path="/terms" element={<TermsOfService />} />
                          <Route path="/privacy" element={<PrivacyPolicy />} />
                          <Route path="/refund-policy" element={<RefundPolicy />} />
                          <Route path="*" element={<NotFound />} />
                        </Routes>
                      </main>
                      <Footer />
                      <CartModal />
                      <CompareBar />
                      <ChatWidget />
                    </div>
                  } />
                </Routes>
              </BrowserRouter>
            </TooltipProvider>
          </CompareProvider>
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
