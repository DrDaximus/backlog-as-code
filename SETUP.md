
# BAC Setup - AI Assistant Context

This project uses **Backlog as Code (BAC)** for managing the product backlog.

## Quick Reference

### View Backlog
```bash
npx bac list
npx bac list --hide-completed --hide-done  # Show only active work
```

### Propose New Work
```bash
# Propose a new ticket
npx bac propose-ticket <EPIC-ID> "Title" "Description" --assignee="ai" --priority="high"

# Propose a new epic
npx bac propose-epic "Epic Title" "Epic description" --owner="human"
```

### Review & Approve Proposals
```bash
npx bac list-proposals
npx bac approve-ticket TICKET-XXX
npx bac approve-epic EPIC-XXX
npx bac reject TICKET-XXX --reason "Duplicate work"
```

### Update Status
```bash
npx bac update TICKET-XXX done
npx bac update EPIC-XXX active
```

### View AI Tasks
```bash
npx bac ai-execute
```

## CRITICAL: File Modification Rules

⚠️ **NEVER propose direct edits to these files:**
- `backlog.yaml`
- `proposals.yaml`
- `rejected.yaml`

These files have warning headers and are ONLY modified via CLI commands. Always use the appropriate CLI command instead.

## Workflow for AI

1. **Check backlog**: `npx bac list` or `npx bac ai-execute`
2. **Read ticket details** from backlog.yaml to understand requirements
3. **Implement the work**
4. **Update status**: `npx bac update TICKET-XXX done`

When proposing new work:
1. Use `npx bac propose-ticket` or `npx bac propose-epic`
2. Guide the human to review with `npx bac list-proposals`
3. Human approves/rejects the proposal

## File Structure

- `backlog.yaml` - Main backlog (gitignored, AI-readable)
- `proposals.yaml` - Pending proposals awaiting approval
- `rejected.yaml` - Historical record of rejected proposals

## Valid Status Values

**Ticket statuses**: `todo`, `in-progress`, `done`, `blocked`  
**Epic statuses**: `planned`, `active`, `completed`, `archived`  
**Priorities**: `low`, `medium`, `high`, `critical`

## Full Documentation

For complete usage instructions, see:
- `npx bac --help`
- [npm package README](https://www.npmjs.com/package/backlog-as-code)
