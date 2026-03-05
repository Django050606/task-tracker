export type TicketStatus = 'Open' | 'In Progress' | 'Done';
export type TicketPriority = 'Low' | 'Medium' | 'High';

export interface Ticket {
  id: number;
  title: string;
  description: string | null;
  status: TicketStatus;
  priority: TicketPriority;
  created_at: Date;
  updated_at: Date;
}

export interface CreateTicketDto {
  title: string;
  description?: string;
  status: TicketStatus;
  priority: TicketPriority;
}

export interface UpdateTicketDto {
  title?: string;
  description?: string;
  status?: TicketStatus;
  priority?: TicketPriority;
}

export interface TicketFilters {
  search?: string;
  status?: TicketStatus;
  priority?: TicketPriority;
}
