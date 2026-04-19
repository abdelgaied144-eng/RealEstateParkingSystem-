import { useState } from 'react';
import { useLocation, useRoute } from 'wouter';
import { apiClient } from '@/lib/api';
import { useAvailableParkingSpots } from '@/hooks/useApi';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Loader2, Calendar } from 'lucide-react';

export default function ParkingBooking() {
  const [, setLocation] = useLocation();
  const { data: spots, isLoading } = useAvailableParkingSpots();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    spotId: '',
    startTime: '',
    endTime: '',
    reservationType: 'Hourly'
  });

  const handleReserve = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.spotId) return toast.error("Please select a spot");

    setIsSubmitting(true);
    try {
      await apiClient.createParkingReservation(formData);
      toast.success("Spot reserved successfully! Check your email for the QR code.");
      setLocation('/my-account');
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Reservation failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-3xl font-bold mb-8">Book a Parking Spot</h1>
        
        <div className="grid md:grid-cols-2 gap-8">
          <form onSubmit={handleReserve} className="space-y-6">
            <Card>
              <CardHeader><CardTitle>Reservation Details</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Start Time</Label>
                  <Input type="datetime-local" required 
                    onChange={e => setFormData({...formData, startTime: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>End Time</Label>
                  <Input type="datetime-local" required 
                    onChange={e => setFormData({...formData, endTime: e.target.value})} />
                </div>
                <Button type="submit" className="w-full h-12" disabled={isSubmitting}>
                  {isSubmitting ? <Loader2 className="animate-spin mr-2" /> : <Calendar className="mr-2" />}
                  Confirm & Reserve
                </Button>
              </CardContent>
            </Card>
          </form>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Select Available Spot</h3>
            {isLoading ? <Loader2 className="animate-spin" /> : (
              <div className="grid grid-cols-2 gap-3">
                {spots?.map(spot => (
                  <button
                    key={spot.id}
                    onClick={() => setFormData({...formData, spotId: spot.id})}
                    className={`p-4 border-2 rounded-xl text-left transition-all ${
                      formData.spotId === spot.id ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                    }`}
                  >
                    <p className="font-bold">{spot.spotNumber}</p>
                    <p className="text-sm text-muted-foreground">${spot.hourlyRate}/hr</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}