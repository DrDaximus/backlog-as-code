import { ProposalsSchema, type Proposals, type ProposedTicket, type ProposedEpic } from './proposal-schema';
import { RejectedProposalsSchema, type RejectedProposals, type RejectedEpic, type RejectedTicket } from './rejection-schema';
import { BacklogParser } from './parser';
import fs from 'fs';
import path from 'path';
import YAML from 'yaml';
import { ProvenanceValidator } from './provenance-validator';

export class ProposalGenerator {
  /**
   * Load existing proposals from proposals.yaml
   */
  static async loadProposals(filePath: string = 'proposals.yaml'): Promise<Proposals> {
    try {
      const absolutePath = path.resolve(filePath);

      if (!fs.existsSync(absolutePath)) {
        // Return empty proposals if file doesn't exist
        return {
          version: '0.1',
          lastUpdated: new Date().toISOString(),
          proposedEpics: [],
          proposedTickets: [],
        };
      }

      const fileContent = fs.readFileSync(absolutePath, 'utf-8');
      const parsedYaml = YAML.parse(fileContent);

      // Validate against schema
      const proposals = ProposalsSchema.parse(parsedYaml);
      return proposals;
    } catch (error) {
      throw new Error(`Error loading proposals: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Save proposals to proposals.yaml
   */
  static async saveProposals(proposals: Proposals, filePath: string = 'proposals.yaml'): Promise<void> {
    try {
      const absolutePath = path.resolve(filePath);
      proposals.lastUpdated = new Date().toISOString();

      const yamlContent = YAML.stringify(proposals);
      fs.writeFileSync(absolutePath, yamlContent, 'utf-8');
    } catch (error) {
      throw new Error(`Error saving proposals: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Load rejected proposals from rejected.yaml
   */
  static async loadRejected(filePath: string = 'rejected.yaml'): Promise<RejectedProposals> {
    try {
      const absolutePath = path.resolve(filePath);

      if (!fs.existsSync(absolutePath)) {
        return {
          version: '0.1',
          lastUpdated: new Date().toISOString(),
          rejectedEpics: [],
          rejectedTickets: [],
        };
      }

      const fileContent = fs.readFileSync(absolutePath, 'utf-8');
      const parsedYaml = YAML.parse(fileContent);

      const rejected = RejectedProposalsSchema.parse(parsedYaml);
      return rejected;
    } catch (error) {
      throw new Error(`Error loading rejected proposals: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Save rejected proposals to rejected.yaml
   */
  static async saveRejected(rejected: RejectedProposals, filePath: string = 'rejected.yaml'): Promise<void> {
    try {
      const absolutePath = path.resolve(filePath);
      rejected.lastUpdated = new Date().toISOString();

      const yamlContent = YAML.stringify(rejected);
      fs.writeFileSync(absolutePath, yamlContent, 'utf-8');
    } catch (error) {
      throw new Error(`Error saving rejected proposals: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Reject a proposed ticket and move it to rejected.yaml
   */
  static async rejectTicket(
    ticketId: string,
    rejectedBy: 'ai' | 'human' = 'human',
    rejectionReason?: string
  ): Promise<void> {
    const proposals = await ProposalGenerator.loadProposals();
    const rejected = await ProposalGenerator.loadRejected();

    const ticketIndex = proposals.proposedTickets.findIndex(t => t.id === ticketId);
    if (ticketIndex === -1) {
      throw new Error(`Proposed ticket not found: ${ticketId}`);
    }

    const proposedTicket = proposals.proposedTickets[ticketIndex];
    
    const rejectedTicket: RejectedTicket = {
      ...proposedTicket,
      rejectedAt: new Date().toISOString(),
      rejectedBy,
      rejectionReason,
    };

    rejected.rejectedTickets.push(rejectedTicket);
    proposals.proposedTickets.splice(ticketIndex, 1);

    await ProposalGenerator.saveRejected(rejected);
    await ProposalGenerator.saveProposals(proposals);
  }

  /**
   * Reject a proposed epic and move it to rejected.yaml
   */
  static async rejectEpic(
    epicId: string,
    rejectedBy: 'ai' | 'human' = 'human',
    rejectionReason?: string
  ): Promise<void> {
    const proposals = await ProposalGenerator.loadProposals();
    const rejected = await ProposalGenerator.loadRejected();

    const epicIndex = proposals.proposedEpics.findIndex(e => e.id === epicId);
    if (epicIndex === -1) {
      throw new Error(`Proposed epic not found: ${epicId}`);
    }

    const proposedEpic = proposals.proposedEpics[epicIndex];
    
    const rejectedEpic: RejectedEpic = {
      ...proposedEpic,
      rejectedAt: new Date().toISOString(),
      rejectedBy,
      rejectionReason,
    };

    rejected.rejectedEpics.push(rejectedEpic);
    proposals.proposedEpics.splice(epicIndex, 1);

    await ProposalGenerator.saveRejected(rejected);
    await ProposalGenerator.saveProposals(proposals);
  }

  /**
   * Generate next available ticket ID
   */
  static async getNextTicketId(backlogPath: string = 'backlog.yaml', proposalsPath: string = 'proposals.yaml'): Promise<string> {
    const backlog = await BacklogParser.loadBacklog(backlogPath);
    const proposals = await ProposalGenerator.loadProposals(proposalsPath);

    // Find all existing ticket IDs
    const existingIds: number[] = [];

    // From backlog
    backlog.epics.forEach(epic => {
      epic.tickets?.forEach(ticket => {
        const match = ticket.id.match(/TICKET-(\d+)/);
        if (match) existingIds.push(parseInt(match[1]));
      });
    });

    // From proposals
    proposals.proposedTickets.forEach(ticket => {
      const match = ticket.id.match(/TICKET-(\d+)/);
      if (match) existingIds.push(parseInt(match[1]));
    });

    const maxId = existingIds.length > 0 ? Math.max(...existingIds) : 0;
    return `TICKET-${String(maxId + 1).padStart(3, '0')}`;
  }

  /**
   * Generate next available epic ID
   */
  static async getNextEpicId(backlogPath: string = 'backlog.yaml', proposalsPath: string = 'proposals.yaml'): Promise<string> {
    const backlog = await BacklogParser.loadBacklog(backlogPath);
    const proposals = await ProposalGenerator.loadProposals(proposalsPath);

    // Find all existing epic IDs
    const existingIds: number[] = [];

    // From backlog
    backlog.epics.forEach(epic => {
      const match = epic.id.match(/EPIC-(\d+)/);
      if (match) existingIds.push(parseInt(match[1]));
    });

    // From proposals
    proposals.proposedEpics.forEach(epic => {
      const match = epic.id.match(/EPIC-(\d+)/);
      if (match) existingIds.push(parseInt(match[1]));
    });

    const maxId = existingIds.length > 0 ? Math.max(...existingIds) : 0;
    return `EPIC-${String(maxId + 1).padStart(3, '0')}`;
  }

  /**
   * Propose a new ticket and validate it
   */
  static async proposeTicket(
    title: string,
    description: string,
    options: {
      assignee?: string;
      priority?: 'low' | 'medium' | 'high' | 'critical';
      points?: number;
      targetEpicId?: string;
      source?: string;
      createdBy?: 'ai' | 'human';
      branch?: string;
    } = {}
  ): Promise<ProposedTicket> {
    const proposals = await ProposalGenerator.loadProposals();
    const ticketId = await ProposalGenerator.getNextTicketId();

    const proposedTicket: ProposedTicket = {
      id: ticketId,
      title,
      status: 'todo',
      description,
      assignee: options.assignee,
      priority: options.priority as any,
      points: options.points,
      targetEpicId: options.targetEpicId,
      branch: options.branch,
      provenance: ProvenanceValidator.createProvenance(
        options.createdBy || 'ai',
        options.source,
        'pending',
        undefined,
        options.branch
      ),
    };

    // Validate the proposed ticket
    const validationResult = ProvenanceValidator.validateProposedTicket(proposedTicket);
    proposedTicket.provenance = ProvenanceValidator.updateValidationStatus(
      proposedTicket.provenance,
      validationResult
    );

    proposals.proposedTickets.push(proposedTicket);
    await ProposalGenerator.saveProposals(proposals);

    return proposedTicket;
  }

  /**
   * Propose a new epic and validate it
   */
  static async proposeEpic(
    title: string,
    description: string,
    options: {
      owner?: string;
      source?: string;
      createdBy?: 'ai' | 'human';
      branch?: string;
    } = {}
  ): Promise<ProposedEpic> {
    const proposals = await ProposalGenerator.loadProposals();
    const epicId = await ProposalGenerator.getNextEpicId();

    const proposedEpic: ProposedEpic = {
      id: epicId,
      title,
      status: 'planned',
      description,
      owner: options.owner,
      tickets: [],
      branch: options.branch,
      provenance: ProvenanceValidator.createProvenance(
        options.createdBy || 'ai',
        options.source,
        'pending',
        undefined,
        options.branch
      ),
    };

    // Validate the proposed epic
    const validationResult = ProvenanceValidator.validateProposedEpic(proposedEpic);
    proposedEpic.provenance = ProvenanceValidator.updateValidationStatus(
      proposedEpic.provenance,
      validationResult
    );

    proposals.proposedEpics.push(proposedEpic);
    await ProposalGenerator.saveProposals(proposals);

    return proposedEpic;
  }
}