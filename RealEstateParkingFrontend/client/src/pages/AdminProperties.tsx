import { useState, useEffect } from 'react';
import { useLocation, Link } from 'wouter';
import { apiClient } from '@/lib/api';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { toast } from 'sonner';
import { Edit, Trash2, Plus, Loader2, Building2 } from 'lucide-react';

// This map translates the backend Enum integers (0, 1, 2) into human words
const PROPERTY_TYPES: Record<number, string> = {
  0: "Apartment",
  1: "House",
  2: "Villa",
  3: "Commercial"
};

export default function AdminProperties() {
  const [properties, setProperties] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [, navigate] = useLocation();

  // Load properties on page mount
  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setIsLoading(true);
      const data = await apiClient.getProperties();
      setProperties(data);
    } catch (error) {
      toast.error("Failed to load properties");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this property?")) return;

    try {
      await apiClient.deleteProperty(id);
      toast.success("Property removed successfully");
      // Update local state so the UI refreshes immediately
      setProperties(properties.filter(p => p.id !== id));
    } catch (error) {
      toast.error("Could not delete property. It might have active reservations.");
    }
  };

  return (
    <Layout>
      <div className="container mx-auto py-8 px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Manage Properties</h1>
            <p className="text-muted-foreground">Review, add, and edit property listings.</p>
          </div>
          <Button onClick={() => navigate('/admin/properties/add')} className="gap-2">
            <Plus className="w-4 h-4" /> Add Property
          </Button>
        </div>

        <Card>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : properties.length === 0 ? (
              <div className="text-center py-12">
                <Building2 className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium">No properties found</h3>
                <p className="text-muted-foreground">Start by adding your first listing.</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>City</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Bedrooms</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {properties.map((property) => (
                    <TableRow key={property.id}>
                      <TableCell className="font-medium">{property.title}</TableCell>
                      <TableCell>{property.city}</TableCell>
                      <TableCell>
                        {/* Translate "0" to "Apartment" */}
                        {PROPERTY_TYPES[property.type as number] || "Other"}
                      </TableCell>
                      <TableCell>${property.price?.toLocaleString()}</TableCell>
                      <TableCell>
                        {/* FIX: Use 'bedrooms' from backend instead of 'rooms' */}
                        {property.rooms || 0}
                      </TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button 
                          variant="outline" 
                          size="icon"
                          onClick={() => navigate(`/admin/properties/edit/${property.id}`)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="destructive" 
                          size="icon"
                          onClick={() => handleDelete(property.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}