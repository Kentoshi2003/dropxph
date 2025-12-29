import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminSettings() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Platform Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Platform configuration options will go here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
