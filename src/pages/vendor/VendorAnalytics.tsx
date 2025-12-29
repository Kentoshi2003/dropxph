import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Package } from 'lucide-react';

const salesData = [
  { day: 'Mon', sales: 2400 },
  { day: 'Tue', sales: 1398 },
  { day: 'Wed', sales: 9800 },
  { day: 'Thu', sales: 3908 },
  { day: 'Fri', sales: 4800 },
  { day: 'Sat', sales: 3800 },
  { day: 'Sun', sales: 4300 },
];

export default function VendorAnalytics() {
  return (
    <div className="p-6 lg:p-8">
      <h1 className="text-2xl font-bold mb-6">Store Analytics</h1>
      
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="border-primary/10 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Weekly Sales Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
                  <XAxis 
                    dataKey="day" 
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
                    tickFormatter={(value) => `₱${value}`} 
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--background))', borderColor: 'hsl(var(--border))' }}
                    cursor={{fill: 'transparent'}}
                  />
                  <Bar 
                    dataKey="sales" 
                    fill="hsl(var(--primary))" 
                    radius={[4, 4, 0, 0]}
                    barSize={40}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
           <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              Top Products
            </CardTitle>
           </CardHeader>
           <CardContent>
             <div className="space-y-4">
               {[1, 2, 3].map((i) => (
                 <div key={i} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/20 rounded-md flex items-center justify-center font-bold text-primary">
                        #{i}
                      </div>
                      <div>
                        <p className="font-medium">Product {i}</p>
                        <p className="text-xs text-muted-foreground">1{i}2 Sales</p>
                      </div>
                    </div>
                    <span className="font-bold">₱{i}4,999</span>
                 </div>
               ))}
             </div>
           </CardContent>
        </Card>
      </div>
    </div>
  );
}
