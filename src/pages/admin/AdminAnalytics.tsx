import { 
  TrendingUp, 
  Users, 
  ShoppingCart, 
  DollarSign,
  Package,
  Store,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function AdminAnalytics() {
  const [period, setPeriod] = useState('30d');

  const kpis = [
    { label: 'Total Revenue', value: '₱1,234,567', change: '+23.5%', trend: 'up', icon: DollarSign },
    { label: 'Total Orders', value: '2,847', change: '+12.3%', trend: 'up', icon: ShoppingCart },
    { label: 'Active Vendors', value: '156', change: '+8.1%', trend: 'up', icon: Store },
    { label: 'New Users', value: '1,429', change: '-3.2%', trend: 'down', icon: Users },
    { label: 'Products Listed', value: '4,523', change: '+18.7%', trend: 'up', icon: Package },
    { label: 'Conversion Rate', value: '3.24%', change: '+0.8%', trend: 'up', icon: TrendingUp },
  ];

  const topVendors = [
    { name: 'TechHub Philippines', sales: 234567, orders: 543 },
    { name: 'Fashion Forward', sales: 187234, orders: 421 },
    { name: 'HomeStyle PH', sales: 145678, orders: 312 },
    { name: 'Beauty Bliss', sales: 123456, orders: 287 },
    { name: 'Sports Central', sales: 98765, orders: 198 },
  ];

  const topProducts = [
    { name: 'Wireless Bluetooth Earbuds Pro', sales: 543, revenue: 1357557 },
    { name: 'Smart Watch Series X', sales: 321, revenue: 1604679 },
    { name: 'Korean Style Oversized Hoodie', sales: 654, revenue: 587946 },
    { name: 'Korean Skincare Set', sales: 234, revenue: 701766 },
    { name: 'RGB Gaming Keyboard', sales: 187, revenue: 654313 },
  ];

  const categoryStats = [
    { name: 'Electronics', percentage: 35 },
    { name: 'Fashion', percentage: 28 },
    { name: 'Beauty', percentage: 18 },
    { name: 'Home & Living', percentage: 12 },
    { name: 'Other', percentage: 7 },
  ];

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1">Platform Analytics</h1>
          <p className="text-muted-foreground">Overview of platform performance</p>
        </div>
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
            <SelectItem value="1y">Last year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* KPIs */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {kpis.map((kpi, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <kpi.icon className="h-6 w-6 text-primary" />
                </div>
                <div className={`flex items-center gap-1 text-sm ${
                  kpi.trend === 'up' ? 'text-primary' : 'text-destructive'
                }`}>
                  {kpi.trend === 'up' ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                  {kpi.change}
                </div>
              </div>
              <p className="text-2xl font-bold">{kpi.value}</p>
              <p className="text-sm text-muted-foreground">{kpi.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Top Vendors */}
        <Card>
          <CardHeader>
            <CardTitle>Top Vendors by Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topVendors.map((vendor, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-sm font-medium text-primary">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-medium">{vendor.name}</p>
                      <p className="text-sm text-muted-foreground">{vendor.orders} orders</p>
                    </div>
                  </div>
                  <p className="font-semibold">₱{vendor.sales.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle>Top Products by Sales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-sm font-medium text-accent-foreground">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-medium text-sm line-clamp-1">{product.name}</p>
                      <p className="text-sm text-muted-foreground">{product.sales} units sold</p>
                    </div>
                  </div>
                  <p className="font-semibold text-sm">₱{product.revenue.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Sales by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="percentage"
                >
                  {categoryStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#f97316', '#3b82f6', '#ec4899', '#22c55e', '#8b5cf6'][index % 5]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {categoryStats.map((cat, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: ['#f97316', '#3b82f6', '#ec4899', '#22c55e', '#8b5cf6'][i % 5] }}
                />
                <span className="flex-1">{cat.name}</span>
                <span className="font-medium">{cat.percentage}%</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
