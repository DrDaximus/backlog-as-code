
import { type Provenance, type ProposedTicket, type ProposedEpic } from './proposal-schema';
import { TicketSchema, EpicSchema } from './schema';
import { ZodError } from 'zod';

export class ProvenanceValidator {
  /**
   * Validate a proposed ticket against the ticket schema
   */
  static validateProposedTicket(ticket: ProposedTicket): { isValid: boolean; errors: string[] } {
    try {
      // Extract the ticket without provenance for schema validation
      const { provenance, targetEpicId, ...ticketData } = ticket;
      TicketSchema.parse(ticketData);
      return { isValid: true, errors: [] };
    } catch (error) {
      if (error instanceof ZodError) {
        const errors = error.errors.map(err => `${err.path.join('.')}: ${err.message}`);
        return { isValid: false, errors };
      }
      return { isValid: false, errors: ['Unknown validation error'] };
    }
  }

  /**
   * Validate a proposed epic against the epic schema
   */
  static validateProposedEpic(epic: ProposedEpic): { isValid: boolean; errors: string[] } {
    try {
      // Extract the epic without provenance for schema validation
      const { provenance, ...epicData } = epic;
      EpicSchema.parse(epicData);
      return { isValid: true, errors: [] };
    } catch (error) {
      if (error instanceof ZodError) {
        const errors = error.errors.map(err => `${err.path.join('.')}: ${err.message}`);
        return { isValid: false, errors };
      }
      return { isValid: false, errors: ['Unknown validation error'] };
    }
  }

  /**
   * Create provenance metadata for a new item
   */
  static createProvenance(
    createdBy: 'ai' | 'human',
    source?: string,
    validationStatus: 'valid' | 'invalid' | 'pending' = 'pending',
    validationErrors?: string[],
    providedBranch?: string
  ): Provenance {
    // Use provided branch or auto-detect current branch
    let branch: string;
    if (providedBranch) {
      branch = providedBranch;
    } else {
      const { execSync } = require('child_process');
      try {
        branch = execSync('git rev-parse --abbrev-ref HEAD', { encoding: 'utf-8' }).trim();
      } catch {
        // Fallback to main if not in git repo
        branch = 'main';
      }
    }

    return {
      createdBy,
      createdAt: new Date().toISOString(),
      source,
      branch,
      validationStatus,
      validationErrors,
    };
  }

  /**
   * Generate merge metadata for approved proposals
   */
  static generateMergeMetadata(provenance: Provenance): {
    createdBy: string;
    createdAt: string;
    mergedAt: string;
    source?: string;
  } {
    return {
      createdBy: provenance.createdBy,
      createdAt: provenance.createdAt,
      mergedAt: new Date().toISOString(),
      source: provenance.source,
    };
  }

  /**
   * Update provenance validation status based on validation results
   */
  static updateValidationStatus(
    provenance: Provenance,
    validationResult: { isValid: boolean; errors: string[] }
  ): Provenance {
    return {
      ...provenance,
      validationStatus: validationResult.isValid ? 'valid' : 'invalid',
      validationErrors: validationResult.errors.length > 0 ? validationResult.errors : undefined,
    };
  }

  /**
   * Track modification to a proposal
   */
  static trackModification(
    provenance: Provenance,
    modifiedBy: 'ai' | 'human',
    reason?: string
  ): Provenance {
    return {
      ...provenance,
      lastModifiedAt: new Date().toISOString(),
      lastModifiedBy: modifiedBy,
      modificationReason: reason,
    };
  }

  /**
   * Audit trail formatter for logging
   */
  static formatAuditTrail(provenance: Provenance, itemId: string, itemType: 'ticket' | 'epic'): string {
    const lines = [
      `=== Audit Trail for ${itemType.toUpperCase()} ${itemId} ===`,
      `Created by: ${provenance.createdBy}`,
      `Created at: ${provenance.createdAt}`,
      `Validation: ${provenance.validationStatus}`,
    ];

    if (provenance.source) {
      lines.push(`Source: ${provenance.source}`);
    }

    if (provenance.lastModifiedAt) {
      lines.push(`Last modified: ${provenance.lastModifiedAt}`);
      if (provenance.lastModifiedBy) {
        lines.push(`Modified by: ${provenance.lastModifiedBy}`);
      }
      if (provenance.modificationReason) {
        lines.push(`Reason: ${provenance.modificationReason}`);
      }
    }

    if (provenance.validationErrors && provenance.validationErrors.length > 0) {
      lines.push('Validation Errors:');
      provenance.validationErrors.forEach(err => lines.push(`  - ${err}`));
    }

    return lines.join('\n');
  }
}
