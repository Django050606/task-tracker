import axios from 'axios';
import type {
  Ticket,
  CreateTicketDto,
  UpdateTicketDto,
  TicketFilters,
  ApiResponse,
} from '../types/ticket';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Intercept errors globally and normalize them
api.interceptors.response.use(
  response => response,
  error => {
    const message = error.response?.data?.message || 'An unexpected error occurred';
    return Promise.reject(new Error(message));
  }
);

export const ticketsApi = {
  getAll: async (filters?: TicketFilters): Promise<Ticket[]> => {
    const params: Record<string, string> = {};
    if (filters?.search) params.search = filters.search;
    if (filters?.status) params.status = filters.status;
    if (filters?.priority) params.priority = filters.priority;

    const { data } = await api.get<ApiResponse<Ticket[]>>('/tickets', { params });
    return data.data;
  },

  getById: async (id: number): Promise<Ticket> => {
    const { data } = await api.get<ApiResponse<Ticket>>(`/tickets/${id}`);
    return data.data;
  },

  create: async (payload: CreateTicketDto): Promise<Ticket> => {
    const { data } = await api.post<ApiResponse<Ticket>>('/tickets', payload);
    return data.data;
  },

  update: async (id: number, payload: UpdateTicketDto): Promise<Ticket> => {
    const { data } = await api.put<ApiResponse<Ticket>>(`/tickets/${id}`, payload);
    return data.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/tickets/${id}`);
  },
};
