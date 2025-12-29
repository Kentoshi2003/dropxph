import { Link, NavLink } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X, Bell, Package, Tag } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { categories } from '@/data/mockData';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MegaMenu } from '@/components/MegaMenu';

// Mock notifications data
const mockNotifications = [
  { id: 1, type: 'order', title: 'Order Shipped', message: 'Your order #1234 has been shipped', time: '2 hours ago', read: false },
  { id: 2, type: 'promo', title: '20% Off Electronics', message: 'Limited time offer on all electronics', time: '5 hours ago', read: false },
  { id: 3, type: 'order', title: 'Order Delivered', message: 'Your order #1230 has been delivered', time: '1 day ago', read: true },
  { id: 4, type: 'promo', title: 'Free Shipping Weekend', message: 'Free shipping on orders over ₱500', time: '2 days ago', read: true },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false); // Still used for mobile
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState(mockNotifications);
  const { getCartCount, setIsCartOpen } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const cartCount = getCartCount();
  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
      if (isSearchOpen) setIsSearchOpen(false);
    }
  };

  return (
    <div className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar - Optimized */}
      <div className="hidden sm:block bg-primary text-primary-foreground py-1.5 px-4 text-[11px] sm:text-xs font-medium relative z-50">
        <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="flex items-center gap-2">
            <span>✨ Free shipping on orders over ₱1,500!</span>
            <span className="hidden sm:inline text-primary-foreground/50">|</span>
            <span className="hidden sm:inline">Flash Deals Refresh every 24h</span>
          </p>
          <div className="flex items-center gap-4 text-primary-foreground/90">
            <Link to="/track" className="hover:text-white transition-colors">Track Order</Link>
            <Link to="/become-vendor" className="hover:text-white transition-colors">Sell on Drop X</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Help Center</Link>
          </div>
        </div>
      </div>

      {/* Main Header - backdrop blur and simplified layout */}
      <header className="bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-sm transition-all duration-300">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4 lg:gap-8">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0 group">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-orange-600 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:shadow-orange-500/20 transition-all duration-300">
                <span className="font-bold text-xl">D</span>
              </div>
              <span className="font-serif text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/80 hidden sm:block">
                Drop<span className="text-primary">X</span>
              </span>
            </Link>

            {/* Desktop Nav - Clean & Categorized */}
            <nav className="hidden lg:flex items-center gap-6">
              <MegaMenu />
              <div className="h-6 w-px bg-border/60" /> {/* Divider */}
              <NavLink 
                to="/vendors" 
                className={({ isActive }) => 
                  `text-sm font-medium transition-colors hover:text-primary ${isActive ? 'text-primary' : 'text-muted-foreground'}`
                }
              >
                Stores
              </NavLink>
              <NavLink 
                to="/products" 
                className={({ isActive }) => 
                  `text-sm font-medium transition-colors hover:text-primary ${isActive ? 'text-primary' : 'text-muted-foreground'}`
                }
              >
                Products
              </NavLink>
              <NavLink 
                to="/deals" 
                className={({ isActive }) => 
                  `text-sm font-medium transition-colors hover:text-orange-500 ${isActive ? 'text-orange-500' : 'text-orange-500/80'}`
                }
              >
                Deals 🔥
              </NavLink>
            </nav>

            {/* Flexible Spacer */}
            <div className="flex-1 lg:flex hidden justify-end max-w-md mx-auto">
               <form onSubmit={handleSearch} className="w-full relative group">
                  <Input
                    type="search"
                    placeholder="Search for products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 h-10 bg-muted/30 border-transparent focus:bg-background focus:border-primary/50 transition-all rounded-full"
                  />
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
               </form>
            </div>

            {/* Mobile Actions (Search Trigger) */}
            <div className="lg:hidden flex-1 flex justify-end">
               {/* Mobile search is triggered via icon below */}
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              {/* Mobile Search Toggle */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden h-10 w-10 text-muted-foreground"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
              >
                <Search className="h-5 w-5" />
              </Button>

              {/* Notifications */}
              {isAuthenticated && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="relative h-10 w-10 text-muted-foreground hover:text-foreground">
                      <Bell className="h-5 w-5" />
                      {unreadCount > 0 && (
                        <span className="absolute top-1.5 right-1.5 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold border-2 border-background">
                          {unreadCount}
                        </span>
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-80 bg-popover/95 backdrop-blur-md rounded-xl shadow-xl border-border/50">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
                      <span className="font-semibold text-sm">Notifications</span>
                      {unreadCount > 0 && (
                        <Button variant="ghost" size="sm" className="text-xs h-auto py-1 text-primary hover:text-primary/80" onClick={markAllAsRead}>
                          Mark read
                        </Button>
                      )}
                    </div>
                    <ScrollArea className="h-[300px]">
                      {notifications.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
                          <Bell className="h-8 w-8 mb-2 opacity-20" />
                          <p className="text-sm">No new notifications</p>
                        </div>
                      ) : (
                        notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`px-4 py-3 border-b border-border/50 last:border-0 cursor-pointer hover:bg-muted/50 transition-colors ${!notification.read ? 'bg-primary/5' : ''}`}
                            onClick={() => markAsRead(notification.id)}
                          >
                            <div className="flex items-start gap-3">
                              <div className={`p-2 rounded-full mt-0.5 ${notification.type === 'order' ? 'bg-blue-500/10 text-blue-600' : 'bg-orange-500/10 text-orange-600'}`}>
                                {notification.type === 'order' ? <Package className="h-4 w-4" /> : <Tag className="h-4 w-4" />}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2 mb-0.5">
                                  <span className={`text-sm font-medium ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>{notification.title}</span>
                                  <span className="text-[10px] text-muted-foreground">{notification.time}</span>
                                </div>
                                <p className="text-xs text-muted-foreground line-clamp-2">{notification.message}</p>
                              </div>
                              {!notification.read && <span className="w-2 h-2 rounded-full bg-primary mt-1.5" />}
                            </div>
                          </div>
                        ))
                      )}
                    </ScrollArea>
                    <div className="px-2 py-2 border-t border-border/50">
                      <Button variant="ghost" size="sm" className="w-full text-xs text-muted-foreground">
                        View all activity
                      </Button>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}

              {/* Cart */}
              <Button
                variant="ghost"
                size="icon"
                className="relative h-10 w-10 text-muted-foreground hover:text-foreground"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 bg-primary text-primary-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold border-2 border-background animate-fade-in">
                    {cartCount}
                  </span>
                )}
              </Button>

              {/* User Menu */}
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full border border-border/50 overflow-hidden">
                       <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-muted-foreground font-medium">
                         {user?.name?.[0] || <User className="h-5 w-5" />}
                       </div>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 bg-popover/95 backdrop-blur-md rounded-xl p-2">
                    <div className="px-2 py-1.5 mb-1 bg-muted/50 rounded-lg">
                      <p className="text-sm font-medium text-foreground">{user?.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                    </div>
                    {user?.role === 'vendor' && (
                      <DropdownMenuItem asChild>
                        <Link to="/vendor/dashboard" className="cursor-pointer">Vendor Dashboard</Link>
                      </DropdownMenuItem>
                    )}
                    {user?.role === 'admin' && (
                      <DropdownMenuItem asChild>
                        <Link to="/admin/dashboard" className="cursor-pointer">Admin Dashboard</Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem asChild>
                      <Link to="/orders" className="cursor-pointer">My Orders</Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout} className="text-red-500 focus:text-red-600 focus:bg-red-50 cursor-pointer">
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="flex items-center gap-2">
                   <div className="hidden sm:block w-px h-6 bg-border/60 mx-1" />
                   <Link to="/auth">
                    <Button variant="ghost" size="sm" className="hidden sm:flex text-sm font-medium">
                      Sign In
                    </Button>
                    <Button variant="ghost" size="icon" className="sm:hidden h-10 w-10">
                      <User className="h-5 w-5" />
                    </Button>
                  </Link>
                  <Link to="/auth?tab=register" className="hidden sm:block">
                     <Button size="sm" className="rounded-full px-4 bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20">
                        Join Free
                     </Button>
                  </Link>
                </div>
              )}

              {/* Mobile Toggle */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden h-10 w-10 ml-1"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
          
          {/* Mobile Search Bar (Expandable) */}
          {isSearchOpen && (
              <div className="lg:hidden py-3 animate-fade-in-up">
                 <form onSubmit={handleSearch} className="relative">
                    <Input
                      autoFocus
                      type="search"
                      placeholder="Search products..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 bg-muted/50 border-transparent focus:bg-background"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                 </form>
              </div>
          )}
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-background animate-fade-in pt-[130px]">
           <div className="container mx-auto px-4 py-6 h-full overflow-y-auto">
             <nav className="space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Menu</p>
                  <Link to="/" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium">Home</Link>
                  <Link to="/products" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium">All Products</Link>
                  <Link to="/vendors" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium">Browse Stores</Link>
                  <Link to="/deals" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-orange-500">Hot Deals</Link>
                </div>

                <div className="space-y-3 pt-6 border-t border-border">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Top Categories</p>
                  <div className="grid grid-cols-2 gap-3">
                     {categories.slice(0, 6).map(cat => (
                        <Link 
                          key={cat.id} 
                          to={`/products?category=${cat.slug}`}
                          onClick={() => setIsMenuOpen(false)}
                          className="flex items-center gap-2 p-2 rounded-lg bg-muted/30 hover:bg-muted/50"
                        >
                           <span className="text-xl">{cat.icon}</span>
                           <span className="text-sm font-medium">{cat.name}</span>
                        </Link>
                     ))}
                  </div>
                </div>

                <div className="space-y-3 pt-6 border-t border-border">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Support</p>
                  <Link to="/track" onClick={() => setIsMenuOpen(false)} className="block text-muted-foreground hover:text-foreground">Track Order</Link>
                  <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="block text-muted-foreground hover:text-foreground">Help Center</Link>
                  <Link to="/become-vendor" onClick={() => setIsMenuOpen(false)} className="block text-primary font-medium">Become a Vendor</Link>
                </div>
             </nav>
           </div>
        </div>
      )}
    </div>
  );
}
