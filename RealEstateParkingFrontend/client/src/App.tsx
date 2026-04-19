import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider } from "./contexts/AuthContext";

// Page Imports
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PropertyList from "./pages/PropertyList";
import PropertyDetail from "./pages/PropertyDetail";
import ParkingList from "./pages/ParkingList";
import MyReservations from "./pages/MyReservations";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";
import AdminProperties from "./pages/AdminProperties";
import AdminUsers from "./pages/AdminUsers";
import AdminTransactions from "./pages/AdminTransactions";
import AdminSettings from "./pages/AdminSettings";
import AddProperty from "./pages/AddProperty";
import AdminParking from "./pages/AdminParking";
import MyAccount from "./pages/MyAccount";
import ParkingBooking from "./pages/ParkingBooking";
import EditProperty from "./pages/EditProperty";
function Router() {
  return (
    <Switch>
      {/* Admin Routes */}
      <Route path="/admin/properties/edit/:id" component={EditProperty} />
      <Route path="/admin/properties/new" component={AddProperty} />
      <Route path="/reserve-parking" component={ParkingBooking} />
      <Route path="/my-account" component={MyAccount} />
      <Route path="/admin/parking" component={AdminParking} />
      <Route path="/admin/properties/add" component={AddProperty} />
      <Route path="/admin/properties" component={AdminProperties} />
      <Route path="/admin/users" component={AdminUsers} />
      <Route path="/admin/transactions" component={AdminTransactions} />
      <Route path="/admin/settings" component={AdminSettings} />
      {/* Public Routes */}
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      
      {/* Property & Parking Routes */}
      <Route path="/properties" component={PropertyList} />
      <Route path="/properties/:id" component={PropertyDetail} />
      <Route path="/parking" component={ParkingList} />
      
      {/* User & Admin Routes */}
      <Route path="/reservations" component={MyReservations} />
      <Route path="/admin" component={AdminDashboard} />

      {/* Fallback Routes */}
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;