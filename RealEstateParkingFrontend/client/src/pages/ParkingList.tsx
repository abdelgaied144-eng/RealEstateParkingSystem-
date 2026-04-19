import { useState } from 'react';
import { useAvailableParkingSpots } from '@/hooks/useApi';
import { useAuth } from '@/contexts/AuthContext';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ParkingCircle, DollarSign, Calendar, Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { apiClient } from '@/lib/api';
import { toast } from 'sonner';
import Layout from '@/components/Layout';

export default function ParkingList() {
  const { data: spots, isLoading, error } = useAvailableParkingSpots();
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [selectedSpot, setSelectedSpot] = useState<any>(null);
  const [isReserving, setIsReserving] = useState(false);
  const [reservationData, setReservationData] = useState({
    startTime: '',
    endTime: '',
    reservationType: 'Hourly',
  });

  const handleReserve = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!reservationData.startTime || !reservationData.endTime) {
      toast.error('Please select start and end times');
      return;
    }

    setIsReserving(true);
    try {
      await apiClient.createParkingReservation({
        spotId: selectedSpot.id,
        startTime: reservationData.startTime,
        endTime: reservationData.endTime,
        reservationType: reservationData.reservationType,
      });
      toast.success('Parking reserved successfully!');
      setSelectedSpot(null);
      navigate('/reservations');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to reserve parking');
    } finally {
      setIsReserving(false);
    }
  };

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Find Parking</h1>
          <p className="text-muted-foreground">
            Browse available parking spots and reserve your space
          </p>
        </div>

        {!isAuthenticated && (
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <span>Please </span>
              <a href="/login" className="text-primary hover:underline font-medium">
                sign in
              </a>
              <span> to reserve parking spaces.</span>
            </AlertDescription>
          </Alert>
        )}

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Failed to load parking spots</p>
          </div>
        ) : !spots || spots.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No parking spots available at the moment</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {spots.map((spot: any) => (
              <Card key={spot.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <ParkingCircle className="w-5 h-5 text-primary" />
                        Spot {spot.spotNumber}
                      </CardTitle>
                      <CardDescription>
                        {spot.status === 'Available' ? (
                          <span className="text-green-600 font-medium">Available</span>
                        ) : (
                          <span className="text-red-600 font-medium">Occupied</span>
                        )}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Hourly Rate</span>
                      <span className="font-semibold">${spot.hourlyRate}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Daily Rate</span>
                      <span className="font-semibold">${spot.dailyRate}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Monthly Rate</span>
                      <span className="font-semibold">${spot.monthlyRate}</span>
                    </div>
                  </div>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        className="w-full"
                        disabled={spot.status !== 'Available' || !isAuthenticated}
                        onClick={() => setSelectedSpot(spot)}
                      >
                        {spot.status === 'Available' ? 'Reserve Now' : 'Unavailable'}
                      </Button>
                    </DialogTrigger>
                    {selectedSpot?.id === spot.id && (
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Reserve Parking Spot {spot.spotNumber}</DialogTitle>
                          <DialogDescription>
                            Select your reservation dates and type
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="startTime">Start Time</Label>
                            <Input
                              id="startTime"
                              type="datetime-local"
                              value={reservationData.startTime}
                              onChange={(e) =>
                                setReservationData({
                                  ...reservationData,
                                  startTime: e.target.value,
                                })
                              }
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="endTime">End Time</Label>
                            <Input
                              id="endTime"
                              type="datetime-local"
                              value={reservationData.endTime}
                              onChange={(e) =>
                                setReservationData({
                                  ...reservationData,
                                  endTime: e.target.value,
                                })
                              }
                            />
                          </div>

                          <Button
                            onClick={handleReserve}
                            disabled={isReserving}
                            className="w-full"
                          >
                            {isReserving ? (
                              <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Reserving...
                              </>
                            ) : (
                              'Confirm Reservation'
                            )}
                          </Button>
                        </div>
                      </DialogContent>
                    )}
                  </Dialog>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
