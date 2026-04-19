import { useAuth } from '@/contexts/AuthContext';
import Layout from '@/components/Layout';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';

export default function AdminTransactions() {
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
          <h1 className="text-3xl font-bold">Transactions</h1>
          <p className="text-muted-foreground">Review system payments and revenue.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Payments</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Note: You will need a useTransactions() hook to fetch this data */}
            <div className="text-center py-8 text-muted-foreground">
              Transaction list data fetching to be implemented.
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}