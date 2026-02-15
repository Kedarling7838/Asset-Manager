import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDestinations } from "@/hooks/use-destinations";
import { useState } from "react";
import { Link, useSearch } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Search, Map, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Destinations() {
  const queryParams = new URLSearchParams(useSearch());
  const [region, setRegion] = useState<string>(queryParams.get("region") || "all");
  const [vibe, setVibe] = useState<string>(queryParams.get("vibe") || "all");
  const [search, setSearch] = useState("");

  const { data: destinations, isLoading } = useDestinations({
    region: region === "all" ? undefined : region,
    vibe: vibe === "all" ? undefined : vibe,
  });

  const filtered = destinations?.filter(d => 
    d.name.toLowerCase().includes(search.toLowerCase()) || 
    d.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      {/* Page Header */}
      <div className="bg-accent text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container relative z-10 text-center">
          <h1 className="font-display text-5xl font-bold mb-4">Explore Karnataka</h1>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Discover the beauty of the south. Filter by region or vibe to find your perfect getaway.
          </p>
        </div>
      </div>

      <div className="container py-12">
        {/* Filters */}
        <div className="bg-card p-6 rounded-2xl shadow-sm border border-border mb-12 flex flex-col md:flex-row gap-6 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input 
              placeholder="Search destinations..." 
              className="pl-10" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="flex gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            <Select value={region} onValueChange={setRegion}>
              <SelectTrigger className="w-[180px]">
                <Map className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Select Region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                <SelectItem value="Coastal">Coastal</SelectItem>
                <SelectItem value="Malnad">Malnad (Hills)</SelectItem>
                <SelectItem value="Bayaluseeme">Bayaluseeme (Plains)</SelectItem>
              </SelectContent>
            </Select>

            <Select value={vibe} onValueChange={setVibe}>
              <SelectTrigger className="w-[180px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Select Vibe" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Vibes</SelectItem>
                <SelectItem value="Heritage">Heritage</SelectItem>
                <SelectItem value="Nature">Nature</SelectItem>
                <SelectItem value="Adventure">Adventure</SelectItem>
                <SelectItem value="Serenity">Serenity</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array(6).fill(0).map((_, i) => (
              <div key={i} className="h-96 bg-gray-100 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : filtered && filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((dest, i) => (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={dest.image} 
                    alt={dest.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-black/60 backdrop-blur-md text-white text-xs px-2 py-1 rounded">
                      {dest.vibe}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-display text-2xl font-bold">{dest.name}</h3>
                    <div className="flex items-center gap-1 text-sm font-medium text-yellow-600">
                      ★ {dest.starRating}
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm line-clamp-3 mb-6">
                    {dest.description}
                  </p>
                  
                  <div className="flex gap-4 text-xs text-muted-foreground mb-6">
                    <div className="bg-muted px-2 py-1 rounded">Best time: {dest.bestTime}</div>
                  </div>

                  <Link href={`/destinations/${dest.id}`}>
                    <Button className="w-full bg-secondary hover:bg-secondary/90 text-white">
                      View Details
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h3 className="text-xl font-bold text-muted-foreground">No destinations found matching your filters.</h3>
            <Button 
              variant="link" 
              onClick={() => { setRegion("all"); setVibe("all"); setSearch(""); }}
              className="mt-4 text-primary"
            >
              Clear all filters
            </Button>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
