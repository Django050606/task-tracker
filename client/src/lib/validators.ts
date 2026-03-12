import { z } from 'zod';

export const ticketSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255, 'Title must be under 255 characters'),
  description: z.string().max(4000, 'Description too long').optional(),
  status: z.enum(['Open', 'In Progress', 'Done']),
  priority: z.enum(['Low', 'Medium', 'High']),
});

export type TicketFormValues = z.infer<typeof ticketSchema>;
