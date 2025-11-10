import { z } from 'zod';

export const TicketStatusSchema = z.enum(['todo', 'in-progress', 'done', 'blocked']);
export const EpicStatusSchema = z.enum(['planned', 'active', 'completed', 'archived']);

export const TicketSchema = z.object({
  id: z.string().min(1, 'Ticket ID is required'),
  title: z.string().min(1, 'Ticket title is required'),
  status: TicketStatusSchema,
  description: z.string().optional(),
  assignee: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high', 'critical']).optional(),
  points: z.number().optional(),
  branch: z.string().optional(), // Git branch where ticket was created
  branchStatus: z.enum(['active', 'synced', 'merged']).optional(), // Branch sync status
  createdAt: z.string().optional(), // ISO 8601 timestamp
  approvedAt: z.string().optional(), // ISO 8601 timestamp
});

export const EpicSchema = z.object({
  id: z.string().min(1, 'Epic ID is required'),
  title: z.string().min(1, 'Epic title is required'),
  status: EpicStatusSchema,
  description: z.string().optional(),
  owner: z.string().optional(),
  tickets: z.array(TicketSchema).default([]),
  branch: z.string().optional(), // Git branch where epic was created
  branchStatus: z.enum(['active', 'synced', 'merged']).optional(), // Branch sync status
  createdAt: z.string().optional(), // ISO 8601 timestamp
  approvedAt: z.string().optional(), // ISO 8601 timestamp
});

export const BacklogSchema = z.object({
  name: z.string().min(1, 'Backlog name is required'),
  version: z.string().default('1.0'),
  epics: z.array(EpicSchema),
  unassignedTickets: z.array(TicketSchema).optional().default([]),
});

export type Ticket = z.infer<typeof TicketSchema>;
export type Epic = z.infer<typeof EpicSchema>;
export type Backlog = z.infer<typeof BacklogSchema>;

export type TicketStatus = z.infer<typeof TicketStatusSchema>;
export type EpicStatus = z.infer<typeof EpicStatusSchema>;