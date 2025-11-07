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
  createdAt: z.string().optional(), // ISO 8601 timestamp
  approvedAt: z.string().optional(), // ISO 8601 timestamp
  branch: z.string().optional(), // Which branch this ticket is from
  branchStatus: z.enum(['active', 'merged', 'abandoned']).optional(),
  mergedAt: z.string().optional(), // When merged to main
});

export const EpicSchema = z.object({
  id: z.string().min(1, 'Epic ID is required'),
  title: z.string().min(1, 'Epic title is required'),
  status: EpicStatusSchema,
  description: z.string().optional(),
  owner: z.string().optional(),
  tickets: z.array(TicketSchema).default([]),
  createdAt: z.string().optional(), // ISO 8601 timestamp
  approvedAt: z.string().optional(), // ISO 8601 timestamp
  branch: z.string().optional(), // Which branch this epic is from
  branchStatus: z.enum(['active', 'merged', 'abandoned']).optional(),
  mergedAt: z.string().optional(), // When merged to main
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
