"use client";

import { useState, useEffect, useRef } from "react";
import type { Backlog, EpicStatus, TicketStatus } from "../src/schema";
import type { Proposals } from "../src/proposal-schema";

export default function Home() {
  const [backlog, setBacklog] = useState<Backlog | null>(null);
  const [proposals, setProposals] = useState<Proposals | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastSync, setLastSync] = useState<Date>(new Date());
  const [activeTab, setActiveTab] = useState<"backlog" | "proposals">(
    "backlog",
  );
  const [hideCompleted, setHideCompleted] = useState(false);
  const [hideDone, setHideDone] = useState(false);
  const [expandedTickets, setExpandedTickets] = useState<Set<string>>(new Set());
  const isInitialLoad = useRef(true);
  const [expandedDescriptions, setExpandedDescriptions] = useState<{ [key: string]: boolean }>({});


  const toggleTicketDescription = (ticketId: string) => {
    setExpandedTickets(prev => {
      const newSet = new Set(prev);
      if (newSet.has(ticketId)) {
        newSet.delete(ticketId);
      } else {
        newSet.add(ticketId);
      }
      return newSet;
    });
  };

  const toggleDescription = (ticketId: string) => {
    setExpandedDescriptions(prev => ({
      ...prev,
      [ticketId]: !prev[ticketId],
    }));
  };


  const truncateDescription = (description: string, maxLength: number = 100) => {
    if (description.length <= maxLength) return description;
    return description.substring(0, maxLength) + '...';
  };

  const loadBacklog = async () => {
    try {
      if (isInitialLoad.current) {
        setLoading(true);
      }
      const response = await fetch("/api/backlog");

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to load backlog");
      }

      const data = await response.json();
      setBacklog(data);
      setError(null);
      setLastSync(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error occurred");
    } finally {
      if (isInitialLoad.current) {
        setLoading(false);
        isInitialLoad.current = false;
      }
    }
  };

  const loadProposals = async () => {
    try {
      const response = await fetch("/api/proposals");

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to load proposals");
      }

      const data = await response.json();
      setProposals(data);
    } catch (err) {
      console.error("Error loading proposals:", err);
    }
  };

  useEffect(() => {
    loadBacklog();
    loadProposals();

    // Poll for changes every 2 seconds
    const interval = setInterval(() => {
      loadBacklog();
      loadProposals();
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const updateStatus = async (
    id: string,
    status: EpicStatus | TicketStatus,
  ) => {
    const previousBacklog = backlog;

    try {
      if (backlog) {
        const updatedBacklog = { ...backlog };
        updatedBacklog.epics = updatedBacklog.epics.map((epic) => {
          if (epic.id === id) {
            return { ...epic, status: status as EpicStatus };
          }
          return {
            ...epic,
            tickets: epic.tickets?.map((ticket) =>
              ticket.id === id
                ? { ...ticket, status: status as TicketStatus }
                : ticket,
            ),
          };
        });
        setBacklog(updatedBacklog);
      }

      const response = await fetch("/api/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to update status");
      }

      await loadBacklog();
    } catch (err) {
      setBacklog(previousBacklog);
      alert(err instanceof Error ? err.message : "Failed to update status");
    }
  };

  const approveEpic = async (id: string) => {
    try {
      const response = await fetch("/api/approve-epic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to approve epic");
      }

      await loadBacklog();
      await loadProposals();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to approve epic");
    }
  };

  const approveTicket = async (id: string) => {
    try {
      const response = await fetch("/api/approve-ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to approve ticket");
      }

      await loadBacklog();
      await loadProposals();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to approve ticket");
    }
  };

  const rejectProposal = async (id: string) => {
    try {
      const response = await fetch("/api/reject", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to reject proposal");
      }

      await loadProposals();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to reject proposal");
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
          <p style={{ color: "#d32f2f", marginTop: "1rem" }}>{error}</p>
        </div>
      </div>
    );
  }

  if (!backlog) return null;

  const totalTickets = backlog.epics.reduce(
    (sum, epic) => sum + (epic.tickets?.length || 0),
    0,
  );

  const proposalCount =
    (proposals?.proposedEpics.length || 0) +
    (proposals?.proposedTickets.length || 0);

  return (
    <div className="container">
      <div className="header">
        <h1>{backlog.name}</h1>
        <div className="version">
          Version: {backlog.version}
          <span
            style={{ marginLeft: "1rem", fontSize: "0.85rem", color: "#666" }}
          >
            Last synced: {lastSync.toLocaleTimeString()}
          </span>
        </div>
        <div className="filter-controls">
          <label className="filter-toggle">
            <input
              type="checkbox"
              checked={hideCompleted}
              onChange={(e) => setHideCompleted(e.target.checked)}
            />
            <span>Hide completed epics</span>
          </label>
          <label className="filter-toggle">
            <input
              type="checkbox"
              checked={hideDone}
              onChange={(e) => setHideDone(e.target.checked)}
            />
            <span>Hide done tickets</span>
          </label>
        </div>
      </div>

      <div
        style={{
          marginBottom: "2rem",
          display: "flex",
          gap: "1rem",
          borderBottom: "2px solid #e0e0e0",
        }}
      >
        <button
          onClick={() => setActiveTab("backlog")}
          style={{
            padding: "0.75rem 1.5rem",
            background: "none",
            border: "none",
            borderBottom:
              activeTab === "backlog"
                ? "3px solid #7a9d96"
                : "3px solid transparent",
            color: activeTab === "backlog" ? "#2c2c2c" : "#6b6b6b",
            fontWeight: activeTab === "backlog" ? "bold" : "normal",
            cursor: "pointer",
            fontSize: "1rem",
          }}
        >
          Backlog ({backlog.epics.length} epics)
        </button>
        <button
          onClick={() => setActiveTab("proposals")}
          style={{
            padding: "0.75rem 1.5rem",
            background: "none",
            border: "none",
            borderBottom:
              activeTab === "proposals"
                ? "3px solid #7a9d96"
                : "3px solid transparent",
            color: activeTab === "proposals" ? "#2c2c2c" : "#6b6b6b",
            fontWeight: activeTab === "proposals" ? "bold" : "normal",
            cursor: "pointer",
            fontSize: "1rem",
          }}
        >
          Proposals ({proposalCount})
        </button>
      </div>

      {activeTab === "backlog" && (
        <>
          {backlog.unassignedTickets && backlog.unassignedTickets.length > 0 && (
            <div style={{ marginTop: "3rem" }}>
              <h2 style={{ marginBottom: "1rem", color: "#666" }}>
                Unassigned Tickets ({backlog.unassignedTickets.length})
              </h2>
              <div className="tickets">
                {backlog.unassignedTickets.map((ticket, ticketIndex) => (
                  <div key={ticket.id} className="ticket" style={{ borderLeft: "4px solid #999" }}>
                    <div className="ticket-header">
                      <div>
                        <span className="ticket-title">
                          {ticketIndex + 1}. {ticket.title}
                        </span>
                        <span className="ticket-id">{ticket.id}</span>
                        {ticket.branch && (
                          <span style={{ fontSize: "0.75rem", color: "#666", marginLeft: "0.5rem" }}>
                            [{ticket.branch}]
                          </span>
                        )}
                      </div>
                      <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                        <span className={`status-badge status-${ticket.status}`}>
                          {ticket.status}
                        </span>
                        {ticket.status === "todo" && (
                          <button
                            className="action-btn start-btn"
                            onClick={() => updateStatus(ticket.id, "in-progress")}
                            title="Start working on this ticket"
                          >
                            ▶
                          </button>
                        )}
                        {ticket.status === "in-progress" && (
                          <button
                            className="action-btn complete-btn"
                            onClick={() => updateStatus(ticket.id, "done")}
                            title="Mark as complete"
                          >
                            ✓
                          </button>
                        )}
                      </div>
                    </div>
                    {ticket.description && (
                      <div>
                        <button
                          onClick={() => toggleDescription(ticket.id)}
                          style={{
                            background: "none",
                            border: "none",
                            color: "#0066cc",
                            cursor: "pointer",
                            padding: "0.25rem 0",
                            fontSize: "0.9rem",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.25rem",
                          }}
                        >
                          {expandedDescriptions[ticket.id] ? "▼" : "▶"} Description
                        </button>
                        {expandedDescriptions[ticket.id] && (
                          <div style={{ marginTop: "0.5rem", color: "#666", whiteSpace: "pre-wrap" }}>
                            {ticket.description}
                          </div>
                        )}
                      </div>
                    )}
                    {ticket.assignee && (
                      <div style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>
                        <strong>Assignee:</strong> {ticket.assignee}
                      </div>
                    )}
                    {ticket.priority && (
                      <div style={{ marginTop: "0.25rem", fontSize: "0.9rem" }}>
                        <strong>Priority:</strong> {ticket.priority}
                      </div>
                    )}
                    {ticket.points && (
                      <div style={{ marginTop: "0.25rem", fontSize: "0.9rem" }}>
                        <strong>Points:</strong> {ticket.points}
                      </div>
                    )}
                    {ticket.createdAt && (
                      <div style={{ fontSize: "0.85rem", color: "#666", marginTop: "0.25rem" }}>
                        Created: {new Date(ticket.createdAt).toLocaleString()}
                      </div>
                    )}
                    {ticket.approvedAt && (
                      <div style={{ fontSize: "0.85rem", color: "#666", marginTop: "0.25rem" }}>
                        Approved: {new Date(ticket.approvedAt).toLocaleString()}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {backlog.epics
            .filter(epic => !hideCompleted || (epic.status !== "completed" && epic.status !== "archived"))
            .map((epic, epicIndex) => (
            <div key={epic.id} className="epic">
              <div className="epic-header">
                <div>
                  <span className="epic-title">
                    Epic {epicIndex + 1}. {epic.title}
                  </span>
                  <span className="epic-id">{epic.id}</span>
                  {epic.branch && (
                    <span style={{ fontSize: "0.75rem", color: "#666", marginLeft: "0.5rem" }}>
                      [{epic.branch}]
                    </span>
                  )}
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "0.5rem",
                    alignItems: "center",
                  }}
                >
                  <span className={`status-badge status-${epic.status}`}>
                    {epic.status}
                  </span>
                  {epic.status !== "completed" && (
                    <button
                      className="action-btn approve-btn"
                      onClick={() => updateStatus(epic.id, "completed")}
                      title="Mark as completed"
                    >
                      ✓ Complete
                    </button>
                  )}
                  {epic.status !== "archived" && (
                    <button
                      className="action-btn archive-btn"
                      onClick={() => updateStatus(epic.id, "archived")}
                      title="Archive epic"
                    >
                      📦 Archive
                    </button>
                  )}
                </div>
              </div>

              <div className="epic-description">{epic.description}</div>
              <div className="epic-owner">Owner: {epic.owner}</div>
              {epic.createdAt && (
                <div style={{ fontSize: "0.85rem", color: "#666", marginTop: "0.25rem" }}>
                  Created: {new Date(epic.createdAt).toLocaleString()}
                </div>
              )}
              {epic.approvedAt && (
                <div style={{ fontSize: "0.85rem", color: "#666", marginTop: "0.25rem" }}>
                  Approved: {new Date(epic.approvedAt).toLocaleString()}
                </div>
              )}

              {epic.tickets && epic.tickets.length > 0 && (
                <div className="tickets">
                  <strong>Tickets ({epic.tickets.filter(t => !hideDone || t.status !== "done").length}):</strong>
                  {epic.tickets
                    .filter(ticket => !hideDone || ticket.status !== "done")
                    .map((ticket, ticketIndex) => (
                    <div key={ticket.id} className="ticket">
                      <div className="ticket-header">
                        <div>
                          <span className="ticket-title">
                            {ticketIndex + 1}. {ticket.title}
                          </span>
                          <span className="ticket-id">{ticket.id}</span>
                          {ticket.branch && (
                            <span style={{ fontSize: "0.75rem", color: "#666", marginLeft: "0.5rem" }}>
                              [{ticket.branch}]
                            </span>
                          )}
                        </div>
                        <div
                          style={{
                            display: "flex",
                            gap: "0.5rem",
                            alignItems: "center",
                          }}
                        >
                          <span
                            className={`status-badge status-${ticket.status}`}
                          >
                            {ticket.status}
                          </span>
                          {ticket.status === "todo" && (
                            <button
                              className="action-btn start-btn"
                              onClick={() =>
                                updateStatus(ticket.id, "in-progress")
                              }
                              title="Start working"
                            >
                              ▶ Start
                            </button>
                          )}
                          {ticket.status === "in-progress" && (
                            <button
                              className="action-btn approve-btn"
                              onClick={() => updateStatus(ticket.id, "done")}
                              title="Mark as done"
                            >
                              ✓ Done
                            </button>
                          )}
                          {ticket.status !== "blocked" &&
                            ticket.status !== "done" && (
                              <button
                                className="action-btn reject-btn"
                                onClick={() =>
                                  updateStatus(ticket.id, "blocked")
                                }
                                title="Block ticket"
                              >
                                ✕ Block
                              </button>
                            )}
                        </div>
                      </div>

                      <div className="ticket-meta">
                        {ticket.assignee && (
                          <span className="assignee-badge">
                            {ticket.assignee}
                          </span>
                        )}
                        {ticket.priority && (
                          <span
                            className={`priority-badge priority-${ticket.priority}`}
                          >
                            {ticket.priority}
                          </span>
                        )}
                        {ticket.points && <span>{ticket.points} pts</span>}
                      </div>

                      {ticket.description && (
                        <div>
                          <div className="ticket-description">
                            {expandedTickets.has(ticket.id)
                              ? ticket.description
                              : truncateDescription(ticket.description)}
                          </div>
                          {ticket.description.length > 100 && (
                            <button
                              className="expand-btn"
                              onClick={() => toggleTicketDescription(ticket.id)}
                            >
                              {expandedTickets.has(ticket.id) ? '▲ Show less' : '▼ Show more'}
                            </button>
                          )}
                        </div>
                      )}
                      {ticket.createdAt && (
                        <div style={{ fontSize: "0.85rem", color: "#666", marginTop: "0.25rem" }}>
                          Created: {new Date(ticket.createdAt).toLocaleString()}
                        </div>
                      )}
                      {ticket.approvedAt && (
                        <div style={{ fontSize: "0.85rem", color: "#666", marginTop: "0.25rem" }}>
                          Approved: {new Date(ticket.approvedAt).toLocaleString()}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="summary">
            ✓ Total: {backlog.epics.filter(e => !hideCompleted || (e.status !== "completed" && e.status !== "archived")).length} epics, {backlog.epics.reduce((sum, epic) => {
              const tickets = epic.tickets || [];
              const filtered = tickets.filter(t => !hideDone || t.status !== "done");
              return sum + filtered.length;
            }, 0)} tickets
          </div>
        </>
      )}

      {activeTab === "proposals" && proposals && (
        <div>
          {proposalCount === 0 && (
            <div
              style={{ padding: "2rem", textAlign: "center", color: "#666" }}
            >
              No proposals pending review
            </div>
          )}

          {proposals.proposedEpics.length > 0 && (
            <div>
              <h2 style={{ marginBottom: "1rem", color: "#333" }}>
                Proposed Epics
              </h2>
              {proposals.proposedEpics.map((epic) => (
                <div
                  key={epic.id}
                  className="epic"
                  style={{ border: "2px solid #bbbb1b", borderLeft: "4px solid #757500" }}
                >
                  <div className="epic-header">
                    <div>
                      <span className="epic-title">{epic.title}</span>
                      <span className="epic-id">{epic.id}</span>
                      {epic.provenance.branch && (
                        <span style={{ fontSize: "0.75rem", color: "#666", marginLeft: "0.5rem" }}>
                          [{epic.provenance.branch}]
                        </span>
                      )}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        gap: "0.5rem",
                        alignItems: "center",
                      }}
                    >
                      <span
                        className={`status-badge status-${epic.provenance.validationStatus === "valid" ? "planned" : "blocked"}`}
                      >
                        {epic.provenance.validationStatus}
                      </span>
                      {epic.provenance.validationStatus === "valid" && (
                        <button
                          className="action-btn approve-btn"
                          onClick={() => approveEpic(epic.id)}
                          title="Approve and merge into backlog"
                        >
                          ✓ Approve
                        </button>
                      )}
                      <button
                        className="action-btn reject-btn"
                        onClick={() => rejectProposal(epic.id)}
                        title="Reject proposal"
                      >
                        ✕ Reject
                      </button>
                    </div>
                  </div>

                  <div className="epic-description">{epic.description}</div>
                  <div className="epic-owner">
                    Created by: {epic.provenance.createdBy} at{" "}
                    {new Date(epic.provenance.createdAt).toLocaleString()}
                  </div>
                  {epic.provenance.source && (
                    <div
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginTop: "0.5rem",
                      }}
                    >
                      Source: {epic.provenance.source}
                    </div>
                  )}
                  {epic.provenance.validationErrors &&
                    epic.provenance.validationErrors.length > 0 && (
                      <div
                        style={{
                          marginTop: "0.5rem",
                          padding: "0.5rem",
                          background: "#ffebee",
                          borderRadius: "4px",
                        }}
                      >
                        <strong style={{ color: "#d32f2f" }}>
                          Validation Errors:
                        </strong>
                        <ul
                          style={{
                            margin: "0.5rem 0 0 1.5rem",
                            color: "#d32f2f",
                          }}
                        >
                          {epic.provenance.validationErrors.map((err, i) => (
                            <li key={i}>{err}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                </div>
              ))}
            </div>
          )}

          {proposals.proposedTickets.length > 0 && (
            <div
              style={{
                marginTop: proposals.proposedEpics.length > 0 ? "2rem" : "0",
              }}
            >
              <h2 style={{ marginBottom: "1rem", color: "#333" }}>
                Proposed Tickets
              </h2>
              {proposals.proposedTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="ticket"
                  style={{
                    borderLeft: "4px solid #757500",
                    marginBottom: "1rem",
                  }}
                >
                  <div className="ticket-header">
                    <div>
                      <span className="ticket-title">{ticket.title}</span>
                      <span className="ticket-id">{ticket.id}</span>
                      {ticket.provenance.branch && (
                        <span style={{ fontSize: "0.75rem", color: "#666", marginLeft: "0.5rem" }}>
                          [{ticket.provenance.branch}]
                        </span>
                      )}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        gap: "0.5rem",
                        alignItems: "center",
                      }}
                    >
                      <span
                        className={`status-badge status-${ticket.provenance.validationStatus === "valid" ? "todo" : "blocked"}`}
                      >
                        {ticket.provenance.validationStatus}
                      </span>
                      {ticket.provenance.validationStatus === "valid" && (
                        <button
                          className="action-btn approve-btn"
                          onClick={() => approveTicket(ticket.id)}
                          title="Approve and merge into backlog"
                        >
                          ✓ Approve
                        </button>
                      )}
                      <button
                        className="action-btn reject-btn"
                        onClick={() => rejectProposal(ticket.id)}
                        title="Reject proposal"
                      >
                        ✕ Reject
                      </button>
                    </div>
                  </div>

                  <div className="ticket-meta">
                    {ticket.assignee && (
                      <span className="assignee-badge">
                        {ticket.assignee}
                      </span>
                    )}
                    {ticket.priority && (
                      <span
                        className={`priority-badge priority-${ticket.priority}`}
                      >
                        {ticket.priority}
                      </span>
                    )}
                    {ticket.points && <span>{ticket.points} pts</span>}
                    {ticket.targetEpicId && (
                      <span>Target: {ticket.targetEpicId}</span>
                    )}
                  </div>

                  {ticket.description && (
                    <div>
                      <div className="ticket-description">
                        {expandedTickets.has(ticket.id)
                          ? ticket.description
                          : truncateDescription(ticket.description)}
                      </div>
                      {ticket.description.length > 100 && (
                        <button
                          className="expand-btn"
                          onClick={() => toggleTicketDescription(ticket.id)}
                        >
                          {expandedTickets.has(ticket.id) ? '▲ Show less' : '▼ Show more'}
                        </button>
                      )}
                    </div>
                  )}

                  <div
                    style={{
                      fontSize: "0.85rem",
                      color: "#666",
                      marginTop: "0.5rem",
                    }}
                  >
                    Created by: {ticket.provenance.createdBy} at{" "}
                    {new Date(ticket.provenance.createdAt).toLocaleString()}
                  </div>
                  {ticket.provenance.source && (
                    <div
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginTop: "0.25rem",
                      }}
                    >
                      Source: {ticket.provenance.source}
                    </div>
                  )}
                  {ticket.provenance.lastModifiedAt && (
                    <div
                      style={{
                        fontSize: "0.85rem",
                        color: "#ff8c00",
                        marginTop: "0.25rem",
                        fontStyle: "italic",
                      }}
                    >
                      Modified by: {ticket.provenance.lastModifiedBy} at{" "}
                      {new Date(ticket.provenance.lastModifiedAt).toLocaleString()}
                      {ticket.provenance.modificationReason && (
                        <span> - {ticket.provenance.modificationReason}</span>
                      )}
                    </div>
                  )}
                  {ticket.provenance.validationErrors &&
                    ticket.provenance.validationErrors.length > 0 && (
                      <div
                        style={{
                          marginTop: "0.5rem",
                          padding: "0.5rem",
                          background: "#ffebee",
                          borderRadius: "4px",
                        }}
                      >
                        <strong style={{ color: "#d32f2f" }}>
                          Validation Errors:
                        </strong>
                        <ul
                          style={{
                            margin: "0.5rem 0 0 1.5rem",
                            color: "#d32f2f",
                          }}
                        >
                          {ticket.provenance.validationErrors.map((err, i) => (
                            <li key={i}>{err}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Proposals Section */}
      <div style={{ marginTop: "3rem" }}>
      </div>
    </div>
  );
}