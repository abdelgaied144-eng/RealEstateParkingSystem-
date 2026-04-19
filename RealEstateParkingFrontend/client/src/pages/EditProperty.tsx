import { useState, useEffect } from 'react';
import { useLocation, useRoute } from 'wouter';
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

export default function EditProperty() {
  const [, params] = useRoute("/admin/properties/edit/:id");
  const [, navigate] = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Property ID from URL
  const propertyId = params?.id || "";

  // Image states
  const [imageUrl, setImageUrl] = useState('');
  const [images, setImages] = useState<string[]>([]);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    city: '',
    address: '',
    type: '0', 
    rooms: '1',
    area: '',
  });

  // Load existing data on mount
  useEffect(() => {
    if (!propertyId) return;

    const loadProperty = async () => {
      try {
        const data = await apiClient.getProperty(propertyId);
        setFormData({
          title: data.title,
          description: data.description,
          price: data.price.toString(),
          city: data.city,
          address: data.address || '',
          type: data.type.toString(),
          rooms: (data.rooms || 0).toString(),
          area: (data.area || 0).toString(),
        });
        setImages(data.images || []);
      } catch (error) {
        toast.error("Could not load property details");
        navigate('/admin/properties');
      } finally {
        setIsLoading(false);
      }
    };
    loadProperty();
  }, [propertyId, navigate]);

  const addImage = () => {
    if (!imageUrl.startsWith('http')) {
      toast.error("Enter a valid URL");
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
    if (!propertyId) return;
    setIsSubmitting(true);

    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        city: formData.city,
        address: formData.address,
        type: parseInt(formData.type),
        price: parseFloat(formData.price) || 0,
        rooms: parseInt(formData.rooms) || 0, // ✅ Correct Backend Naming
        area: parseFloat(formData.area) || 0,
        status: 0, // Available
        images: images, // ✅ Sending the current image list
        amenities: []
      };

      await apiClient.updateProperty(propertyId, payload);
      toast.success("Property updated successfully!");
      navigate('/admin/properties');
    } catch (error) {
      toast.error("Failed to save changes");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center p-20">
          <Loader2 className="animate-spin h-8 w-8 text-primary" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-5xl mx-auto py-8 px-4">
        <Button variant="ghost" onClick={() => navigate('/admin/properties')} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
        </Button>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader><CardTitle>Edit Information</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Price ($)</Label>
                    <Input type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Rooms</Label>
                    <Input type="number" value={formData.rooms} onChange={e => setFormData({...formData, rooms: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea className="h-32" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><ImageIcon className="w-5 h-5" /> Images</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input placeholder="URL..." value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
                  <Button type="button" size="icon" onClick={addImage}><Plus className="w-4 h-4" /></Button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {images.map((img, i) => (
                    <div key={i} className="relative group aspect-video bg-muted rounded border overflow-hidden">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                      <button onClick={() => removeImage(i)} className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100">
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="animate-spin mr-2" /> : <Save className="mr-2" />} Save Changes
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
}