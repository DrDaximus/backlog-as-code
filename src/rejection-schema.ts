
import { z } from 'zod';
import { ProvenanceSchema } from './proposal-schema';

export const RejectedEpicSchema = z.object({
  id: z.string(),
  title: z.string(),
  status: z.enum(['planned', 'active', 'completed', 'archived']),
  description: z.string().optional(),
  owner: z.string().optional(),
  branch: z.string().optional(),
  rejectedAt: z.string(),
  rejectedBy: z.enum(['ai', 'human']),
  rejectionReason: z.string().optional(),
  provenance: ProvenanceSchema,
});

export const RejectedTicketSchema = z.object({
  id: z.string(),
  title: z.string(),
  status: z.enum(['todo', 'in-progress', 'done', 'blocked']),
  description: z.string().optional(),
  assignee: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high', 'critical']).optional(),
  points: z.number().optional(),
  targetEpicId: z.string().optional(),
  branch: z.string().optional(),
  rejectedAt: z.string(),
  rejectedBy: z.enum(['ai', 'human']),
  rejectionReason: z.string().optional(),
  provenance: ProvenanceSchema,
});

export const RejectedProposalsSchema = z.object({
  version: z.string(),
  lastUpdated: z.string(),
  rejectedEpics: z.array(RejectedEpicSchema),
  rejectedTickets: z.array(RejectedTicketSchema),
});

export type RejectedEpic = z.infer<typeof RejectedEpicSchema>;
export type RejectedTicket = z.infer<typeof RejectedTicketSchema>;
export type RejectedProposals = z.infer<typeof RejectedProposalsSchema>;
