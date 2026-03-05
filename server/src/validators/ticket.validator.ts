import { z } from 'zod';

export const ticketStatusSchema = z.enum(['Open', 'In Progress', 'Done']);
export const ticketPrioritySchema = z.enum(['Low', 'Medium', 'High']);

export const createTicketSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255, 'Title must be under 255 characters'),
  description: z.string().max(4000).optional(),
  status: ticketStatusSchema,
  priority: ticketPrioritySchema,
});

export const updateTicketSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(255, 'Title must be under 255 characters')
    .optional(),
  description: z.string().max(4000).optional(),
  status: ticketStatusSchema.optional(),
  priority: ticketPrioritySchema.optional(),
});

export const ticketFiltersSchema = z.object({
  search: z.string().optional(),
  status: ticketStatusSchema.optional(),
  priority: ticketPrioritySchema.optional(),
});

export type CreateTicketInput = z.infer<typeof createTicketSchema>;
export type UpdateTicketInput = z.infer<typeof updateTicketSchema>;
export type TicketFiltersInput = z.infer<typeof ticketFiltersSchema>;
