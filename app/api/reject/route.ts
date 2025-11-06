
import { NextResponse } from 'next/server';
import fs from 'fs';
import YAML from 'yaml';
import { ProposalGenerator } from '../../../src/proposal-generator';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const { id } = await request.json();
    
    const proposals = await ProposalGenerator.loadProposals('proposals.yaml');
    
    const ticketIndex = proposals.proposedTickets.findIndex(t => t.id === id);
    const epicIndex = proposals.proposedEpics.findIndex(e => e.id === id);
    
    if (ticketIndex !== -1) {
      proposals.proposedTickets.splice(ticketIndex, 1);
      proposals.lastUpdated = new Date().toISOString();
      fs.writeFileSync('proposals.yaml', YAML.stringify(proposals), 'utf-8');
      return NextResponse.json({ success: true, type: 'ticket', id });
    } else if (epicIndex !== -1) {
      proposals.proposedEpics.splice(epicIndex, 1);
      proposals.lastUpdated = new Date().toISOString();
      fs.writeFileSync('proposals.yaml', YAML.stringify(proposals), 'utf-8');
      return NextResponse.json({ success: true, type: 'epic', id });
    } else {
      return NextResponse.json({ error: 'Proposed item not found' }, { status: 404 });
    }
  } catch (error) {
    console.error('Error rejecting proposal:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to reject proposal' },
      { status: 500 }
    );
  }
}
