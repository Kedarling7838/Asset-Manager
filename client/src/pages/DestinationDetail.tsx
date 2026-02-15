import { useRoute, Link } from "wouter";
import { useDestination } from "@/hooks/use-destinations";
import { useHotels } from "@/hooks/use-hotels";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Calendar, Plane, Train, MessageSquare, Info, Star } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function DestinationDetail() {
  const [, params] = useRoute("/destinations/:id");
  const id = parseInt(params?.id || "0");
  const { data: destination, isLoading } = useDestination(id);
  const { data: hotels } = useHotels(id);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="container py-20 flex-1">
          <Skeleton className="h-[400px] w-full rounded-3xl mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-4">
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
            <Skeleton className="h-[400px] rounded-xl" />
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!destination) return <div>Destination not found</div>;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      {/* Hero Image */}
      <div className="relative h-[60vh] w-full">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
        <img 
          src={destination.image} 
          alt={destination.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 w-full z-20 p-8 pb-16">
          <div className="container">
            <span className="text-yellow-400 font-bold tracking-widest uppercase mb-2 block">{destination.region} Region</span>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-4">{destination.name}</h1>
            <div className="flex items-center gap-4 text-white/90">
              <span className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> {destination.starRating}
              </span>
              <span className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                {destination.vibe}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="prose prose-lg max-w-none text-muted-foreground mb-12">
              <h3 className="text-foreground font-display text-3xl font-bold mb-4">About {destination.name}</h3>
              <p className="leading-relaxed">{destination.description}</p>
            </div>

            <Tabs defaultValue="hotels" className="w-full">
              <TabsList className="w-full justify-start h-auto p-1 bg-muted/50 rounded-xl mb-8">
                <TabsTrigger value="hotels" className="rounded-lg py-3 px-6 text-base">Available Hotels</TabsTrigger>
                <TabsTrigger value="permits" className="rounded-lg py-3 px-6 text-base">Permit Info</TabsTrigger>
                <TabsTrigger value="reviews" className="rounded-lg py-3 px-6 text-base">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="hotels" className="space-y-6">
                <h3 className="font-display text-2xl font-bold mb-6">Stay at KSTDC Approved Hotels</h3>
                <div className="grid gap-6">
                  {hotels?.map(hotel => (
                    <div key={hotel.id} className="bg-card border border-border rounded-xl p-4 flex gap-6 hover:shadow-lg transition-all">
                      <div className="w-32 h-32 rounded-lg overflow-hidden shrink-0 bg-muted">
                        <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold text-lg">{hotel.name}</h4>
                            <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                              <MapPin className="w-3 h-3" /> {hotel.location}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="block font-bold text-xl text-primary">₹{hotel.pricePerNight}</span>
                            <span className="text-xs text-muted-foreground">/ night</span>
                          </div>
                        </div>
                        <div className="mt-4 flex justify-between items-center">
                          <span className="text-sm bg-green-100 text-green-800 px-2 py-0.5 rounded font-medium">
                            {hotel.rating} / 5.0
                          </span>
                          <Link href="/bookings">
                            <Button size="sm">Book Now</Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                  {hotels?.length === 0 && (
                    <div className="text-center py-10 bg-muted/30 rounded-xl">
                      <p className="text-muted-foreground">No hotels currently listed for this destination.</p>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="permits">
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-8">
                  <div className="flex items-start gap-4">
                    <Info className="w-6 h-6 text-blue-600 mt-1" />
                    <div>
                      <h4 className="font-bold text-blue-900 text-lg mb-2">Permit Requirements</h4>
                      <p className="text-blue-800/80 leading-relaxed">
                        {destination.permitInfo || "No special permits required for general tourist areas. Please carry valid ID proof at all times."}
                      </p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews">
                <div className="text-center py-12 bg-muted/30 rounded-xl border border-dashed border-border">
                  <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium">No reviews yet</h3>
                  <p className="text-muted-foreground">Be the first to share your experience!</p>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm sticky top-24">
              <h3 className="font-display text-xl font-bold mb-6 border-b pb-4">Travel Essentials</h3>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="bg-yellow-100 p-2 rounded-lg text-yellow-700">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-muted-foreground uppercase tracking-wider">Best Time</span>
                    <span className="text-foreground font-medium">{destination.bestTime || "Year round"}</span>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="bg-blue-100 p-2 rounded-lg text-blue-700">
                    <Plane className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-muted-foreground uppercase tracking-wider">Nearest Airport</span>
                    <span className="text-foreground font-medium">{destination.nearestAirport || "Bengaluru (BLR)"}</span>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="bg-red-100 p-2 rounded-lg text-red-700">
                    <Train className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-muted-foreground uppercase tracking-wider">Nearest Railway</span>
                    <span className="text-foreground font-medium">{destination.nearestRailway || "Various Stations"}</span>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <div className="bg-green-100 p-2 rounded-lg text-green-700">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-muted-foreground uppercase tracking-wider">Local Language</span>
                    <span className="text-foreground font-medium">{destination.localLanguage || "Kannada, English"}</span>
                  </div>
                </li>
              </ul>

              <div className="mt-8 pt-6 border-t">
                <Link href="/bookings">
                  <Button className="w-full h-12 text-lg bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-lg shadow-primary/20">
                    Plan My Trip
                  </Button>
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
}
