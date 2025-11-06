
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import YAML from 'yaml';
import { BacklogParser } from '../../../src/parser';
import { EpicStatusSchema, TicketStatusSchema } from '../../../src/schema';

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

    // First pass: find the item and validate status
    for (const epic of backlog.epics) {
      if (epic.id === id) {
        const result = EpicStatusSchema.safeParse(status);
        if (!result.success) {
          return NextResponse.json(
            { error: `Invalid epic status: ${status}. Must be one of: planned, active, completed, archived` },
            { status: 400 }
          );
        }
        epic.status = status;
        found = true;
        break;
      }

      if (epic.tickets) {
        for (const ticket of epic.tickets) {
          if (ticket.id === id) {
            const result = TicketStatusSchema.safeParse(status);
            if (!result.success) {
              return NextResponse.json(
                { error: `Invalid ticket status: ${status}. Must be one of: todo, in-progress, done, blocked` },
                { status: 400 }
              );
            }
            ticket.status = status;
            found = true;
            break;
          }
        }
      }
      
      if (found) break;
    }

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
