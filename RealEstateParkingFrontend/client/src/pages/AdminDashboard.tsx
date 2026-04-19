import { useEffect, useState } from 'react';
import { apiClient } from '@/lib/api';
import AdminSidebar from '@/components/AdminSidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Building2, 
  ParkingCircle, 
  Users, 
  DollarSign, 
  TrendingUp 
} from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    apiClient.getDashboardStats().then(setStats);
  }, []);

  const cards = [
    { title: "Total Revenue", val: `$${stats?.totalRevenue?.toLocaleString()}`, icon: DollarSign, color: "text-green-600" },
    { title: "Properties", val: stats?.totalProperties, icon: Building2, color: "text-blue-600" },
    { title: "Parking Spots", val: stats?.totalParkingSpots, icon: ParkingCircle, color: "text-purple-600" },
    { title: "Active Users", val: stats?.totalUsers, icon: Users, color: "text-orange-600" },
  ];

  return (
    <div className="flex">
      <AdminSidebar />
      <main className="flex-1 p-8 bg-muted/20 min-h-screen">
        <h1 className="text-3xl font-bold mb-8">Executive Overview</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {cards.map((card, i) => (
            <Card key={i} className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{card.title}</CardTitle>
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{card.val || "..." }</div>
                <div className="flex items-center text-xs text-green-600 mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" /> +12% from last month
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Placeholder for a Chart or Recent Activity Table */}
        <Card className="col-span-4">
          <CardHeader><CardTitle>Platform Health</CardTitle></CardHeader>
          <CardContent className="h-64 flex items-center justify-center text-muted-foreground border-t">
            System Online - All API Endpoints Operational
          </CardContent>
        </Card>
      </main>
    </div>
  );
}