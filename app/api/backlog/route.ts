import { NextResponse } from 'next/server';
import { BacklogParser } from '../../../src/parser';

export const runtime = 'nodejs';

export async function GET() {
  try {
    const backlog = await BacklogParser.loadBacklog('backlog.yaml');
    return NextResponse.json(backlog);
  } catch (error) {
    console.error('Error loading backlog:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to load backlog' },
      { status: 500 }
    );
  }
}
