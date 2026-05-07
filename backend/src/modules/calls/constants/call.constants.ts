/**
 * Call Types - tipos de llamada (entrante/saliente)
 */
export const CALL_TYPES = ['in', 'out'] as const;
export type CallType = typeof CALL_TYPES[number];

export const CALL_TYPE_LABELS: Record<CallType, string> = {
  in: 'Entrante',
  out: 'Saliente',
};

/**
 * Call Subtypes - campaña/canal de la llamada
 * Las opciones válidas dependen del tipo de llamada
 */
export const CALL_SUBTYPES = {
  in: ['azul (in)', 'verde (in)', 'violeta (in)', 'rojo (in)', 'otros (in)'] as const,
  out: ['azul (out)', 'otros (out)'] as const,
} as const;

export type CallSubtypeIn = typeof CALL_SUBTYPES.in[number];
export type CallSubtypeOut = typeof CALL_SUBTYPES.out[number];
export type CallSubtype = CallSubtypeIn | CallSubtypeOut;

/**
 * Obtiene los subtipos válidos según el tipo de llamada
 */
export function getValidSubtypes(callType: CallType): readonly string[] {
  return CALL_SUBTYPES[callType];
}

/**
 * Valida que la combinación tipo-subtipo sea válida
 */
export function isValidTypeSubtypeCombination(callType: CallType, subtype: string): boolean {
  const validSubtypes = getValidSubtypes(callType);
  return validSubtypes.includes(subtype as CallSubtype);
}

/**
 * Call Reasons - motivo de la llamada
 * (renombrado a "Tipo de Cliente" en UI, pero keep interno como reason para no romper API)
 */
export const CALL_REASONS = [
  'cliente combo',
  'cliente flow',
  'cliente hogar movil',
  'cliente internet',
  'cliente movi',
  'no cliente',
  'no responde',
  'rellamar interesado',
] as const;
export type CallReason = typeof CALL_REASONS[number];

export const CALL_REASON_LABELS: Record<CallReason, string> = {
  'cliente combo': 'Cliente Combo',
  'cliente flow': 'Cliente Flow',
  'cliente hogar movil': 'Cliente Hogar Móvil',
  'cliente internet': 'Cliente Internet',
  'cliente movi': 'Cliente Móvil',
  'no cliente': 'No Cliente',
  'no responde': 'No Responde',
  'rellamar interesado': 'Rellamar Interesado',
};

/**
 * Call States - estados de la llamada
 */
export const CALL_STATES = ['pending', 'in-progress', 'completed', 'callback', 'cancelled'] as const;
export type CallState = typeof CALL_STATES[number];

export const CALL_STATE_LABELS: Record<CallState, string> = {
  pending: 'Pendiente',
  'in-progress': 'En Progreso',
  completed: 'Completado',
  callback: 'Callback',
  cancelled: 'Cancelado',
};