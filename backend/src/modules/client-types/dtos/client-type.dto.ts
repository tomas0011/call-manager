import { z } from 'zod';

export const createClientTypeDto = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(50),
});

export const updateClientTypeDto = z.object({
  name: z.string().min(1).max(50).optional(),
});

export type CreateClientTypeDto = z.infer<typeof createClientTypeDto>;
export type UpdateClientTypeDto = z.infer<typeof updateClientTypeDto>;

export const clientTypeResponseDto = z.object({
  id: z.string(),
  name: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type ClientTypeResponseDto = z.infer<typeof clientTypeResponseDto>;