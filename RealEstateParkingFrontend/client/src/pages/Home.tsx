import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, ParkingCircle, TrendingUp, Shield } from 'lucide-react';
import Layout from '@/components/Layout';

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 text-center space-y-6 mb-20">
        <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
          Find Your Perfect <span className="text-primary">Property & Parking</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Discover premium real estate listings and secure convenient parking spaces all in one platform.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/properties" asChild>
            <Button size="lg" className="gap-2">
              <Building2 className="w-5 h-5" />
              Browse Properties
            </Button>
          </Link>
          <Link href="/parking" asChild>
            <Button size="lg" variant="outline" className="gap-2">
              <ParkingCircle className="w-5 h-5" />
              Find Parking
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 mb-20">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose RealPark?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader>
              <Building2 className="w-8 h-8 text-primary mb-2" />
              <CardTitle>Wide Selection</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Browse thousands of properties from verified owners across multiple cities.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <ParkingCircle className="w-8 h-8 text-primary mb-2" />
              <CardTitle>Smart Parking</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Real-time parking availability with QR code entry for seamless access.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="w-8 h-8 text-primary mb-2" />
              <CardTitle>Secure Payments</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                All transactions are protected with industry-leading security standards.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <TrendingUp className="w-8 h-8 text-primary mb-2" />
              <CardTitle>Best Deals</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Competitive pricing and exclusive offers for our valued members.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground rounded-lg text-center space-y-6 mb-20">
        <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
        <p className="text-lg opacity-90 max-w-2xl mx-auto">
          Join thousands of satisfied users who have found their ideal properties and parking solutions.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/register" asChild>
            <Button size="lg">
              Create Account
            </Button>
          </Link>
          <Link href="/properties" asChild>
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Explore Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-20">
        <div>
          <p className="text-4xl font-bold text-primary mb-2">5,000+</p>
          <p className="text-muted-foreground">Active Properties</p>
        </div>
        <div>
          <p className="text-4xl font-bold text-primary mb-2">2,000+</p>
          <p className="text-muted-foreground">Parking Spaces</p>
        </div>
        <div>
          <p className="text-4xl font-bold text-primary mb-2">50,000+</p>
          <p className="text-muted-foreground">Happy Users</p>
        </div>
      </section>
    </Layout>
  );
}
