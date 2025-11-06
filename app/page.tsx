
'use client';

import { useState, useEffect } from 'react';
import { BacklogParser } from '../src/parser';
import type { Backlog } from '../src/schema';

export default function Home() {
  const [backlog, setBacklog] = useState<Backlog | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const loadBacklog = async () => {
    try {
      setLoading(true);
      const data = await BacklogParser.loadBacklog('backlog.yaml');
      setBacklog(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBacklog();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    try {
      const response = await fetch('/api/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to update status');
      }

      // Reload backlog after successful update
      await loadBacklog();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to update status');
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="header">
          <h1>Loading...</h1>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="header">
          <h1>❌ Error Loading Backlog</h1>
          <p style={{ color: '#d32f2f', marginTop: '1rem' }}>{error}</p>
        </div>
      </div>
    );
  }

  if (!backlog) return null;

  const totalTickets = backlog.epics.reduce((sum, epic) => 
    sum + (epic.tickets?.length || 0), 0
  );

  return (
    <div className="container">
      <div className="header">
        <h1>📋 {backlog.name}</h1>
        <div className="version">Version: {backlog.version}</div>
      </div>

      {backlog.epics.map((epic, epicIndex) => (
        <div key={epic.id} className="epic">
          <div className="epic-header">
            <div>
              <span className="epic-title">
                {epicIndex + 1}. {epic.title}
              </span>
              <span className="epic-id">{epic.id}</span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span className={`status-badge status-${epic.status}`}>
                {epic.status}
              </span>
              {epic.status !== 'completed' && (
                <button
                  className="action-btn approve-btn"
                  onClick={() => updateStatus(epic.id, 'completed')}
                  title="Mark as completed"
                >
                  ✓ Complete
                </button>
              )}
              {epic.status !== 'archived' && (
                <button
                  className="action-btn archive-btn"
                  onClick={() => updateStatus(epic.id, 'archived')}
                  title="Archive epic"
                >
                  📦 Archive
                </button>
              )}
            </div>
          </div>
          
          <div className="epic-description">{epic.description}</div>
          <div className="epic-owner">Owner: {epic.owner}</div>

          {epic.tickets && epic.tickets.length > 0 && (
            <div className="tickets">
              <strong>Tickets ({epic.tickets.length}):</strong>
              {epic.tickets.map((ticket, ticketIndex) => (
                <div key={ticket.id} className="ticket">
                  <div className="ticket-header">
                    <div>
                      <span className="ticket-title">
                        {ticketIndex + 1}. {ticket.title}
                      </span>
                      <span className="ticket-id">{ticket.id}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <span className={`status-badge status-${ticket.status}`}>
                        {ticket.status}
                      </span>
                      {ticket.status === 'todo' && (
                        <button
                          className="action-btn start-btn"
                          onClick={() => updateStatus(ticket.id, 'in-progress')}
                          title="Start working"
                        >
                          ▶ Start
                        </button>
                      )}
                      {ticket.status === 'in-progress' && (
                        <button
                          className="action-btn approve-btn"
                          onClick={() => updateStatus(ticket.id, 'done')}
                          title="Mark as done"
                        >
                          ✓ Done
                        </button>
                      )}
                      {ticket.status !== 'blocked' && ticket.status !== 'done' && (
                        <button
                          className="action-btn reject-btn"
                          onClick={() => updateStatus(ticket.id, 'blocked')}
                          title="Block ticket"
                        >
                          ✕ Block
                        </button>
                      )}
                    </div>
                  </div>
                  
                  <div className="ticket-meta">
                    {ticket.assignee && <span>👤 {ticket.assignee}</span>}
                    {ticket.priority && (
                      <span className={`priority-badge priority-${ticket.priority}`}>
                        {ticket.priority}
                      </span>
                    )}
                    {ticket.points && <span>📊 {ticket.points} pts</span>}
                  </div>

                  {ticket.description && (
                    <div className="ticket-description">
                      {ticket.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      <div className="summary">
        ✓ Total: {backlog.epics.length} epics, {totalTickets} tickets
      </div>
    </div>
  );
}
