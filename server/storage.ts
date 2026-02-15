
import { db } from "./db";
import {
  users, destinations, hotels, bookings, reviews,
  type User, type InsertUser,
  type Destination, type InsertDestination,
  type Hotel, type InsertHotel,
  type Booking, type InsertBooking,
  type Review, type InsertReview
} from "@shared/schema";
import { eq } from "drizzle-orm";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { pool } from "./db";

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  // Auth
  sessionStore: session.Store;
  
  // User
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Destination
  getDestinations(region?: string, vibe?: string): Promise<Destination[]>;
  getDestination(id: number): Promise<Destination | undefined>;
  createDestination(dest: InsertDestination): Promise<Destination>;

  // Hotel
  getHotels(destinationId?: number): Promise<Hotel[]>;
  getHotel(id: number): Promise<Hotel | undefined>;
  createHotel(hotel: InsertHotel): Promise<Hotel>;

  // Booking
  getBookings(userId: number): Promise<(Booking & { hotel: Hotel })[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;

  // Review
  createReview(review: InsertReview): Promise<Review>;
  getReviews(destinationId: number): Promise<(Review & { user: User })[]>;
}

export class DatabaseStorage implements IStorage {
  sessionStore: session.Store;

  constructor() {
    this.sessionStore = new PostgresSessionStore({
      pool,
      createTableIfMissing: true,
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getDestinations(region?: string, vibe?: string): Promise<Destination[]> {
    let query = db.select().from(destinations);
    const all = await query;
    return all.filter(d => 
      (!region || d.region === region) && 
      (!vibe || d.vibe?.includes(vibe || ''))
    );
  }

  async getDestination(id: number): Promise<Destination | undefined> {
    const [dest] = await db.select().from(destinations).where(eq(destinations.id, id));
    return dest;
  }

  async createDestination(dest: InsertDestination): Promise<Destination> {
    const [d] = await db.insert(destinations).values(dest).returning();
    return d;
  }

  async getHotels(destinationId?: number): Promise<Hotel[]> {
    if (destinationId) {
      return db.select().from(hotels).where(eq(hotels.destinationId, destinationId));
    }
    return db.select().from(hotels);
  }

  async getHotel(id: number): Promise<Hotel | undefined> {
    const [hotel] = await db.select().from(hotels).where(eq(hotels.id, id));
    return hotel;
  }

  async createHotel(hotel: InsertHotel): Promise<Hotel> {
    const [h] = await db.insert(hotels).values(hotel).returning();
    return h;
  }

  async getBookings(userId: number): Promise<(Booking & { hotel: Hotel })[]> {
    const results = await db.select({
      booking: bookings,
      hotel: hotels
    })
    .from(bookings)
    .innerJoin(hotels, eq(bookings.hotelId, hotels.id))
    .where(eq(bookings.userId, userId));
    
    return results.map(r => ({ ...r.booking, hotel: r.hotel }));
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    const [b] = await db.insert(bookings).values(booking).returning();
    return b;
  }

  async createReview(review: InsertReview): Promise<Review> {
    const [r] = await db.insert(reviews).values(review).returning();
    return r;
  }

  async getReviews(destinationId: number): Promise<(Review & { user: User })[]> {
    const results = await db.select({
      review: reviews,
      user: users
    })
    .from(reviews)
    .innerJoin(users, eq(reviews.userId, users.id))
    .where(eq(reviews.destinationId, destinationId));

    return results.map(r => ({ ...r.review, user: r.user }));
  }
}

export const storage = new DatabaseStorage();
