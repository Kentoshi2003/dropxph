import { 
  Users, 
  Store, 
  Package,
  ShoppingCart,
  TrendingUp,
  ArrowUpRight,
  DollarSign,
  Star
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminOverview() {
  const { data: vendors = [], isLoading: loadingVendors } = useQuery({ 
    queryKey: ['vendors'], 
    queryFn: () => api.vendors.getAll() 
  });

  const { data: orders = [], isLoading: loadingOrders } = useQuery({ 
    queryKey: ['orders'], 
    queryFn: () => api.orders.getAll() 
  });

  const { data: products = [], isLoading: loadingProducts } = useQuery({ 
    queryKey: ['products'], 
    queryFn: () => api.products.getAll() 
  });

  const { data: users = [], isLoading: loadingUsers } = useQuery({ 
    queryKey: ['users'], 
    queryFn: () => api.users.getAll() 
  });

  if (loadingVendors || loadingOrders || loadingProducts || loadingUsers) {
    return (
      <div className="p-6 lg:p-8 space-y-8">
        <div className="mb-8">
            <Skeleton className="h-8 w-64 mb-2" />
            <Skeleton className="h-4 w-48" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {[1,2,3,4,5,6].map(i => <Skeleton key={i} className="h-32 rounded-xl" />)}
        </div>
        <Skeleton className="h-[400px] w-full rounded-xl" />
      </div>
    );
  }

  // Calculate realtime stats
  const activeVendors = vendors.filter((v: any) => v.isActive).length;
  const pendingVendors = vendors.filter((v: any) => !v.isVerified).length;
  const totalRevenue = orders.reduce((acc: number, curr: any) => acc + curr.total, 0);

  const stats = [
    {
      title: 'Total Revenue',
      value: '₱' + totalRevenue.toLocaleString(),
      icon: DollarSign,
      change: '+23%',
      description: 'This month',
    },
    {
      title: 'Total Orders',
      value: orders.length.toString(),
      icon: ShoppingCart,
      change: '+12%',
      description: 'All time',
    },
    {
      title: 'Active Vendors',
      value: activeVendors.toString(),
      icon: Store,
      change: '+5%',
      description: `${pendingVendors} pending approval`,
    },
    {
      title: 'Total Products',
      value: products.length.toString(),
      icon: Package,
      change: '+18%',
      description: 'Listed products',
    },
    {
      title: 'Registered Users',
      value: users.length.toString(),
      icon: Users,
      change: '+8%',
      description: 'All users',
    },
    {
      title: 'Avg Rating',
      value: '4.7',
      icon: Star,
      change: '+0.2',
      description: 'Platform average',
    },
  ];

  const recentVendors = vendors.slice(0, 5);
  const recentOrders = orders.slice(0, 5);

  const revenueData = [
    { name: 'Jan', total: 45000 },
    { name: 'Feb', total: 52000 },
    { name: 'Mar', total: 48000 },
    { name: 'Apr', total: 61000 },
    { name: 'May', total: 55000 },
    { name: 'Jun', total: 67000 },
    { name: 'Jul', total: 72000 },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background/95 backdrop-blur-md border border-border p-3 rounded-lg shadow-xl">
          <p className="text-sm font-medium">{label}</p>
          <p className="text-sm text-primary font-bold">
            ₱{payload[0].value.toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">Platform overview and management</p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {stats.map((stat, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex items-center gap-1 text-sm text-primary">
                  <ArrowUpRight className="h-4 w-4" />
                  {stat.change}
                </div>
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Analytics Chart */}
      <Card className="mb-8 border-primary/10 shadow-lg overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Revenue Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#888888" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#888888" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `₱${value / 1000}k`} 
                />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="total" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorTotal)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Vendors */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Store className="h-5 w-5" />
              Recent Vendors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentVendors.map((vendor: any) => (
                <div key={vendor.id} className="flex items-center gap-4">
                  <img
                    src={vendor.logo}
                    alt={vendor.name}
                    className="w-10 h-10 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{vendor.name}</p>
                    <p className="text-sm text-muted-foreground">{vendor.location}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    vendor.isVerified 
                      ? 'bg-primary/10 text-primary' 
                      : 'bg-accent text-accent-foreground'
                  }`}>
                    {vendor.isVerified ? 'Verified' : 'Pending'}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Recent Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order: any) => (
                <div key={order.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-sm">{order.id}</p>
                    <p className="text-sm text-muted-foreground">{order.shippingAddress.fullName}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">₱{order.total.toLocaleString()}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      order.status === 'delivered' ? 'bg-primary/10 text-primary' :
                      order.status === 'shipped' ? 'bg-accent text-accent-foreground' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
