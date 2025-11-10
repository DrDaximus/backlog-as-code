import { z } from 'zod';
import { TicketSchema, EpicSchema } from './schema';

/**
 * Metadata about who/what created a proposal and when
 */
const ProvenanceSchema = z.object({
  createdBy: z.enum(['ai', 'human']),
  createdAt: z.string(), // ISO 8601 timestamp
  source: z.string().optional(), // e.g., "chat-2025-01-15", "commit-abc123"
  branch: z.string(), // Track which branch this proposal belongs to
  validationStatus: z.enum(['valid', 'invalid', 'pending']),
  validationErrors: z.array(z.string()).optional(),
  lastModifiedAt: z.string().optional(), // ISO 8601 timestamp
  lastModifiedBy: z.enum(['ai', 'human']).optional(),
  modificationReason: z.string().optional(),
});

/**
 * A proposed ticket that hasn't been approved yet
 */
const ProposedTicketSchema = TicketSchema.extend({
  provenance: ProvenanceSchema,
  targetEpicId: z.string().optional(), // Which epic to add this to (if not creating new epic)
});

/**
 * A proposed epic that hasn't been approved yet
 */
const ProposedEpicSchema = EpicSchema.extend({
  provenance: ProvenanceSchema,
});

/**
 * Root schema for proposals.yaml
 */
export const ProposalsSchema = z.object({
  version: z.string(),
  lastUpdated: z.string(), // ISO 8601 timestamp
  proposedEpics: z.array(ProposedEpicSchema).default([]),
  proposedTickets: z.array(ProposedTicketSchema).default([]),
});

// Export schemas and types
export { ProvenanceSchema };
export type Provenance = z.infer<typeof ProvenanceSchema>;
export type ProposedTicket = z.infer<typeof ProposedTicketSchema>;
export type ProposedEpic = z.infer<typeof ProposedEpicSchema>;
export type Proposals = z.infer<typeof ProposalsSchema>;