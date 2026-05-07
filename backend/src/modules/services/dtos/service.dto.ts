import { z } from 'zod';

export const createServiceDto = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(100),
  available: z.boolean().optional().default(true),
});

export const updateServiceDto = z.object({
  name: z.string().min(1).max(100).optional(),
  available: z.boolean().optional(),
});

export const serviceQueryDto = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  available: z.coerce.boolean().optional(),
  search: z.string().optional(),
  sortBy: z.string().optional().default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});

export type CreateServiceDto = z.infer<typeof createServiceDto>;
export type UpdateServiceDto = z.infer<typeof updateServiceDto>;
export type ServiceQueryDto = z.infer<typeof serviceQueryDto>;

export const serviceResponseDto = z.object({
  id: z.string(),
  name: z.string(),
  available: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type ServiceResponseDto = z.infer<typeof serviceResponseDto>;