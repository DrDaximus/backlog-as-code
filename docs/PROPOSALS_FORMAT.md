
# Proposals Format

The `proposals.yaml` file serves as a staging area for new epics and tickets before they're approved and merged into `backlog.yaml`.

## Purpose

- **Validation Buffer**: Allows AI/human to draft items that are validated before merging
- **Review Queue**: Provides a space for humans to review AI-generated proposals
- **Auditability**: Tracks who created what, when, and whether it passed validation

## File Structure

```yaml
version: "0.1"
lastUpdated: "2025-01-15T12:34:56Z"

proposedEpics:
  - id: "EPIC-004"
    title: "New Epic Title"
    status: "planned"
    description: "What this epic will achieve"
    owner: "human"
    tickets: []
    provenance:
      createdBy: "ai"
      createdAt: "2025-01-15T12:30:00Z"
      source: "chat-session-123"
      validationStatus: "valid"

proposedTickets:
  - id: "TICKET-010"
    title: "New Ticket Title"
    status: "todo"
    description: "What this ticket will do"
    assignee: "ai"
    priority: "high"
    points: 3
    targetEpicId: "EPIC-001"
    provenance:
      createdBy: "ai"
      createdAt: "2025-01-15T12:35:00Z"
      source: "chat-session-123"
      validationStatus: "valid"
```

## Provenance Fields

- **createdBy**: Either "ai" or "human"
- **createdAt**: ISO 8601 timestamp
- **source**: Optional context (chat session ID, commit hash, etc.)
- **validationStatus**: "valid", "invalid", or "pending"
- **validationErrors**: Array of error messages (if invalid)
- **lastModifiedAt**: ISO 8601 timestamp (optional, tracks when proposal was edited)
- **lastModifiedBy**: Either "ai" or "human" (optional, who made the modification)
- **modificationReason**: String explaining why the proposal was modified (optional)

## Workflow

1. **Draft**: AI or human creates proposal in `proposals.yaml`
2. **Validate**: Schema validation runs automatically
3. **Review**: Human reviews proposals (future CLI command)
4. **Approve**: Proposal is merged into `backlog.yaml`
5. **Archive**: Proposal is removed from `proposals.yaml`

## Validation

All proposals must pass the same Zod validation as regular backlog items. Invalid proposals are marked with `validationStatus: "invalid"` and include error details.
