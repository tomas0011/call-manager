import { z } from 'zod';

export const createCrosssellDto = z.object({
  services: z.array(z.string()).min(1, 'Al menos un servicio es requerido'),
  notes: z.string().max(500).optional(),
});

export const updateCrosssellDto = z.object({
  services: z.array(z.string()).min(1).optional(),
  notes: z.string().max(500).optional(),
});

export type CreateCrosssellDto = z.infer<typeof createCrosssellDto>;
export type UpdateCrosssellDto = z.infer<typeof updateCrosssellDto>;

export const crosssellResponseDto = z.object({
  id: z.string(),
  services: z.array(z.string()),
  notes: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type CrosssellResponseDto = z.infer<typeof crosssellResponseDto>;