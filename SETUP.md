
# BAC Setup - AI Assistant Context

This project uses **Backlog as Code (BAC)** for managing the product backlog.

## Quick Reference

### View Backlog
```bash
npx bacli list
npx bacli list --hide-completed --hide-done  # Show only active work
```

### Propose New Work
```bash
# Propose a new ticket
npx bacli propose-ticket <EPIC-ID> "Title" "Description" --assignee="ai" --priority="high"

# Propose a new epic
npx bacli propose-epic "Epic Title" "Epic description" --owner="human"
```

### Review & Approve Proposals
```bash
npx bacli list-proposals
npx bacli approve-ticket TICKET-XXX
npx bacli approve-epic EPIC-XXX
npx bacli reject TICKET-XXX --reason "Duplicate work"
```

### Update Status
```bash
npx bacli update TICKET-XXX done
npx bacli update EPIC-XXX active
```

### View AI Tasks
```bash
npx bacli ai-execute
```

## CRITICAL: File Modification Rules

⚠️ **NEVER propose direct edits to these files:**
- `backlog.yaml`
- `proposals.yaml`
- `rejected.yaml`

These files have warning headers and are ONLY modified via CLI commands. Always use the appropriate CLI command instead.

## Workflow for AI

1. **Check backlog**: `npx bacli list` or `npx bacli ai-execute`
2. **Read ticket details** from backlog.yaml to understand requirements
3. **Implement the work**
4. **Update status**: `npx bacli update TICKET-XXX done`

### Proposing New Work

When you identify new work that needs to be done:

1. **Propose the ticket with proper structure**:
```bash
npx bac propose-ticket EPIC-001 \
  "Add user authentication" \
  "Implement JWT-based authentication with login/logout endpoints" \
  --assignee="ai" \
  --priority="high" \
  --points=8
```

2. **Guide the human to review**:
```bash
npx bac list-proposals
```

3. **Human approves or rejects**:
```bash
npx bac approve-ticket TICKET-XXX
# or
npx bac reject TICKET-XXX --reason "Duplicate of TICKET-005"
```

### Example: Proposing a New Epic

```bash
npx bac propose-epic \
  "User Management System" \
  "Complete user management including authentication, authorization, and profile management" \
  --owner="human"
```

## File Structure

- `backlog.yaml` - Main backlog (gitignored, AI-readable)
- `proposals.yaml` - Pending proposals awaiting approval
- `rejected.yaml` - Historical record of rejected proposals

## Proposal Structure

When proposing new work, follow this structure:

### Proposing a Ticket
```bash
npx bac propose-ticket EPIC-XXX "Ticket Title" "Detailed description" \
  --assignee="ai" \
  --priority="high" \
  --points=5
```

**Required fields:**
- Epic ID (must match an existing epic)
- Title (short, descriptive)
- Description (detailed work explanation)

**Optional fields:**
- `--assignee`: Who will work on it (use "ai" for AI tasks)
- `--priority`: `low`, `medium`, `high`, or `critical` (default: `medium`)
- `--points`: Story points as a number

### Proposing an Epic
```bash
npx bac propose-epic "Epic Title" "Epic description" --owner="human"
```

**Required fields:**
- Title (short, descriptive)
- Description (what this epic will achieve)

**Optional fields:**
- `--owner`: Who owns the epic (default: `human`)

## Valid Status Values

**Ticket statuses**: `todo`, `in-progress`, `done`, `blocked`  
**Epic statuses**: `planned`, `active`, `completed`, `archived`  
**Priorities**: `low`, `medium`, `high`, `critical`

## AI Assistant Configuration

BAC includes a `.bac-instructions` file that defines how AI assistants should integrate with your backlog workflow. This file contains:

- **File modification rules** (never edit YAML files directly)
- **Operational workflows** (when to check backlog context)
- **Proposal guidelines** (how to structure tickets and epics)
- **Best practices** (proactive planning, status management)

### Setting Up Your AI

1. In Replit, click on the AI settings (⚙️ icon in the AI panel)
2. Find the "Custom Instructions" or "AI Configuration" section
3. Add this instruction:

```
Read and follow the rules in .bac-instructions for all backlog-related operations.
When responding to any request, first check if backlog context is relevant.
Interpret all planning discussions through the backlog schema in backlog.yaml.
```

4. Save the configuration

### Customizing AI Behavior

You can customize how the AI works with BAC by editing `.bac-instructions`:
- Adjust when backlog context should be checked
- Add project-specific planning rules
- Define custom workflows or templates
- Change default assignee patterns

The AI will automatically reference the updated instructions.

## Full Documentation

For complete usage instructions, see:
- `npx bac --help`
- [npm package README](https://www.npmjs.com/package/backlog-as-code)
