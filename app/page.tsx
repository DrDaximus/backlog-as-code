
import { BacklogParser } from '../src/parser';

export const dynamic = 'force-dynamic';

export default async function Home() {
  try {
    const backlog = await BacklogParser.loadBacklog('backlog.yaml');
    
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
              <span className={`status-badge status-${epic.status}`}>
                {epic.status}
              </span>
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
                      <span className={`status-badge status-${ticket.status}`}>
                        {ticket.status}
                      </span>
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
  } catch (error) {
    return (
      <div className="container">
        <div className="header">
          <h1>❌ Error Loading Backlog</h1>
          <p style={{ color: '#d32f2f', marginTop: '1rem' }}>
            {error instanceof Error ? error.message : 'Unknown error occurred'}
          </p>
        </div>
      </div>
    );
  }
}
