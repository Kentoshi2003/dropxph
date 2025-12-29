import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminCustomers() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Customer Management</h1>
      <Card>
        <CardHeader>
          <CardTitle>All Customers</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">List of all customers will go here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
