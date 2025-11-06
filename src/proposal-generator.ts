
import { ProposalsSchema, type Proposals, type ProposedTicket, type ProposedEpic } from './proposal-schema';
import { BacklogParser } from './parser';
import fs from 'fs';
import path from 'path';
import YAML from 'yaml';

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
    } = {}
  ): Promise<ProposedTicket> {
    const ticketId = await this.getNextTicketId();
    
    const proposedTicket: ProposedTicket = {
      id: ticketId,
      title,
      status: 'todo',
      description,
      assignee: options.assignee,
      priority: options.priority,
      points: options.points,
      targetEpicId: options.targetEpicId,
      provenance: {
        createdBy: options.createdBy || 'ai',
        createdAt: new Date().toISOString(),
        source: options.source,
        validationStatus: 'pending',
      },
    };

    // Validate the proposed ticket
    try {
      const proposals = await this.loadProposals();
      proposals.proposedTickets.push(proposedTicket);
      
      // This will throw if validation fails
      ProposalsSchema.parse(proposals);
      
      // If we got here, validation passed
      proposedTicket.provenance.validationStatus = 'valid';
      
      // Save the validated proposal
      await this.saveProposals(proposals);
      
      return proposedTicket;
    } catch (error) {
      proposedTicket.provenance.validationStatus = 'invalid';
      proposedTicket.provenance.validationErrors = [
        error instanceof Error ? error.message : 'Unknown validation error'
      ];
      
      // Still save it so user can see what failed
      const proposals = await this.loadProposals();
      proposals.proposedTickets.push(proposedTicket);
      await this.saveProposals(proposals);
      
      throw error;
    }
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
    } = {}
  ): Promise<ProposedEpic> {
    const epicId = await this.getNextEpicId();
    
    const proposedEpic: ProposedEpic = {
      id: epicId,
      title,
      status: 'planned',
      description,
      owner: options.owner,
      tickets: [],
      provenance: {
        createdBy: options.createdBy || 'ai',
        createdAt: new Date().toISOString(),
        source: options.source,
        validationStatus: 'pending',
      },
    };

    // Validate the proposed epic
    try {
      const proposals = await this.loadProposals();
      proposals.proposedEpics.push(proposedEpic);
      
      // This will throw if validation fails
      ProposalsSchema.parse(proposals);
      
      // If we got here, validation passed
      proposedEpic.provenance.validationStatus = 'valid';
      
      // Save the validated proposal
      await this.saveProposals(proposals);
      
      return proposedEpic;
    } catch (error) {
      proposedEpic.provenance.validationStatus = 'invalid';
      proposedEpic.provenance.validationErrors = [
        error instanceof Error ? error.message : 'Unknown validation error'
      ];
      
      // Still save it so user can see what failed
      const proposals = await this.loadProposals();
      proposals.proposedEpics.push(proposedEpic);
      await this.saveProposals(proposals);
      
      throw error;
    }
  }
}
