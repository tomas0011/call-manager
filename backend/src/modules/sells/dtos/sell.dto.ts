import { z } from 'zod';

export const createSellDto = z.object({
  services: z.array(z.string()).min(1, 'Al menos un servicio es requerido'),
  notes: z.string().max(500).optional(),
});

export const updateSellDto = z.object({
  services: z.array(z.string()).min(1).optional(),
  notes: z.string().max(500).optional(),
});

export type CreateSellDto = z.infer<typeof createSellDto>;
export type UpdateSellDto = z.infer<typeof updateSellDto>;

export const sellResponseDto = z.object({
  id: z.string(),
  services: z.array(z.string()),
  notes: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type SellResponseDto = z.infer<typeof sellResponseDto>;