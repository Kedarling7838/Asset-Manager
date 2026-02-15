
import { z } from 'zod';
import { insertUserSchema, insertDestinationSchema, insertHotelSchema, insertBookingSchema, insertReviewSchema, destinations, hotels, bookings, reviews, users } from './schema';

// === SHARED ERROR SCHEMAS ===
export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

// === API CONTRACT ===
export const api = {
  auth: {
    register: {
      method: 'POST' as const,
      path: '/api/register' as const,
      input: insertUserSchema,
      responses: {
        201: z.custom<typeof users.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    login: {
      method: 'POST' as const,
      path: '/api/login' as const,
      input: z.object({ username: z.string(), password: z.string() }),
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: errorSchemas.validation,
      },
    },
    logout: {
      method: 'POST' as const,
      path: '/api/logout' as const,
      responses: {
        200: z.void(),
      },
    },
    me: {
      method: 'GET' as const,
      path: '/api/user' as const,
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: errorSchemas.validation,
      },
    },
  },
  destinations: {
    list: {
      method: 'GET' as const,
      path: '/api/destinations' as const,
      input: z.object({
        region: z.string().optional(),
        vibe: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof destinations.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/destinations/:id' as const,
      responses: {
        200: z.custom<typeof destinations.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
  hotels: {
    list: {
      method: 'GET' as const,
      path: '/api/hotels' as const,
      input: z.object({
        destinationId: z.coerce.number().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof hotels.$inferSelect>()),
      },
    },
  },
  bookings: {
    list: {
      method: 'GET' as const,
      path: '/api/bookings' as const,
      responses: {
        200: z.array(z.custom<typeof bookings.$inferSelect & { hotel: typeof hotels.$inferSelect }>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/bookings' as const,
      input: insertBookingSchema.extend({
        paymentMethod: z.string().optional(),
      }),
      responses: {
        201: z.custom<typeof bookings.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
  reviews: {
    list: {
      method: 'GET' as const,
      path: '/api/destinations/:id/reviews' as const,
      responses: {
        200: z.array(z.custom<typeof reviews.$inferSelect & { user: { username: string } }>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/reviews' as const,
      input: insertReviewSchema,
      responses: {
        201: z.custom<typeof reviews.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
