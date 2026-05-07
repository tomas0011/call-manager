import { z } from 'zod';

const CALL_TYPES = ['in', 'out'] as const;
const CALL_REASONS = [
  'cliente combo',
  'cliente flow', 
  'cliente hogar movil',
  'cliente internet',
  'cliente movil',
  'no cliente',
  'no responde',
  'rellamar interesados',
] as const;

export const createCallSchema = z.object({
  callType: z.enum(CALL_TYPES),
  subtype: z.string().min(1, 'El subtipo es requerido'),
  clientType: z.string().min(1, 'Selecciona un tipo de cliente'),
  client: z.string().optional().nullable(),
  reason: z.enum(CALL_REASONS),
  note: z.string().optional().default(''),
});

export type CreateCallFormData = z.infer<typeof createCallSchema>;