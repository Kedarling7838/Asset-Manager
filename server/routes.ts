
import type { Express } from "express";
import type { Server } from "http";
import { setupAuth } from "./auth";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Auth (Passport)
  setupAuth(app);

  // Destinations
  app.get(api.destinations.list.path, async (req, res) => {
    const region = req.query.region as string | undefined;
    const vibe = req.query.vibe as string | undefined;
    const items = await storage.getDestinations(region, vibe);
    res.json(items);
  });

  app.get(api.destinations.get.path, async (req, res) => {
    const item = await storage.getDestination(Number(req.params.id));
    if (!item) return res.status(404).json({ message: "Destination not found" });
    res.json(item);
  });

  // Hotels
  app.get(api.hotels.list.path, async (req, res) => {
    const destinationId = req.query.destinationId ? Number(req.query.destinationId) : undefined;
    const items = await storage.getHotels(destinationId);
    res.json(items);
  });

  // Bookings
  app.get(api.bookings.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const items = await storage.getBookings(req.user!.id);
    res.json(items);
  });

  app.post(api.bookings.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    try {
      // Extend schema with coercion for robustness (dates come in as strings from forms)
      const bodySchema = api.bookings.create.input.extend({
        travelDate: z.coerce.date(),
      });
      const input = bodySchema.parse(req.body);
      const booking = await storage.createBooking({
        ...input,
        userId: req.user!.id,
        status: "confirmed", // Mark as confirmed after payment "success"
      });
      res.status(201).json(booking);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json(err.errors);
      }
      throw err;
    }
  });

  // Reviews
  app.get("/api/destinations/:id/reviews", async (req, res) => {
    const items = await storage.getReviews(Number(req.params.id));
    res.json(items);
  });

  app.post("/api/reviews", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    try {
      const input = insertReviewSchema.parse(req.body);
      const review = await storage.createReview({
        ...input,
        userId: req.user!.id,
      });
      res.status(201).json(review);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json(err.errors);
      }
      throw err;
    }
  });

  // Seed Data Endpoint (for dev convenience)
  app.post("/api/seed", async (req, res) => {
    await seedDatabase();
    res.json({ message: "Database seeded" });
  });

  return httpServer;
}

async function seedDatabase() {
  const existing = await storage.getDestinations();
  if (existing.length > 0) return;

  const coorg = await storage.createDestination({
    name: "Coorg (Kodagu)",
    region: "Malnad",
    description: "Known as the Scotland of India, Coorg offers lush coffee plantations, misty hills, and beautiful waterfalls.",
    image: "https://images.unsplash.com/photo-1596021688656-35fdc9ed0274?auto=format&fit=crop&q=80",
    starRating: "4.8",
    bestTime: "Oct - Mar",
    nearestAirport: "Mangaluru (IXE)",
    nearestRailway: "Mysuru",
    localLanguage: "Kodava, Kannada",
    vibe: "Serenity, Coffee Plantations",
    permitInfo: "None for general areas. Required for certain treks.",
  });

  const gokarna = await storage.createDestination({
    name: "Gokarna",
    region: "Coastal",
    description: "A temple town known for its pristine beaches and relaxed atmosphere, offering a perfect blend of spirituality and beach fun.",
    image: "https://images.unsplash.com/photo-1620766165457-a8085a9448ac?auto=format&fit=crop&q=80",
    starRating: "4.5",
    bestTime: "Oct - Feb",
    nearestAirport: "Goa (GOI)",
    nearestRailway: "Gokarna Road",
    localLanguage: "Kannada, Konkani",
    vibe: "Adventure, Beach",
    permitInfo: "None",
  });

  const hampi = await storage.createDestination({
    name: "Hampi",
    region: "Bayaluseeme",
    description: "A UNESCO World Heritage site, Hampi creates a surreal landscape with its massive boulders and ancient temple ruins.",
    image: "https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?auto=format&fit=crop&q=80",
    starRating: "4.9",
    bestTime: "Nov - Feb",
    nearestAirport: "Jindal Vijaynagar (VDY)",
    nearestRailway: "Hospet",
    localLanguage: "Kannada",
    vibe: "Royalty, History",
    permitInfo: "None",
  });

  const mysuru = await storage.createDestination({
    name: "Mysuru",
    region: "Bayaluseeme",
    description: "The City of Palaces, famous for the majestic Mysore Palace and the grand Dussehra celebrations.",
    image: "https://images.unsplash.com/photo-1590733440916-2f1d957fc7a8?auto=format&fit=crop&q=80",
    starRating: "4.7",
    bestTime: "Oct - Mar",
    nearestAirport: "Mysuru (MYQ)",
    nearestRailway: "Mysuru Junction",
    localLanguage: "Kannada",
    vibe: "Royalty, Culture",
    permitInfo: "None",
  });

  const murudeshwar = await storage.createDestination({
    name: "Murudeshwar",
    region: "Coastal",
    description: "Home to the world's second-tallest Shiva statue, located right on the coast of the Arabian Sea.",
    image: "https://images.unsplash.com/photo-1635327918825-70e6e73f8409?auto=format&fit=crop&q=80",
    starRating: "4.6",
    bestTime: "Nov - Feb",
    nearestAirport: "Mangaluru (IXE)",
    nearestRailway: "Murudeshwar",
    localLanguage: "Kannada",
    vibe: "Serenity, Coastal",
    permitInfo: "None",
  });

  await storage.createHotel({
    destinationId: coorg.id,
    name: "Coorg Wilderness Resort",
    location: "Madikeri",
    pricePerNight: 12000,
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80",
  });

  await storage.createHotel({
    destinationId: gokarna.id,
    name: "Kahani Paradise",
    location: "Gokarna Beach",
    pricePerNight: 8500,
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80",
  });

  await storage.createHotel({
    destinationId: hampi.id,
    name: "Evolve Back Hampi",
    location: "Kamalapura",
    pricePerNight: 25000,
    rating: "5.0",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80",
  });

  await storage.createHotel({
    destinationId: mysuru.id,
    name: "Radisson Blu Plaza",
    location: "Mysuru City",
    pricePerNight: 7500,
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80",
  });
}
