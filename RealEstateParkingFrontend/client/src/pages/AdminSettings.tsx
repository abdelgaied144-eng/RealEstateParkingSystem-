import { useAuth } from '@/contexts/AuthContext';
import Layout from '@/components/Layout';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { AlertCircle, Save } from 'lucide-react';

export default function AdminSettings() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || user?.role !== 'Admin') {
    return (
      <Layout>
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>Permission denied. Admins only.</AlertDescription>
        </Alert>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">System Settings</h1>
          <p className="text-muted-foreground">Configure global application parameters.</p>
        </div>

        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>General Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fee">Platform Fee Percentage (%)</Label>
              <Input id="fee" type="number" defaultValue="5" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Support Email Address</Label>
              <Input id="email" type="email" defaultValue="support@realestate.com" />
            </div>

            <Button className="mt-4">
              <Save className="w-4 h-4 mr-2" /> Save Settings
            </Button>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}