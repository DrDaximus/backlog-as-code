
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import YAML from 'yaml';
import { BacklogParser } from '../../../src/parser';

export async function POST(request: NextRequest) {
  try {
    const { id, status } = await request.json();
    
    if (!id || !status) {
      return NextResponse.json(
        { error: 'Missing id or status' },
        { status: 400 }
      );
    }

    const backlog = await BacklogParser.loadBacklog('backlog.yaml');
    let found = false;

    // Update epic or ticket status
    backlog.epics.forEach((epic) => {
      if (epic.id === id) {
        epic.status = status;
        found = true;
      }

      epic.tickets?.forEach((ticket) => {
        if (ticket.id === id) {
          ticket.status = status;
          found = true;
        }
      });
    });

    if (!found) {
      return NextResponse.json(
        { error: `ID not found: ${id}` },
        { status: 404 }
      );
    }

    // Write back to file with sync metadata
    const updatedYaml = YAML.stringify(backlog);
    fs.writeFileSync('backlog.yaml', updatedYaml, 'utf-8');

    return NextResponse.json({ 
      success: true, 
      id, 
      status,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
