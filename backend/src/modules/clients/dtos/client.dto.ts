import { z } from 'zod';

export const createClientDto = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(150),
  phone: z.string().max(20).optional(),
  email: z.string().email('Email inválido').max(100).optional().or(z.literal('')),
  notes: z.string().max(500).optional(),
});

export const updateClientDto = z.object({
  name: z.string().min(1).max(150).optional(),
  phone: z.string().max(20).optional(),
  email: z.string().email('Email inválido').max(100).optional().or(z.literal('')),
  notes: z.string().max(500).optional(),
});

export const clientQueryDto = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  search: z.string().optional(),
  sortBy: z.string().optional().default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});

export type CreateClientDto = z.infer<typeof createClientDto>;
export type UpdateClientDto = z.infer<typeof updateClientDto>;
export type ClientQueryDto = z.infer<typeof clientQueryDto>;

export const clientResponseDto = z.object({
  id: z.string(),
  name: z.string(),
  phone: z.string().nullable(),
  email: z.string().nullable(),
  notes: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type ClientResponseDto = z.infer<typeof clientResponseDto>;