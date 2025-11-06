
import { NextResponse } from 'next/server';
import fs from 'fs';
import YAML from 'yaml';
import { ProposalGenerator } from '../../../src/proposal-generator';
import { BacklogParser } from '../../../src/parser';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const { id } = await request.json();
    
    const proposals = await ProposalGenerator.loadProposals('proposals.yaml');
    const backlog = await BacklogParser.loadBacklog('backlog.yaml');
    
    const proposalIndex = proposals.proposedTickets.findIndex(t => t.id === id);
    if (proposalIndex === -1) {
      return NextResponse.json({ error: 'Proposed ticket not found' }, { status: 404 });
    }
    
    const proposedTicket = proposals.proposedTickets[proposalIndex];
    
    if (proposedTicket.provenance.validationStatus !== 'valid') {
      return NextResponse.json(
        { error: 'Cannot approve invalid ticket', validationErrors: proposedTicket.provenance.validationErrors },
        { status: 400 }
      );
    }
    
    // Remove provenance metadata for backlog, but preserve createdAt and add approvedAt
    const { provenance, targetEpicId, ...ticketData } = proposedTicket;
    ticketData.createdAt = provenance.createdAt;
    ticketData.approvedAt = new Date().toISOString();
    
    // Find target epic if specified
    if (targetEpicId) {
      const targetEpic = backlog.epics.find(e => e.id === targetEpicId);
      if (targetEpic) {
        if (!targetEpic.tickets) {
          targetEpic.tickets = [];
        }
        targetEpic.tickets.push(ticketData);
      } else {
        return NextResponse.json({ error: `Epic ${targetEpicId} not found` }, { status: 400 });
      }
    } else {
      // No epic specified - add to unassigned tickets
      if (!backlog.unassignedTickets) {
        backlog.unassignedTickets = [];
      }
      backlog.unassignedTickets.push(ticketData);
    }
    
    // Remove from proposals
    proposals.proposedTickets.splice(proposalIndex, 1);
    proposals.lastUpdated = new Date().toISOString();
    
    // Save both files
    fs.writeFileSync('backlog.yaml', YAML.stringify(backlog), 'utf-8');
    fs.writeFileSync('proposals.yaml', YAML.stringify(proposals), 'utf-8');
    
    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error('Error approving ticket:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to approve ticket' },
      { status: 500 }
    );
  }
}
