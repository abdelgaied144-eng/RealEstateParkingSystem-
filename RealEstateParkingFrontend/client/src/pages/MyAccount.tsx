import { useMyReservations, useProperties } from '@/hooks/useApi';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button'; // ADDED MISSING IMPORT
import { Building2, ParkingCircle, QrCode, Loader2 } from 'lucide-react';

export default function MyAccount() {
  const { data: reservations, isLoading: resLoading } = useMyReservations();
  const { data: allProps, isLoading: propsLoading } = useProperties();
  
  // Usually stored in localStorage during the login() call in apiClient
  const myUserId = localStorage.getItem('userId'); 
  const myProperties = allProps?.filter(p => p.ownerId === myUserId);

  if (resLoading || propsLoading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-96">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto py-12 px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">My Account</h1>
          <p className="text-muted-foreground">Manage your property holdings and parking access.</p>
        </div>

        <Tabs defaultValue="parking" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 max-w-md h-12">
            <TabsTrigger value="parking" className="text-base">
              <ParkingCircle className="w-4 h-4 mr-2"/> Parking
            </TabsTrigger>
            <TabsTrigger value="properties" className="text-base">
              <Building2 className="w-4 h-4 mr-2"/> Properties
            </TabsTrigger>
          </TabsList>

          <TabsContent value="parking" className="space-y-4">
            {reservations?.length === 0 ? (
              <p className="text-center py-12 text-muted-foreground border rounded-xl border-dashed">No active parking reservations.</p>
            ) : (
              reservations?.map(res => (
                <Card key={res.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="flex items-center justify-between p-6">
                    <div className="space-y-1">
                      <p className="font-bold text-xl text-primary">Spot: {res.spotId}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(res.startTime).toLocaleString()} — {new Date(res.endTime).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Total Paid</p>
                        <p className="font-bold text-lg">${res.amount}</p>
                      </div>
                      <Button variant="outline" size="lg" className="gap-2">
                        <QrCode className="w-5 h-5" />
                        View QR
                      </Button>
                      
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="properties" className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {(!myProperties || myProperties.length === 0) ? (
               <div className="col-span-2 text-center py-12 text-muted-foreground border rounded-xl border-dashed">
                 You don't own any properties yet.
               </div>
             ) : (
               myProperties.map(prop => (
                 <Card key={prop.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                   <img src={prop.images[0]} className="h-48 w-full object-cover" alt={prop.title} />
                   <CardHeader>
                     <CardTitle>{prop.title}</CardTitle>
                     <p className="text-muted-foreground text-sm">{prop.city}, {prop.address}</p>
                   </CardHeader>
                   <CardContent className="flex justify-between items-center">
                      <Badge variant="secondary" className="px-3 py-1 text-sm font-semibold uppercase">Owner</Badge>
                      <Button variant="link" className="text-primary p-0">View Details</Button>
                   </CardContent>
                 </Card>
               ))
             )}
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}