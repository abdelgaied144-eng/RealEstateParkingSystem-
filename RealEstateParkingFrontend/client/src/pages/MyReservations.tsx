import { useMyReservations } from '@/hooks/useApi';
import { useAuth } from '@/contexts/AuthContext';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, MapPin, Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { apiClient } from '@/lib/api';
import { toast } from 'sonner';
import Layout from '@/components/Layout';

export default function MyReservations() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const { data: reservations, isLoading, error } = useMyReservations();

  if (!isAuthenticated) {
    return (
      <Layout>
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Please <a href="/login" className="underline font-medium">sign in</a> to view your reservations.
          </AlertDescription>
        </Alert>
      </Layout>
    );
  }

  const handleCancel = async (reservationId: string) => {
    if (confirm('Are you sure you want to cancel this reservation?')) {
      try {
        await apiClient.cancelReservation(reservationId);
        toast.success('Reservation cancelled successfully');
        // Refresh the page to update the list
        window.location.reload();
      } catch (err: any) {
        toast.error(err.response?.data?.message || 'Failed to cancel reservation');
      }
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'text-green-600 bg-green-50';
      case 'Pending':
        return 'text-amber-600 bg-amber-50';
      case 'Cancelled':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">My Reservations</h1>
          <p className="text-muted-foreground">
            View and manage your parking reservations
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Failed to load reservations</p>
          </div>
        ) : !reservations || reservations.length === 0 ? (
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground mb-4">You don't have any reservations yet</p>
              <Button onClick={() => navigate('/parking')}>
                Browse Parking Spots
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {reservations.map((reservation: any) => (
              <Card key={reservation.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>Parking Spot {reservation.spotId}</CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-2">
                        <Calendar className="w-4 h-4" />
                        {new Date(reservation.startTime).toLocaleDateString()} -{' '}
                        {new Date(reservation.endTime).toLocaleDateString()}
                      </CardDescription>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(reservation.status)}`}>
                      {reservation.status || 'Active'}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Start Time</p>
                      <p className="font-medium">
                        {new Date(reservation.startTime).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">End Time</p>
                      <p className="font-medium">
                        {new Date(reservation.endTime).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Amount</p>
                      <p className="font-medium text-lg text-primary">
                        ${reservation.amount?.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {reservation.qrCodeData && (
                    <div className="p-4 bg-surface rounded-lg">
                      <p className="text-sm text-muted-foreground mb-2">QR Code for Entry</p>
                      <img
                        src={`data:image/png;base64,${reservation.qrCodeData}`}
                        alt="QR Code"
                        className="w-32 h-32"
                      />
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1">
                      View Details
                    </Button>
                    {reservation.status !== 'Cancelled' && (
                      <Button
                        variant="destructive"
                        className="flex-1"
                        onClick={() => handleCancel(reservation.id)}
                      >
                        Cancel Reservation
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
