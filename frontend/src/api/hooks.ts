import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api, getErrorMessage } from './client';
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  RefreshRequest,
  Movement,
  MovementCreateRequest,
  MovementUpdateRequest,
  MovementPageResponse,
  MovementFilter,
  SummaryResponse,
  HistoryResponse,
  Goal,
  GoalRequest,
  GoalContributeRequest,
} from './types';
import { DEFAULT_CATEGORIES } from './types';

// Auth hooks
export function useLogin() {
  return useMutation({
    mutationFn: (data: LoginRequest) => api.post<AuthResponse>('/auth/login', data),
    onSuccess: (response) => {
      localStorage.setItem('accessToken', response.data.accessToken);
      localStorage.setItem('refreshToken', response.data.refreshToken);
    },
  });
}

export function useRegister() {
  return useMutation({
    mutationFn: (data: RegisterRequest) => api.post<AuthResponse>('/auth/register', data),
    onSuccess: (response) => {
      localStorage.setItem('accessToken', response.data.accessToken);
      localStorage.setItem('refreshToken', response.data.refreshToken);
    },
  });
}

export function useRefreshToken() {
  return useMutation({
    mutationFn: (data: RefreshRequest) => api.post<AuthResponse>('/auth/refresh', data),
    onSuccess: (response) => {
      localStorage.setItem('accessToken', response.data.accessToken);
      localStorage.setItem('refreshToken', response.data.refreshToken);
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => Promise.resolve(),
    onSuccess: () => {
      localStorage.clear();
      queryClient.clear();
    },
  });
}

// Movement hooks
export function useMovements(filter: MovementFilter = {}) {
  return useQuery({
    queryKey: ['movements', filter],
    queryFn: () => api.get<MovementPageResponse>('/movements', { params: filter }).then((r) => r.data),
    placeholderData: (previousData) => previousData,
  });
}

export function useRecentMovements(type: 'NEGOCIO' | 'PESSOAL') {
  return useQuery({
    queryKey: ['movements', 'recent', type],
    queryFn: () => api.get<Movement[]>(`/movements/recent`, { params: { type } }).then((r) => r.data),
  });
}

export function useMovement(id: number) {
  return useQuery({
    queryKey: ['movements', id],
    queryFn: () => api.get<Movement>(`/movements/${id}`).then((r) => r.data),
    enabled: !!id,
  });
}

export function useCreateMovement() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: MovementCreateRequest) => api.post<Movement>('/movements', data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['movements'] });
      queryClient.invalidateQueries({ queryKey: ['summary'] });
      queryClient.invalidateQueries({ queryKey: ['history'] });
    },
  });
}

export function useUpdateMovement() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: MovementUpdateRequest }) =>
      api.put<Movement>(`/movements/${id}`, data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['movements'] });
      queryClient.invalidateQueries({ queryKey: ['summary'] });
      queryClient.invalidateQueries({ queryKey: ['history'] });
    },
  });
}

export function useDeleteMovement() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => api.delete(`/movements/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['movements'] });
      queryClient.invalidateQueries({ queryKey: ['summary'] });
      queryClient.invalidateQueries({ queryKey: ['history'] });
    },
  });
}

// Summary hook
export function useMonthSummary(month?: string) {
  return useQuery({
    queryKey: ['summary', month],
    queryFn: () => api.get<SummaryResponse>('/movements/summary', { params: { month } }).then((r) => r.data),
  });
}

// US07: histórico de um mês
export function useHistory(month: string) {
  return useQuery({
    queryKey: ['history', month],
    queryFn: () => api.get<HistoryResponse>('/movements/history', { params: { month } }).then((r) => r.data),
    placeholderData: (previousData) => previousData,
  });
}

// US06: categorias (prontas + do usuário)
export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => api.get<string[]>('/categories').then((r) => r.data),
    placeholderData: [...DEFAULT_CATEGORIES],
  });
}

export function useCreateCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (name: string) => api.post<{ name: string }>('/categories', { name }).then((r) => r.data.name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
  });
}

// Error handling helper
export function handleApiError(error: unknown, setFieldError?: (field: string, message: string) => void): string {
  const message = getErrorMessage(error);
  const field = error instanceof Error && 'response' in error
    ? (error as any).response?.data?.field
    : undefined;

  if (field && setFieldError) {
    setFieldError(field, message);
  }

  return message;
}

// US08: Metas
export function useGoals() {
  return useQuery({
    queryKey: ['goals'],
    queryFn: () => api.get<Goal[]>('/goals').then((r) => r.data),
  });
}

export function useCreateGoal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: GoalRequest) => api.post<Goal>('/goals', data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['goals'] });
    },
  });
}

export function useContributeGoal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: GoalContributeRequest }) =>
      api.post<Goal>(`/goals/${id}/contribute`, data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['goals'] });
    },
  });
}

export function useUpdateGoal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: GoalRequest }) =>
      api.put<Goal>(`/goals/${id}`, data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['goals'] });
    },
  });
}

export function useDeleteGoal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => api.delete(`/goals/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['goals'] });
    },
  });
}