export type CallType = 'in' | 'out';
export type CallState = 'pending' | 'in-progress' | 'completed' | 'callback' | 'cancelled';
export type CallReason = 
  | 'cliente combo'
  | 'cliente flow'
  | 'cliente hogar movil'
  | 'cliente internet'
  | 'cliente movil'
  | 'no cliente'
  | 'no responde'
  | 'rellamar interesados';

export interface Call {
  id: string;
  callType: CallType;
  subtype: string;
  clientType: string;
  client: string | null;
  reason: CallReason;
  note: string;
  state: CallState;
  sell: string | null;
  crosssell: string | null;
  nextCallback: string | null;
  createdAt: string;
  updatedAt: string;
  clientDetails?: Client;
  clientTypeDetails?: ClientType;
}

export interface CallHistory {
  id: string;
  call: string;
  timestamp: string;
  state: CallState;
  note: string | null;
  createdAt: string;
}

export interface Service {
  id: string;
  name: string;
  available: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Client {
  id: string;
  name: string;
  phone: string | null;
  email: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ClientType {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface Sell {
  id: string;
  services: string[];
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Crosssell {
  id: string;
  services: string[];
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardMetrics {
  total: number;
  pending: number;
  completed: number;
  callback: number;
  pendingCallbacks: number;
  todayCalls: number;
  sells: number;
  nosells: number;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}