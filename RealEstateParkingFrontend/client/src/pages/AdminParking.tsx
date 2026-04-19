import { useState, useEffect } from 'react';
import { apiClient, ParkingSpotDto } from '@/lib/api';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2, Loader2 } from 'lucide-react'; // Removed p6 typo
import { toast } from 'sonner';

export default function AdminParking() {
  const [spots, setSpots] = useState<ParkingSpotDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [newSpot, setNewSpot] = useState({ spotNumber: '', hourlyRate: 0 });

  useEffect(() => {
    fetchSpots();
  }, []);

  const fetchSpots = async () => {
    try {
      const data = await apiClient.getParkingSpots();
      setSpots(data);
    } catch (error) {
      toast.error("Failed to load parking spots");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSpot = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsAdding(true);
  try {
    // 1. Clean the payload: send numbers for rates, and no string status
    const payload = {
      spotNumber: newSpot.spotNumber,
      hourlyRate: Number(newSpot.hourlyRate),
      dailyRate: Number(newSpot.hourlyRate) * 8,
      monthlyRate: Number(newSpot.hourlyRate) * 150,
      // status: 0 // Use 0 for Available if your DTO requires it, otherwise remove it
    };

    console.log("Creating Spot with payload:", payload);
    const created = await apiClient.createParkingSpot(payload);
    
    setSpots([...spots, created]);
    setNewSpot({ spotNumber: '', hourlyRate: 0 });
    toast.success("Parking spot created successfully!");
  } catch (error: any) {
    // Better error logging
    const message = error.response?.data?.message || "Error creating spot.";
    toast.error(message);
  } finally {
    setIsAdding(false);
  }
};

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure? This will remove the spot permanently.")) return;
    try {
      await apiClient.deleteParkingSpot(id);
      setSpots(spots.filter(s => s.id !== id));
      toast.success("Spot deleted");
    } catch (error) {
      toast.error("Could not delete. Check if there's an active reservation.");
    }
  };

  return (
    <Layout>
      <div className="p-8 max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold tracking-tight">Parking Management</h1>
          <p className="text-muted-foreground">Manage physical parking inventory and rates.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-1 border-2">
            <CardHeader><CardTitle>Register New Spot</CardTitle></CardHeader>
            <CardContent>
              <form onSubmit={handleCreateSpot} className="space-y-6">
                <div className="space-y-2">
                  <Label>Spot Identification (e.g., A-101)</Label>
                  <Input required placeholder="Enter number..." value={newSpot.spotNumber} 
                    onChange={e => setNewSpot({...newSpot, spotNumber: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Hourly Base Rate ($)</Label>
                  <Input type="number" required placeholder="15" value={newSpot.hourlyRate || ''} 
                    onChange={e => setNewSpot({...newSpot, hourlyRate: parseFloat(e.target.value)})} />
                </div>
                <Button type="submit" className="w-full h-12" disabled={isAdding}>
                  {isAdding ? <Loader2 className="animate-spin mr-2" /> : <Plus className="mr-2 h-4 w-4" />}
                  Add to System
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader><CardTitle>System Inventory</CardTitle></CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center p-12"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {spots.length === 0 && <p className="text-muted-foreground py-8 text-center col-span-2">No spots found.</p>}
                  {spots.map(spot => (
                    <div key={spot.id} className="flex items-center justify-between p-5 border rounded-xl hover:border-primary/50 transition-colors bg-card shadow-sm">
                      <div className="space-y-1">
                        <p className="font-extrabold text-xl">{spot.spotNumber}</p>
                        <p className="text-sm font-medium text-primary">${spot.hourlyRate}/hr</p>
                        <Badge variant={spot.status === 'Available' ? 'outline' : 'destructive'}>
                          {spot.status}
                        </Badge>
                      </div>
                      <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => handleDelete(spot.id)}>
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}