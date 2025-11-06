
import { NextResponse } from 'next/server';
import fs from 'fs';

export async function GET() {
  try {
    const stats = fs.statSync('backlog.yaml');
    return NextResponse.json({ 
      lastModified: stats.mtime.toISOString()
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
