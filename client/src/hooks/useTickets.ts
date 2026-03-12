import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ticketsApi } from '../api/tickets.api';
import type { TicketFilters, CreateTicketDto, UpdateTicketDto } from '../types/ticket';

export const TICKETS_KEY = 'tickets';

export const useTickets = (filters?: TicketFilters) => {
  return useQuery({
    queryKey: [TICKETS_KEY, filters],
    queryFn: () => ticketsApi.getAll(filters),
  });
};

export const useCreateTicket = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateTicketDto) => ticketsApi.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TICKETS_KEY] });
      toast.success('Ticket created successfully!');
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
};

export const useUpdateTicket = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: UpdateTicketDto }) =>
      ticketsApi.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TICKETS_KEY] });
      toast.success('Ticket updated successfully!');
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
};

export const useDeleteTicket = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => ticketsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TICKETS_KEY] });
      toast.success('Ticket deleted successfully!');
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
};
