import { create } from 'zustand';
import type { TicketFilters, Ticket } from '../types/ticket';
interface UIStore {
  // Filter state
  filters: TicketFilters;
  setFilters: (filters: Partial<TicketFilters>) => void;
  resetFilters: () => void;

  // Create modal
  isCreateModalOpen: boolean;
  openCreateModal: () => void;
  closeCreateModal: () => void;

  // Edit modal
  editingTicket: Ticket | null;
  openEditModal: (ticket: Ticket) => void;
  closeEditModal: () => void;

  // Delete modal
  deletingTicketId: number | null;
  openDeleteModal: (id: number) => void;
  closeDeleteModal: () => void;
}

const initialFilters: TicketFilters = {
  search: '',
  status: '',
  priority: '',
};

export const useUIStore = create<UIStore>(set => ({
  // Filters
  filters: initialFilters,
  setFilters: newFilters => set(state => ({ filters: { ...state.filters, ...newFilters } })),
  resetFilters: () => set({ filters: initialFilters }),

  // Create modal
  isCreateModalOpen: false,
  openCreateModal: () => set({ isCreateModalOpen: true }),
  closeCreateModal: () => set({ isCreateModalOpen: false }),

  // Edit modal
  editingTicket: null,
  openEditModal: ticket => set({ editingTicket: ticket }),
  closeEditModal: () => set({ editingTicket: null }),

  // Delete modal
  deletingTicketId: null,
  openDeleteModal: id => set({ deletingTicketId: id }),
  closeDeleteModal: () => set({ deletingTicketId: null }),
}));
