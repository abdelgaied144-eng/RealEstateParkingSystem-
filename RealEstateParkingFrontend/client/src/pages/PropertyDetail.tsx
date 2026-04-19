import { useRoute, useLocation } from 'wouter';
import { usePropertyById } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Bed, Maximize2, Check, Loader2 } from 'lucide-react';
import Layout from '@/components/Layout';
import { useState } from 'react';
import { toast } from 'sonner';
import { apiClient } from '@/lib/api';

export default function PropertyDetail() {
  const [match, params] = useRoute('/properties/:id');
  const [, setLocation] = useLocation();
  const { data: property, isLoading, error } = usePropertyById(params?.id || '');
  const [isBuying, setIsBuying] = useState(false);
  console.log("DEBUG DATA:", property);
  const isAuthenticated = !!localStorage.getItem('authToken');

  if (!match) return null;

  if (isLoading) {
    return (
      <Layout>
        <div className="flex justify-center items-center py-24">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  if (error || !property) {
    return (
      <Layout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Property not found</p>
        </div>
      </Layout>
    );
  }

  const handleBuy = async () => {
    if (!isAuthenticated) return setLocation('/login');
    
    setIsBuying(true);
    try {
      const res = await apiClient.buyProperty(params!.id);
      toast.success(res.message || "Purchase successful!");
      window.location.reload();
    } catch (error: any) {
      toast.error(error.message || "Purchase failed. Try again.");
    } finally {
      setIsBuying(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Image Gallery */}
        {property.images && property.images.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <img
                src={property.images[0]}
                alt={property.title}
                className="w-full h-[500px] object-cover rounded-xl shadow-lg"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {property.images.slice(1, 5).map((img: string, idx: number) => (
                <img
                  key={idx}
                  src={img}
                  alt={`${property.title} ${idx + 2}`}
                  className="w-full h-60 object-cover rounded-xl shadow-sm hover:opacity-90 transition-opacity"
                />
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">{property.title}</h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary" />
                <span>{property.city}, {property.address}</span>
              </div>
            </div>

            <div className="text-4xl font-bold text-primary">
              ${property.price?.toLocaleString()}
            </div>

            <div className="grid grid-cols-3 gap-4">
              <Card className="border-none bg-muted/50">
                <CardContent className="pt-6 text-center">
                <Bed className="w-6 h-6 text-primary mx-auto mb-2" />
                {/* This checks for bedrooms, then rooms, then defaults to 0 */}
              <p className="text-xl font-bold">
                {property.bedrooms ?? property.rooms ?? property.data?.bedrooms ?? property.data?.rooms ?? 0}
              </p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Rooms</p>
                </CardContent>
              </Card>
              <Card className="border-none bg-muted/50">
                <CardContent className="pt-6 text-center">
                  <Maximize2 className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-xl font-bold">{property.area || 0}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">m²</p>
                </CardContent>
              </Card>
              <Card className="border-none bg-muted/50">
                <CardContent className="pt-6 text-center">
                  <Check className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-xl font-bold capitalize">
                    {property.type === 0 ? "Apartment" : property.type === 1 ? "House" : property.type === 2 ? "Villa" : property.type}
                  </p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Type</p>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Description</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">{property.description}</p>
            </div>
          </div>

<div className="space-y-6">
  <Card className="sticky top-24 border-2 border-primary/10 shadow-xl">
    <CardHeader>
      <CardTitle>Reserve Property</CardTitle>
      <CardDescription>Secure this listing before someone else does.</CardDescription>
    </CardHeader>
    <CardContent className="space-y-4">
      {/* BUY BUTTON */}
      <Button 
        size="lg" 
        className="w-full text-lg h-14 bg-blue-600 hover:bg-blue-700 shadow-lg" 
        onClick={handleBuy} // THIS CONNECTS THE FUNCTION
        disabled={isBuying || property.status !== 'Available'}
      >
        {isBuying ? <Loader2 className="animate-spin mr-2" /> : null}
        {property.status !== 'Available' ? `Property ${property.status}` : `Buy Property ${property.id?.toString().slice(-4)}`}
      </Button>

      {/* CONTACT AGENT BUTTON */}
      <Button 
        variant="outline" 
        className="w-full h-12" 
        size="lg"
        onClick={() => {
          window.location.href = `mailto:agent@realpark.com?subject=Inquiry for ${property.title}`;
          toast.info("Opening your email client...");
        }}
      >
        Contact Agent
      </Button>
    </CardContent>
  </Card>
</div>
        </div>
      </div>
    </Layout>
  );
}