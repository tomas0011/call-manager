import { z } from 'zod';

const callTypes = ['in', 'out'] as const;
const callStates = ['pending', 'in-progress', 'completed', 'callback', 'cancelled'] as const;

// Simplified DTO without complex validation
export const createCallDto = z.object({
  isIn: z.boolean().default(true),
  callType: z.enum(callTypes).default('in'),
  subtype: z.string().min(1, 'El subtipo es requerido'),
  clientType: z.string().optional().nullable(),
  client: z.string().optional().nullable(),
  reason: z.string().min(1, 'El tipo de cliente es requerido'),
  note: z.string().max(1000).optional().default(''),
  sell: z.string().optional().nullable(),
  crosssell: z.string().optional().nullable(),
  nextCallback: z.string().optional().nullable(),
});

export const updateCallDto = z.object({
  isIn: z.boolean().optional(),
  callType: z.enum(callTypes).optional(),
  subtype: z.string().optional(),
  clientType: z.string().optional().nullable(),
  client: z.string().optional().nullable(),
  reason: z.string().optional(),
  note: z.string().max(1000).optional(),
  sell: z.string().optional().nullable(),
  crosssell: z.string().optional().nullable(),
  nextCallback: z.string().optional().nullable(),
});

export const updateCallStateDto = z.object({
  state: z.enum(callStates),
  note: z.string().max(500).optional(),
});

export const callQueryDto = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  state: z.enum(callStates).optional(),
  reason: z.string().optional(),
  clientType: z.string().optional(),
  client: z.string().optional(),
  isIn: z.coerce.boolean().optional(),
  callType: z.enum(callTypes).optional(),
  subtype: z.string().optional(),
  sortBy: z.string().optional().default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});

export type CreateCallDto = z.infer<typeof createCallDto>;
export type UpdateCallDto = z.infer<typeof updateCallDto>;
export type UpdateCallStateDto = z.infer<typeof updateCallStateDto>;
export type CallQueryDto = z.infer<typeof callQueryDto>;

export const callResponseDto = z.object({
  id: z.string(),
  isIn: z.boolean(),
  callType: z.string(),
  subtype: z.string(),
  clientType: z.string().nullable(),
  client: z.string().nullable(),
  reason: z.string(),
  note: z.string(),
  state: z.string(),
  sell: z.string().nullable(),
  crosssell: z.string().nullable(),
  nextCallback: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type CallResponseDto = z.infer<typeof callResponseDto>;