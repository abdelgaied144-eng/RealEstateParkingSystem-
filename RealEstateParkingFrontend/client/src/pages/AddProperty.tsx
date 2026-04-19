import { useState } from 'react';
import { useLocation } from 'wouter';
import { useAuth } from '@/contexts/AuthContext';
import { apiClient } from '@/lib/api'; 
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Loader2, ArrowLeft, Save, Plus, X, Image as ImageIcon } from 'lucide-react';

export default function AddProperty() {
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Image management state
  const [imageUrl, setImageUrl] = useState('');
  const [images, setImages] = useState<string[]>([
    "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1000"
  ]);

  // Form state - Note: type is '0' to match .NET Enum indexing
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    city: '',
    address: '',
    type: '0', 
    rooms: '1',
    area: '', 
    status: 'Available'
  });

  // Admin Protection
  if (!isAuthenticated || user?.role !== 'Admin') {
    return <Layout><div className="p-8 text-center">Access Denied. Admins only.</div></Layout>;
  }

  const addImage = () => {
    if (!imageUrl || !imageUrl.startsWith('http')) {
      toast.error("Please enter a valid image URL");
      return;
    }
    setImages([...images, imageUrl]);
    setImageUrl('');
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Create the payload matching the backend PropertyDto exactly
      const payload = {
        title: formData.title,
        description: formData.description,
        city: formData.city,
        address: formData.address,
        // Convert string inputs to the numbers the backend expects
        type: parseInt(formData.type), 
        price: parseFloat(formData.price) || 0,
        rooms: parseInt(formData.rooms) || 1,
        bathrooms: 1, 
        area: parseFloat(formData.area) || 0, 
        images: images,
        amenities: []
      };

      console.log("Submitting to Backend:", payload);
      
      await apiClient.createProperty(payload);
      toast.success("Property listed successfully!");
      navigate('/admin/properties');
      
    } catch (error: any) {
      console.error("Validation Error Details:", error.response?.data?.errors);
      toast.error("Failed to save property. Check all numeric fields.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto py-8 px-4">
        <Button variant="ghost" onClick={() => navigate('/admin/properties')} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
        </Button>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Details Section */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Property Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Property Title</Label>
                  <Input 
                    placeholder="Luxury Villa in 6th of October"
                    required 
                    value={formData.title} 
                    onChange={e => setFormData({...formData, title: e.target.value})} 
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Price ($)</Label>
                    <Input type="number" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Property Type</Label>
                    <Select value={formData.type} onValueChange={v => setFormData({...formData, type: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">Apartment</SelectItem>
                        <SelectItem value="1">House</SelectItem>
                        <SelectItem value="2">Villa</SelectItem>
                        <SelectItem value="3">Commercial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>City</Label>
                    <Input required value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Area (Square Footage)</Label>
                    <Input 
                      type="number" 
                      required 
                      placeholder="e.g. 1500"
                      value={formData.area} 
                      onChange={e => setFormData({...formData, area: e.target.value})} 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Bedrooms</Label>
                    <Input type="number" required value={formData.rooms} onChange={e => setFormData({...formData, rooms: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Full Address</Label>
                    <Input required value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea 
                    className="h-32"
                    placeholder="Describe the property amenities and location highlights..."
                    value={formData.description} 
                    onChange={e => setFormData({...formData, description: e.target.value})} 
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Media & Action Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="w-5 h-5" /> Media Gallery
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input 
                    placeholder="Paste image URL..." 
                    value={imageUrl} 
                    onChange={(e) => setImageUrl(e.target.value)}
                  />
                  <Button type="button" size="icon" onClick={addImage}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto pt-2">
                    {images.map((img, index) => (
                        <div key={index} className="relative group rounded-md border overflow-hidden aspect-video bg-muted">
                            <img src={img} alt="Preview" className="w-full h-full object-cover" />
                            <button 
                                type="button"
                                onClick={() => removeImage(index)}
                                className="absolute top-1 right-1 bg-destructive text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            <Button type="submit" className="w-full h-12 text-lg shadow-lg" disabled={isSubmitting}>
              {isSubmitting ? (
                <><Loader2 className="animate-spin mr-2" /> Saving...</>
              ) : (
                <><Save className="mr-2" /> Save Property</>
              )}
            </Button>
          </div>

        </form>
      </div>
    </Layout>
  );
}