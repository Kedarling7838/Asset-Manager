import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useBookings, useCreateBooking } from "@/hooks/use-bookings";
import { useDestinations } from "@/hooks/use-destinations";
import { useHotels } from "@/hooks/use-hotels";
import { useAuth } from "@/hooks/use-auth";
import { useState, useMemo } from "react";
import { Link, useLocation } from "wouter";
import { format } from "date-fns";
import { Calendar as CalendarIcon, CreditCard, Ticket, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";

export default function Bookings() {
  const { user } = useAuth();
  const [_, setLocation] = useLocation();
  const { data: myBookings, isLoading: loadingBookings } = useBookings();
  const { data: destinations } = useDestinations();
  const createBooking = useCreateBooking();

  // Form State
  const [selectedDestId, setSelectedDestId] = useState<string>("");
  const [selectedHotelId, setSelectedHotelId] = useState<string>("");
  const [date, setDate] = useState<Date>();
  const [days, setDays] = useState<number>(1);
  const [showPayment, setShowPayment] = useState(false);

  // Derived Data
  const { data: hotels } = useHotels(selectedDestId ? parseInt(selectedDestId) : undefined);
  
  const selectedHotel = useMemo(() => 
    hotels?.find(h => h.id === parseInt(selectedHotelId)), 
    [hotels, selectedHotelId]
  );

  const totalPrice = selectedHotel ? selectedHotel.pricePerNight * days : 0;

  // Handlers
  const handleBookClick = () => {
    if (!user) {
      setLocation("/auth");
      return;
    }
    if (selectedHotel && date) {
      setShowPayment(true);
    }
  };

  const handlePaymentConfirm = () => {
    if (!user || !selectedHotel || !date) return;

    createBooking.mutate({
      userId: user.id,
      hotelId: selectedHotel.id,
      travelDate: date,
      days: days,
      totalPrice: totalPrice,
    }, {
      onSuccess: () => {
        setShowPayment(false);
        // Reset form
        setSelectedDestId("");
        setSelectedHotelId("");
        setDate(undefined);
        setDays(1);
      }
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <div className="bg-accent/5 py-12 border-b">
        <div className="container">
          <h1 className="font-display text-4xl font-bold mb-2">Trip Planner</h1>
          <p className="text-muted-foreground">Book your stay at government-approved KSTDC hotels.</p>
        </div>
      </div>

      <div className="container py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Booking Form */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="shadow-lg border-t-4 border-t-primary">
            <CardHeader>
              <CardTitle className="font-display text-2xl">New Booking</CardTitle>
              <CardDescription>Fill in the details to reserve your accommodation.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Destination</Label>
                  <Select value={selectedDestId} onValueChange={setSelectedDestId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Destination" />
                    </SelectTrigger>
                    <SelectContent>
                      {destinations?.map(d => (
                        <SelectItem key={d.id} value={d.id.toString()}>{d.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Hotel</Label>
                  <Select value={selectedHotelId} onValueChange={setSelectedHotelId} disabled={!selectedDestId}>
                    <SelectTrigger>
                      <SelectValue placeholder={selectedDestId ? "Select Hotel" : "Choose destination first"} />
                    </SelectTrigger>
                    <SelectContent>
                      {hotels?.map(h => (
                        <SelectItem key={h.id} value={h.id.toString()}>
                          {h.name} - ₹{h.pricePerNight}/night
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 flex flex-col">
                  <Label className="mb-2">Check-in Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={`w-full justify-start text-left font-normal ${!date && "text-muted-foreground"}`}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                        disabled={(date) => date < new Date()}
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>Number of Days</Label>
                  <Input 
                    type="number" 
                    min={1} 
                    max={30} 
                    value={days} 
                    onChange={(e) => setDays(parseInt(e.target.value) || 1)} 
                  />
                </div>
              </div>

              {selectedHotel && (
                <div className="bg-muted p-4 rounded-lg flex justify-between items-center mt-4">
                  <div>
                    <p className="font-medium">{selectedHotel.name}</p>
                    <p className="text-sm text-muted-foreground">{days} Nights x ₹{selectedHotel.pricePerNight}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Total Price</p>
                    <p className="text-2xl font-bold text-primary">₹{totalPrice}</p>
                  </div>
                </div>
              )}

            </CardContent>
            <CardFooter>
              <Button 
                onClick={handleBookClick} 
                className="w-full h-12 text-lg bg-secondary hover:bg-secondary/90 text-white"
                disabled={!selectedHotel || !date || createBooking.isPending}
              >
                {createBooking.isPending ? "Processing..." : "Proceed to Payment"}
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* My Bookings Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-card border rounded-2xl p-6 shadow-sm sticky top-24">
            <h3 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
              <Ticket className="w-5 h-5 text-yellow-500" />
              My Bookings
            </h3>
            
            {!user ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground text-sm mb-4">Login to view your booking history.</p>
                <Link href="/auth">
                  <Button variant="outline" size="sm">Login</Button>
                </Link>
              </div>
            ) : loadingBookings ? (
              <div className="space-y-4">
                <div className="h-24 bg-gray-100 rounded-lg animate-pulse" />
                <div className="h-24 bg-gray-100 rounded-lg animate-pulse" />
              </div>
            ) : myBookings && myBookings.length > 0 ? (
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {myBookings.map((booking) => (
                  <div key={booking.id} className="border border-border rounded-lg p-4 bg-background hover:bg-muted/20 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-0.5 rounded uppercase tracking-wider">
                        {booking.status}
                      </span>
                      <span className="text-xs text-muted-foreground">{format(new Date(booking.createdAt), "dd MMM")}</span>
                    </div>
                    <h4 className="font-bold text-sm">{booking.hotel.name}</h4>
                    <p className="text-xs text-muted-foreground mb-2">
                      Check-in: {format(new Date(booking.travelDate), "dd MMM yyyy")}
                    </p>
                    <div className="flex justify-between items-center pt-2 border-t">
                      <span className="text-xs">{booking.days} Nights</span>
                      <span className="font-bold text-sm">₹{booking.totalPrice}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 border border-dashed rounded-lg">
                <p className="text-muted-foreground text-sm">No upcoming trips.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <Dialog open={showPayment} onOpenChange={setShowPayment}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Confirm Payment</DialogTitle>
            <DialogDescription>
              Complete your booking securely. This is a demo payment.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="bg-primary/5 p-4 rounded-lg text-center">
              <p className="text-sm text-muted-foreground">Amount to Pay</p>
              <p className="text-3xl font-bold text-primary">₹{totalPrice}</p>
            </div>
            
            <div className="space-y-2">
              <Label>Payment Method</Label>
              <div className="grid grid-cols-3 gap-2">
                <Button variant="outline" className="flex flex-col h-20 items-center justify-center gap-2 hover:border-primary hover:bg-primary/5">
                  <CreditCard className="w-5 h-5" />
                  <span className="text-xs">Card</span>
                </Button>
                <Button variant="outline" className="flex flex-col h-20 items-center justify-center gap-2 hover:border-primary hover:bg-primary/5 border-primary bg-primary/5">
                  <span className="font-bold text-lg">UPI</span>
                  <span className="text-xs">UPI/QR</span>
                </Button>
                <Button variant="outline" className="flex flex-col h-20 items-center justify-center gap-2 hover:border-primary hover:bg-primary/5">
                  <span className="font-bold">NB</span>
                  <span className="text-xs">NetBanking</span>
                </Button>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="ghost" onClick={() => setShowPayment(false)}>Cancel</Button>
            <Button onClick={handlePaymentConfirm} className="bg-green-600 hover:bg-green-700 text-white">
              <CheckCircle2 className="mr-2 h-4 w-4" /> Pay & Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
