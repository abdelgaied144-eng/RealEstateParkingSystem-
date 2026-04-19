import { Link, useLocation } from 'wouter';
import { 
  LayoutDashboard, 
  Building2, 
  ParkingCircle, 
  Users, 
  Receipt, 
  Settings,
  LogOut 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button'; // Ensure this path is correct
import { apiClient } from '@/lib/api';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
  { icon: Building2, label: 'Properties', href: '/admin/properties' },
  { icon: ParkingCircle, label: 'Parking Spots', href: '/admin/parking' },
  { icon: Users, label: 'User Management', href: '/admin/users' },
  { icon: Receipt, label: 'Transactions', href: '/admin/transactions' },
];

export default function AdminSidebar() {
  const [location, setLocation] = useLocation();

  const handleLogout = () => {
    apiClient.logout();
    setLocation('/login');
  };

  return (
    <div className="w-64 bg-card border-r h-screen sticky top-0 flex flex-col shadow-sm">
      <div className="p-6 border-b">
        <h2 className="text-xl font-bold text-primary tracking-tight">Admin Portal</h2>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <Link 
            key={item.href} 
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
              location === item.href 
                ? "bg-primary text-primary-foreground shadow-md" 
                : "hover:bg-muted text-muted-foreground hover:text-foreground"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t space-y-2">
        <Link href="/admin/settings">
          <Button variant="ghost" className="w-full justify-start text-muted-foreground">
            <Settings className="w-5 h-5 mr-3" /> Settings
          </Button>
        </Link>
        
        <Button 
          variant="ghost" 
          className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5 mr-3" /> Logout
        </Button>
      </div>
    </div>
  );
}