import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import type { 
  Service, Client, ClientType, Sell, Crosssell, 
  Call, CallHistory, DashboardMetrics, PaginatedResponse 
} from '@/types';

const QUERY_KEYS = {
  dashboard: ['dashboard'] as const,
  calls: (params?: Record<string, unknown>) => ['calls', params] as const,
  call: (id: string) => ['calls', id] as const,
  callHistory: (callId: string) => ['callHistory', callId] as const,
  pendingCallbacks: ['calls', 'pending-callbacks'] as const,
  clients: (params?: Record<string, unknown>) => ['clients', params] as const,
  client: (id: string) => ['clients', id] as const,
  services: (params?: Record<string, unknown>) => ['services', params] as const,
  servicesAvailable: ['services', 'available'] as const,
  clientTypes: ['clientTypes'] as const,
  sells: ['sells'] as const,
  crosssells: ['crosssells'] as const,
};

// Dashboard
export const useDashboard = () => {
  return useQuery({
    queryKey: QUERY_KEYS.dashboard,
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: DashboardMetrics }>('/calls/dashboard');
      return data.data;
    },
  });
};

// Calls
export const useCalls = (params?: {
  page?: number;
  limit?: number;
  state?: string;
  reason?: string;
  clientType?: string;
  isIn?: boolean;
}) => {
  return useQuery({
    queryKey: QUERY_KEYS.calls(params),
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: Call[]; meta: any }>('/calls', { params });
      return data;
    },
  });
};

export const useCall = (id: string) => {
  return useQuery({
    queryKey: QUERY_KEYS.call(id),
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: Call }>(`/calls/${id}`);
      return data.data;
    },
    enabled: !!id,
  });
};

export const usePendingCallbacks = () => {
  return useQuery({
    queryKey: QUERY_KEYS.pendingCallbacks,
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: Call[] }>('/calls/pending-callbacks');
      return data.data;
    },
  });
};

export const useCallHistory = (callId: string) => {
  return useQuery({
    queryKey: QUERY_KEYS.callHistory(callId),
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: CallHistory[] }>(`/calls/${callId}/history`);
      return data.data;
    },
    enabled: !!callId,
  });
};

export const useCreateCall = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<Call>) => {
      const { data } = await api.post<{ success: boolean; data: Call }>('/calls', payload);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calls'] });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.dashboard });
    },
  });
};

export const useUpdateCall = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...payload }: Partial<Call> & { id: string }) => {
      const { data } = await api.put<{ success: boolean; data: Call }>(`/calls/${id}`, payload);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calls'] });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.dashboard });
    },
  });
};

export const useUpdateCallState = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, state, note }: { id: string; state: string; note?: string }) => {
      const { data } = await api.patch<{ success: boolean; data: Call }>(`/calls/${id}/state`, { state, note });
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calls'] });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.dashboard });
    },
  });
};

export const useDeleteCall = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/calls/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calls'] });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.dashboard });
    },
  });
};

// Clients
export const useClients = (params?: { page?: number; limit?: number; search?: string }) => {
  return useQuery({
    queryKey: QUERY_KEYS.clients(params),
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: Client[]; meta: any }>('/clients', { params });
      return data;
    },
  });
};

export const useSearchClients = (query: string, options?: { limit?: number }) => {
  return useQuery({
    queryKey: ['clients', 'search', query, options?.limit],
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: Client[] }>('/clients/search', {
        params: { q: query, limit: options?.limit || 10 },
      });
      return data.data;
    },
    enabled: query.length >= 0, // Allow empty search to get recent clients
  });
};

export const useCreateClient = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<Client>) => {
      const { data } = await api.post<{ success: boolean; data: Client }>('/clients', payload);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
    },
  });
};

export const useUpdateClient = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...payload }: Partial<Client> & { id: string }) => {
      const { data } = await api.put<{ success: boolean; data: Client }>(`/clients/${id}`, payload);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
    },
  });
};

export const useDeleteClient = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/clients/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
    },
  });
};

// Services
export const useServices = (params?: { page?: number; limit?: number; available?: boolean }) => {
  return useQuery({
    queryKey: QUERY_KEYS.services(params),
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: Service[]; meta: any }>('/services', { params });
      return data;
    },
  });
};

export const useServicesAvailable = () => {
  return useQuery({
    queryKey: QUERY_KEYS.servicesAvailable,
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: Service[] }>('/services/available');
      return data.data;
    },
  });
};

export const useSearchServices = (query: string, options?: { limit?: number }) => {
  return useQuery({
    queryKey: ['services', 'search', query, options?.limit],
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: Service[] }>('/services/search', {
        params: { q: query, limit: options?.limit || 10 },
      });
      return data.data;
    },
    enabled: query.length >= 0, // Allow empty search to get available services
  });
};

export const useCreateService = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<Service>) => {
      const { data } = await api.post<{ success: boolean; data: Service }>('/services', payload);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
    },
  });
};

export const useToggleService = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await api.patch<{ success: boolean; data: Service }>(`/services/${id}/toggle`);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
    },
  });
};

// Client Types
export const useClientTypes = () => {
  return useQuery({
    queryKey: QUERY_KEYS.clientTypes,
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: ClientType[] }>('/client-types');
      return data.data;
    },
  });
};

export const useCreateClientType = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: { name: string }) => {
      const { data } = await api.post<{ success: boolean; data: ClientType }>('/client-types', payload);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.clientTypes });
    },
  });
};

// Sells
export const useSells = () => {
  return useQuery({
    queryKey: QUERY_KEYS.sells,
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: Sell[] }>('/sells');
      return data.data;
    },
  });
};

export const useCreateSell = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<Sell>) => {
      const { data } = await api.post<{ success: boolean; data: Sell }>('/sells', payload);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.sells });
    },
  });
};

// Crosssells
export const useCrosssells = () => {
  return useQuery({
    queryKey: QUERY_KEYS.crosssells,
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: Crosssell[] }>('/crosssells');
      return data.data;
    },
  });
};

export const useCreateCrosssell = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<Crosssell>) => {
      const { data } = await api.post<{ success: boolean; data: Crosssell }>('/crosssells', payload);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.crosssells });
    },
  });
};