export type CallType = 'in' | 'out';
export type CallState = 'pending' | 'in-progress' | 'completed' | 'callback' | 'cancelled';

export const CALL_STATES: CallState[] = [
  'pending',
  'in-progress',
  'completed',
  'callback',
  'cancelled',
];

export const CALL_TYPE_LABELS: Record<CallType, string> = {
  in: 'Entrante',
  out: 'Saliente',
};

export const CALL_SUBTYPES = {
  in: ['azul (in)', 'verde (in)', 'violeta (in)', 'rojo (in)', 'otros (in)'],
  out: ['azul (out)', 'otros (out)'],
};

export const CALL_REASONS: string[] = [
  'cliente combo',
  'cliente flow',
  'cliente hogar movil',
  'cliente internet',
  'cliente movil',
  'no cliente',
  'no responde',
  'rellamar interesado',
];

export const CALL_REASON_LABELS: Record<string, string> = {
  'cliente combo': 'Cliente Combo',
  'cliente flow': 'Cliente Flow',
  'cliente hogar movil': 'Cliente Hogar Móvil',
  'cliente internet': 'Cliente Internet',
  'cliente movil': 'Cliente Móvil',
  'no cliente': 'No Cliente',
  'no responde': 'No Responde',
  'rellamar interesado': 'Rellamar Interesado',
};

export const CALL_STATE_LABELS: Record<CallState, string> = {
  pending: 'Pendiente',
  'in-progress': 'En Progreso',
  completed: 'Completado',
  callback: 'Callback',
  cancelled: 'Cancelado',
};

export function getSubtypeOptions(callType: CallType): string[] {
  return CALL_SUBTYPES[callType];
}