import { useState } from 'react';
import { Sun, Store, Bell, Shield, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

export default function VendorSettings() {
  const [isVacationMode, setIsVacationMode] = useState(false);
  const [shopName, setShopName] = useState('TechHub Philippines');
  const [shopDescription, setShopDescription] = useState('Your one-stop shop for the latest gadgets and electronics.');

  const handleSaveSettings = () => {
    toast.success('Settings saved successfully!');
  };

  const handleToggleVacation = (enabled: boolean) => {
    setIsVacationMode(enabled);
    toast.success(enabled ? 'Vacation mode enabled' : 'Vacation mode disabled');
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Settings</h1>
        <p className="text-muted-foreground">Manage your shop settings and preferences</p>
      </div>

      <div className="space-y-6 max-w-2xl">
        {/* Vacation Mode */}
        <Card className="border-accent">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Sun className="h-5 w-5 text-accent-foreground" />
              <div>
                <CardTitle>Vacation Mode</CardTitle>
                <CardDescription>Temporarily pause your shop while you're away</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Enable Vacation Mode</p>
                <p className="text-sm text-muted-foreground">
                  Your products won't be visible and you won't receive orders
                </p>
              </div>
              <Switch checked={isVacationMode} onCheckedChange={handleToggleVacation} />
            </div>
          </CardContent>
        </Card>

        {/* Shop Info */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Store className="h-5 w-5 text-primary" />
              <div>
                <CardTitle>Shop Information</CardTitle>
                <CardDescription>Update your shop details</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="shopName">Shop Name</Label>
              <Input
                id="shopName"
                value={shopName}
                onChange={e => setShopName(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="shopDescription">Description</Label>
              <Textarea
                id="shopDescription"
                value={shopDescription}
                onChange={e => setShopDescription(e.target.value)}
                rows={4}
              />
            </div>
            <div>
              <Label htmlFor="logo">Shop Logo</Label>
              <Input id="logo" type="file" accept="image/*" />
            </div>
            <div>
              <Label htmlFor="cover">Cover Image</Label>
              <Input id="cover" type="file" accept="image/*" />
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-primary" />
              <div>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Manage how you receive notifications</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Order Notifications</p>
                <p className="text-sm text-muted-foreground">Get notified for new orders</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Review Notifications</p>
                <p className="text-sm text-muted-foreground">Get notified for new reviews</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Marketing Emails</p>
                <p className="text-sm text-muted-foreground">Receive tips and promotions</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Account */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-primary" />
              <div>
                <CardTitle>Account</CardTitle>
                <CardDescription>Update your account details</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="vendor@techhub.ph" />
            </div>
            <div>
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input id="currentPassword" type="password" />
            </div>
            <div>
              <Label htmlFor="newPassword">New Password</Label>
              <Input id="newPassword" type="password" />
            </div>
          </CardContent>
        </Card>

        <Button onClick={handleSaveSettings} className="w-full">
          Save Settings
        </Button>
      </div>
    </div>
  );
}
