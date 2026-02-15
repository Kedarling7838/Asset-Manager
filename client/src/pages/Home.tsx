import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WeatherWidget } from "@/components/WeatherWidget";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Compass, Crown, Palmtree } from "lucide-react";
import { useDestinations } from "@/hooks/use-destinations";

export default function Home() {
  const { data: destinations } = useDestinations();
  const featured = destinations?.slice(0, 3);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full overflow-hidden flex items-center justify-center">
        {/* Video Background Placeholder */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10" />
          {/* Scenic waterfall poster */}
          <img 
            src="https://images.unsplash.com/photo-1590766940554-634a7ed41450?q=80&w=2874&auto=format&fit=crop" 
            alt="Jog Falls"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-20 container text-center text-white space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-sm font-medium tracking-wider mb-4">
              WELCOME TO KARNATAKA
            </span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight drop-shadow-2xl">
              One State, <br/>
              <span className="text-yellow-400">Many Worlds</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto text-white/90 font-light leading-relaxed">
              From the heritage of Hampi to the misty hills of Coorg. Discover a land where nature, culture, and royalty converge.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/destinations">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white min-w-[180px] h-14 text-lg">
                  Explore Places
                </Button>
              </Link>
              <Link href="/bookings">
                <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white/50 text-white hover:bg-white hover:text-black min-w-[180px] h-14 text-lg">
                  Book Hotels
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Weather Widget Section */}
      <div className="container -mt-16 relative z-30 mb-20">
        <WeatherWidget />
      </div>

      {/* Categories / World Switcher */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">Choose Your World</h2>
            <p className="text-muted-foreground">Every corner of Karnataka offers a unique experience. What are you looking for today?</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link href="/destinations?vibe=Heritage">
              <motion.div 
                whileHover={{ y: -10 }}
                className="group cursor-pointer relative overflow-hidden rounded-2xl h-96"
              >
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors z-10" />
                {/* Mysore Palace details */}
                <img 
                  src="https://images.unsplash.com/photo-1620766165457-a8025baa82e0?q=80&w=1000&auto=format&fit=crop" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  alt="Heritage"
                />
                <div className="absolute bottom-0 left-0 p-8 z-20 text-white">
                  <div className="bg-yellow-500 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <Crown className="w-6 h-6 text-black" />
                  </div>
                  <h3 className="font-display text-3xl font-bold mb-2">Heritage</h3>
                  <p className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm">
                    Walk through the ruins of empires and royal palaces.
                  </p>
                </div>
              </motion.div>
            </Link>

            <Link href="/destinations?vibe=Nature">
              <motion.div 
                whileHover={{ y: -10 }}
                className="group cursor-pointer relative overflow-hidden rounded-2xl h-96"
              >
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors z-10" />
                {/* Coorg/Malnad greenery */}
                <img 
                  src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=1000&auto=format&fit=crop" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  alt="Nature"
                />
                <div className="absolute bottom-0 left-0 p-8 z-20 text-white">
                  <div className="bg-green-600 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <Palmtree className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-display text-3xl font-bold mb-2">Nature</h3>
                  <p className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm">
                    Explore dense forests, waterfalls, and wildlife.
                  </p>
                </div>
              </motion.div>
            </Link>

            <Link href="/destinations?vibe=Adventure">
              <motion.div 
                whileHover={{ y: -10 }}
                className="group cursor-pointer relative overflow-hidden rounded-2xl h-96"
              >
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors z-10" />
                {/* Dandeli rafting/adventure */}
                <img 
                  src="https://images.unsplash.com/photo-1627471965561-1e96752763f0?q=80&w=1000&auto=format&fit=crop" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  alt="Adventure"
                />
                <div className="absolute bottom-0 left-0 p-8 z-20 text-white">
                  <div className="bg-red-500 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <Compass className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-display text-3xl font-bold mb-2">Adventure</h3>
                  <p className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm">
                    Trek the highest peaks and raft the wild rivers.
                  </p>
                </div>
              </motion.div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-24 bg-muted/30">
        <div className="container">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-secondary font-bold tracking-widest uppercase text-sm">Hidden Gems</span>
              <h2 className="font-display text-4xl font-bold mt-2">Popular Destinations</h2>
            </div>
            <Link href="/destinations">
              <Button variant="ghost" className="gap-2 group">
                View All <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {featured?.map((dest) => (
              <motion.div key={dest.id} variants={item} className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={dest.image} 
                    alt={dest.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                    ⭐ {dest.starRating}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-display text-xl font-bold">{dest.name}</h3>
                    <span className="text-xs font-medium bg-primary/10 text-primary-foreground px-2 py-1 rounded">
                      {dest.region}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                    {dest.description}
                  </p>
                  <Link href={`/destinations/${dest.id}`}>
                    <Button className="w-full bg-accent hover:bg-accent/90 text-white">Explore</Button>
                  </Link>
                </div>
              </motion.div>
            ))}
            
            {/* Loading Skeleton */}
            {!featured && Array(3).fill(0).map((_, i) => (
              <div key={i} className="h-96 bg-gray-200 rounded-xl animate-pulse" />
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
