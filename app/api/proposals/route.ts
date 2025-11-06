
import { NextResponse } from 'next/server';
import { ProposalGenerator } from '../../../src/proposal-generator';

export const runtime = 'nodejs';

export async function GET() {
  try {
    const proposals = await ProposalGenerator.loadProposals('proposals.yaml');
    return NextResponse.json(proposals);
  } catch (error) {
    console.error('Error loading proposals:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to load proposals' },
      { status: 500 }
    );
  }
}
