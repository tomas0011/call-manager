import { z } from 'zod';

export const createCallHistoryDto = z.object({
  call: z.string().min(1),
  state: z.string().min(1),
  note: z.string().max(500).optional(),
});

export type CreateCallHistoryDto = z.infer<typeof createCallHistoryDto>;

export const callHistoryResponseDto = z.object({
  id: z.string(),
  call: z.string(),
  timestamp: z.string(),
  state: z.string(),
  note: z.string().nullable(),
  createdAt: z.string(),
});

export type CallHistoryResponseDto = z.infer<typeof callHistoryResponseDto>;