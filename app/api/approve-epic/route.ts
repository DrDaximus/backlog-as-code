
import { NextResponse } from 'next/server';
import fs from 'fs';
import YAML from 'yaml';
import { ProposalGenerator } from '../../../src/proposal-generator';
import { BacklogParser } from '../../../src/parser';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const { id } = await request.json();
    const { execSync } = require('child_process');
    
    const proposals = await ProposalGenerator.loadProposals('proposals.yaml');
    
    const proposalIndex = proposals.proposedEpics.findIndex(e => e.id === id);
    if (proposalIndex === -1) {
      return NextResponse.json({ error: 'Proposed epic not found' }, { status: 404 });
    }
    
    const proposedEpic = proposals.proposedEpics[proposalIndex];
    
    // Ensure we're on the correct branch
    const targetBranch = proposedEpic.provenance.branch;
    try {
      const currentBranch = execSync('git rev-parse --abbrev-ref HEAD', { encoding: 'utf-8' }).trim();
      if (currentBranch !== targetBranch) {
        return NextResponse.json({ 
          error: `This proposal belongs to branch '${targetBranch}'. Please switch to that branch before approving.`,
          targetBranch 
        }, { status: 400 });
      }
    } catch (error) {
      // Not a git repo, proceed anyway
    }
    
    const backlog = await BacklogParser.loadBacklog('backlog.yaml');
    
    if (proposedEpic.provenance.validationStatus !== 'valid') {
      return NextResponse.json(
        { error: 'Cannot approve invalid epic', validationErrors: proposedEpic.provenance.validationErrors },
        { status: 400 }
      );
    }
    
    // Remove provenance metadata for backlog, but preserve createdAt, branch and add approvedAt
    const { provenance, ...epicData } = proposedEpic;
    epicData.branch = provenance.branch;
    epicData.branchStatus = 'active';
    epicData.createdAt = provenance.createdAt;
    epicData.approvedAt = new Date().toISOString();
    backlog.epics.push(epicData);
    
    // Remove from proposals
    proposals.proposedEpics.splice(proposalIndex, 1);
    proposals.lastUpdated = new Date().toISOString();
    
    // Save both files
    fs.writeFileSync('backlog.yaml', YAML.stringify(backlog), 'utf-8');
    fs.writeFileSync('proposals.yaml', YAML.stringify(proposals), 'utf-8');
    
    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error('Error approving epic:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to approve epic' },
      { status: 500 }
    );
  }
}
