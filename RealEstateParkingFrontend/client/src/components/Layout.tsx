import React from 'react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Menu, X, Home, Building2, ParkingCircle, LogOut, LogIn, User } from 'lucide-react';
import { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="container flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary hover:text-primary/80 transition-colors">
            <Building2 className="w-6 h-6" />
            <span>RealPark</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/properties" className={`text-sm font-medium transition-colors ${
              isActive('/properties') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}>
              Properties
            </Link>
            <Link href="/parking" className={`text-sm font-medium transition-colors ${
              isActive('/parking') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}>
              Parking
            </Link>
            {isAuthenticated && (
              <>
                <Link href="/reservations" className={`text-sm font-medium transition-colors ${
                  isActive('/reservations') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                }`}>
                  My Reservations
                </Link>
                {user?.role === 'Admin' && (
                  <Link href="/admin" className={`text-sm font-medium transition-colors ${
                    isActive('/admin') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                  }`}>
                    Admin
                  </Link>
                )}
              </>
            )}
          </nav>

          {/* Auth Section */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <div className="text-sm">
                  <p className="font-medium text-foreground">{user?.name}</p>
                  <p className="text-xs text-muted-foreground">{user?.role}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/login" asChild>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <LogIn className="w-4 h-4" />
                    Login
                  </Button>
                </Link>
                <Link href="/register" asChild>
                  <Button size="sm" className="gap-2">
                    <User className="w-4 h-4" />
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-surface rounded-lg"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-surface">
            <nav className="container py-4 flex flex-col gap-4">
              <Link href="/properties" className="text-sm font-medium text-foreground hover:text-primary">
                Properties
              </Link>
              <Link href="/parking" className="text-sm font-medium text-foreground hover:text-primary">
                Parking
              </Link>
              {isAuthenticated && (
                <>
                  <Link href="/reservations" className="text-sm font-medium text-foreground hover:text-primary">
                    My Reservations
                  </Link>
                  {user?.role === 'Admin' && (
                    <Link href="/admin" className="text-sm font-medium text-foreground hover:text-primary">
                      Admin
                    </Link>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={logout}
                    className="justify-start gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </Button>
                </>
              )}
              {!isAuthenticated && (
                <div className="flex gap-2">
                  <Link href="/login" asChild>
                    <Button variant="outline" size="sm" className="flex-1">Login</Button>
                  </Link>
                  <Link href="/register" asChild>
                    <Button size="sm" className="flex-1">Sign Up</Button>
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 container py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-border mt-16">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">RealPark</h3>
              <p className="text-sm text-muted-foreground">
                Your complete solution for real estate and smart parking management.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/properties" className="hover:text-foreground">Properties</Link></li>
                <li><Link href="/parking" className="hover:text-foreground">Parking</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">About</a></li>
                <li><a href="#" className="hover:text-foreground">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>&copy; 2026 RealPark. All rights reserved.</p>
            <p>Built with React + Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
