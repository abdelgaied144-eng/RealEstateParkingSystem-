import { useState } from 'react';
import { Link } from 'wouter';
import { useProperties } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, DollarSign, Bed, Maximize2, Loader2 } from 'lucide-react';
import Layout from '@/components/Layout';

export default function PropertyList() {
  const { data: properties, isLoading, error } = useProperties();
  const [filters, setFilters] = useState({
    city: '',
    type: '',
    minPrice: '',
    maxPrice: '',
  });

  const filteredProperties = properties?.filter((property: any) => {
    if (filters.city && !property.city.toLowerCase().includes(filters.city.toLowerCase())) return false;
    if (filters.type && property.type !== filters.type) return false;
    if (filters.minPrice && property.price < parseInt(filters.minPrice)) return false;
    if (filters.maxPrice && property.price > parseInt(filters.maxPrice)) return false;
    return true;
  }) || [];

  return (
    <Layout>
      <div className="space-y-8">
        {/* Filters */}
        <div className="bg-surface p-6 rounded-lg border border-border">
          <h3 className="font-semibold mb-4">Filter Properties</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                placeholder="Search city..."
                value={filters.city}
                onChange={(e) => setFilters({ ...filters, city: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
<Select value={filters.type} onValueChange={(value) => setFilters({ ...filters, type: value })}>
  <SelectTrigger id="type">
    <SelectValue placeholder="All Types" />
  </SelectTrigger>
  <SelectContent>
    {/* Change value="" to value="all" */}
    <SelectItem value="all">All Types</SelectItem>
    <SelectItem value="Apartment">Apartment</SelectItem>
    <SelectItem value="House">House</SelectItem>
    <SelectItem value="Commercial">Commercial</SelectItem>
    <SelectItem value="Land">Land</SelectItem>
  </SelectContent>
</Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="minPrice">Min Price</Label>
              <Input
                id="minPrice"
                type="number"
                placeholder="0"
                value={filters.minPrice}
                onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="maxPrice">Max Price</Label>
              <Input
                id="maxPrice"
                type="number"
                placeholder="999999"
                value={filters.maxPrice}
                onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
              />
            </div>

            <div className="flex items-end">
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setFilters({ city: '', type: '', minPrice: '', maxPrice: '' })}
              >
                Reset
              </Button>
            </div>
          </div>
        </div>

        {/* Properties Grid */}
        <div>
          <h2 className="text-2xl font-bold mb-6">
            {filteredProperties.length} Properties Found
          </h2>

          {isLoading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Failed to load properties</p>
            </div>
          ) : filteredProperties.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No properties found matching your criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProperties.map((property: any) => (
                <Link key={property.id} href={`/properties/${property.id}`} asChild>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                    {property.images?.[0] && (
                      <div className="w-full h-48 bg-surface overflow-hidden">
                        <img
                          src={property.images[0]}
                          alt={property.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform"
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="line-clamp-2">{property.title}</CardTitle>
                      <CardDescription className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {property.city}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-2xl font-bold text-primary">
                        ${property.price?.toLocaleString()}
                      </p>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Bed className="w-4 h-4 text-muted-foreground" />
                          <span>{property.rooms} Rooms</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Maximize2 className="w-4 h-4 text-muted-foreground" />
                          <span>{property.area} m²</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-muted-foreground" />
                          <span className="text-xs">{property.type}</span>
                        </div>
                      </div>
                      <Button className="w-full">View Details</Button>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
