import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { CALL_STATE_LABELS, CALL_TYPE_LABELS, CALL_REASON_LABELS } from '@/constants/call';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('es-AR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(date));
}

export function formatDateOnly(date: string | Date): string {
  return new Intl.DateTimeFormat('es-AR', {
    dateStyle: 'medium',
  }).format(new Date(date));
}

export function formatTime(date: string | Date): string {
  return new Intl.DateTimeFormat('es-AR', {
    timeStyle: 'short',
  }).format(new Date(date));
}

export function getStateColor(state: string): string {
  const colors: Record<string, string> = {
    pending: 'bg-yellow-500/20 text-yellow-400',
    'in-progress': 'bg-blue-500/20 text-blue-400',
    completed: 'bg-green-500/20 text-green-400',
    callback: 'bg-purple-500/20 text-purple-400',
    cancelled: 'bg-red-500/20 text-red-400',
  };
  return colors[state] || 'bg-gray-500/20 text-gray-400';
}

/**
 * Get label for call reason (Tipo de Cliente)
 */
export function getReasonLabel(reason: string): string {
  // New reason types
  if (reason in CALL_REASON_LABELS) {
    return CALL_REASON_LABELS[reason as keyof typeof CALL_REASON_LABELS];
  }
  // Fallback for old reason types
  const legacyLabels: Record<string, string> = {
    sell: 'Venta',
    nosell: 'No venta',
    info: 'Información',
    support: 'Soporte',
    complaint: 'Reclamo',
    callback: 'Callback',
  };
  return legacyLabels[reason] || reason;
}

/**
 * Get label for call state
 */
export function getStateLabel(state: string): string {
  if (state in CALL_STATE_LABELS) {
    return CALL_STATE_LABELS[state as keyof typeof CALL_STATE_LABELS];
  }
  return state;
}

/**
 * Get label for call type (in/out)
 */
export function getCallTypeLabel(callType: string): string {
  if (callType in CALL_TYPE_LABELS) {
    return CALL_TYPE_LABELS[callType as keyof typeof CALL_TYPE_LABELS];
  }
  return callType;
}