import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { MapPin, User, Menu, X, LogOut } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const [location] = useLocation();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
    const isActive = location === href;
    return (
      <Link href={href} className={`
        text-sm font-medium transition-colors hover:text-secondary relative group
        ${isActive ? "text-secondary font-bold" : "text-foreground/80"}
      `}>
        {children}
        <span className={`
          absolute -bottom-1 left-0 h-0.5 bg-secondary transition-all duration-300
          ${isActive ? "w-full" : "w-0 group-hover:w-full"}
        `} />
      </Link>
    );
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-yellow-400 to-red-600 rounded-lg p-1.5 shadow-md">
               {/* Simplified Elephant/Hampi-like icon representation */}
              <MapPin className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl leading-none text-foreground tracking-tight">Karnataka</span>
              <span className="text-[0.65rem] font-medium text-secondary tracking-[0.2em] uppercase">One State, Many Worlds</span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/destinations">Destinations</NavLink>
          <NavLink href="/bookings">My Bookings</NavLink>
          
          <div className="flex items-center gap-4 ml-4 pl-4 border-l border-border">
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-muted-foreground">
                  Namaskara, {user.username}
                </span>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => logout()}
                  title="Logout"
                  className="hover:text-destructive hover:bg-destructive/10"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Link href="/auth">
                <Button variant="default" className="bg-secondary hover:bg-secondary/90 text-white shadow-lg shadow-secondary/20">
                  <User className="mr-2 h-4 w-4" />
                  Login
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-6 mt-10">
                <Link href="/" onClick={() => setIsOpen(false)} className="text-lg font-medium">Home</Link>
                <Link href="/destinations" onClick={() => setIsOpen(false)} className="text-lg font-medium">Destinations</Link>
                <Link href="/bookings" onClick={() => setIsOpen(false)} className="text-lg font-medium">My Bookings</Link>
                <div className="h-px bg-border my-2" />
                {user ? (
                  <>
                    <p className="text-sm text-muted-foreground">Signed in as {user.username}</p>
                    <Button onClick={() => { logout(); setIsOpen(false); }} variant="outline" className="justify-start">
                      <LogOut className="mr-2 h-4 w-4" /> Logout
                    </Button>
                  </>
                ) : (
                  <Link href="/auth" onClick={() => setIsOpen(false)}>
                    <Button className="w-full bg-secondary">Login / Register</Button>
                  </Link>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
