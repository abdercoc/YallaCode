import { z } from 'zod';
import { insertGenerationSchema, generations, uploadedImages } from './schema';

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

export const api = {
  upload: {
    method: 'POST' as const,
    path: '/api/upload' as const,
    // Input validation for multipart is handled by multer, but we can define metadata if needed
    input: z.object({}).optional(), 
    responses: {
      201: z.custom<typeof uploadedImages.$inferSelect>(),
      400: errorSchemas.validation,
      413: z.object({ message: z.string() }), // Payload too large
    },
  },
  generate: {
    method: 'POST' as const,
    path: '/api/generate' as const,
    input: z.object({
      prompt: z.string().min(1),
      style: z.string(),
      aspectRatio: z.string(),
      uploadedImageId: z.number().optional(),
    }),
    responses: {
      201: z.custom<typeof generations.$inferSelect>(),
      400: errorSchemas.validation,
      500: errorSchemas.internal,
    },
  },
  generations: {
    list: {
      method: 'GET' as const,
      path: '/api/generations' as const,
      responses: {
        200: z.array(z.custom<typeof generations.$inferSelect>()),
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
