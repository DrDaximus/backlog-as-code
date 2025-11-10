# BAC User Guide

Welcome to **Backlog as Code (BAC)** - a CLI tool for managing your product backlog using version-controlled YAML files.

## Table of Contents

- [Getting Started](#getting-started)
- [Commands](#commands)
- [Git Integration](#git-integration)
- [Backlog File Structure](#backlog-file-structure)
- [Workflows](#workflows)
- [Tips & Best Practices](#tips--best-practices)

## Getting Started

### Prerequisites

- Node.js installed on your system
- A `backlog.yaml` file in your project directory

### Installation

No installation required! Just run commands using `npx`:

```bash
npx bac <command>
```

Or use the npm script:

```bash
npm start <command>
```

## Multi-Branch Workflow

BAC now supports a **master backlog** that tracks work across all branches:

- Your branch-specific `backlog.yaml` stays gitignored (won't cause merge conflicts)
- A master backlog at `~/.bac/master-backlog.yaml` aggregates all branch work
- Use `sync` to push your current branch state to the master
- Use `list --all-branches` to see work across all branches

### Typical Workflow

```bash
# On feature branch: work on tickets, update backlog
npx bac update TICKET-001 done

# Sync your branch work to master backlog
npx bac sync

# Switch to another branch
git checkout main

# View all work across branches
npx bac list --all-branches

# View just this branch
npx bac list
```

## Commands

### `list` - View Your Backlog

Displays all epics and tickets in a formatted, color-coded view.

**Usage:**
```bash
npx bac list
```

**With custom file:**
```bash
npx bac list --file path/to/backlog.yaml
```

**Filter options:**
```bash
# Hide completed epics
npx bac list --hide-completed

# Hide done tickets
npx bac list --hide-done

# Show only active work (combine both filters)
npx bac list --hide-completed --hide-done

# Show master backlog with all branches
npx bac list --all-branches

# Show only items from current git branch
npx bac list --current-branch

# Combine branch filter with other filters
npx bac list --current-branch --hide-completed --hide-done
```

**Output includes:**
- Epic titles, IDs, and status badges
- Owner information
- Nested tickets with status, priority, and story points
- Assignee details
- Summary statistics (updated based on active filters)

### `propose-ticket` - Propose a New Ticket

Propose a new ticket for review before adding it to the backlog.

**Usage:**
```bash
npx bac propose-ticket <EPIC-ID> <title> <description>
```

**Examples:**
```bash
# Propose a ticket for an existing epic
npx bac propose-ticket EPIC-005 "Build static landing page" "Create a simple static landing page explaining BAC, its benefits, and how to get started. Deploy on Replit Static Deployments." --assignee="human" --priority="low" --points=3 --created-by="human"

# Propose a ticket without an epic (will go to unassigned tickets)
npx bac propose-ticket none "Setup CI/CD pipeline" "Configure automated testing and deployment" --assignee="ai" --priority="high"
```

**Options:**
- `-a, --assignee <name>`: Assignee name (e.g., "ai" or "human")
- `-p, --priority <level>`: Priority level (low, medium, high, critical)
- `--points <number>`: Story points
- `-s, --source <context>`: Source context (e.g., chat session, commit hash)
- `--created-by <who>`: Creator - "ai" or "human" (default: "ai")

**Note:** Use "none" as the epic ID if you want the ticket to be unassigned initially.

### `propose-epic` - Propose a New Epic

Propose a new epic for review before adding it to the backlog.

**Usage:**
```bash
npx bac propose-epic <title> <description>
```

**Examples:**
```bash
# Propose a new epic
npx bac propose-epic "Public Release Readiness" "Prepare the project for public release with documentation and examples" --owner="human" --created-by="human"
```

**Options:**
- `-o, --owner <name>`: Owner name
- `-s, --source <context>`: Source context
- `--created-by <who>`: Creator - "ai" or "human" (default: "ai")

### `list-proposals` - View Proposed Items

View all proposed epics and tickets that are pending approval.

**Usage:**
```bash
npx bac list-proposals
```

### `approve-ticket` - Approve a Proposed Ticket

Approve a proposed ticket and merge it into the backlog.

**Usage:**
```bash
npx bac approve-ticket <TICKET-ID>
```

### `approve-epic` - Approve a Proposed Epic

Approve a proposed epic and merge it into the backlog.

**Usage:**
```bash
npx bac approve-epic <EPIC-ID>
```

### `reject` - Reject a Proposal

Reject a proposed epic or ticket and move it to the rejected proposals file for reference.

**Usage:**
```bash
npx bac reject <ID>
```

**Examples:**
```bash
# Reject a proposed epic
npx bac reject EPIC-007

# Reject with a reason
npx bac reject TICKET-042 --reason "Duplicate of TICKET-039"

# Reject as AI
npx bac reject EPIC-008 --rejected-by ai --reason "Out of scope for current iteration"
```

**Options:**
- `-r, --reason <text>`: Reason for rejection
- `--rejected-by <who>`: Who rejected it - "ai" or "human" (default: "human")

**Note:** Rejected proposals are saved to `rejected.yaml` for future reference, preserving all original context and provenance information.

### `list-rejected` - View Rejected Proposals

View all previously rejected epics and tickets with their rejection reasons and original context.

**Usage:**
```bash
npx bac list-rejected
```

**With custom file:**
```bash
npx bac list-rejected --file path/to/rejected.yaml
```

**Output includes:**
- Rejected epic and ticket titles with IDs
- Who rejected them and when
- Rejection reasons (if provided)
- Original descriptions and metadata
- Branch information
- Original creation provenance (who created, when, source)
- Target epic ID for rejected tickets

This helps maintain a historical record of why certain proposals were not accepted, which can be valuable for future planning and avoiding duplicate proposals.

### `sync-git` - Sync Git Exclusions

Synchronizes `.bacignore` patterns to your local git exclude file, keeping backlog files out of version control while allowing AI to read them.

**Usage:**
```bash
npx bac sync-git
```

**What it does:**
- Reads patterns from `.bacignore` file
- Writes them to `.git/info/exclude` (local git ignore)
- Keeps backlog files readable by AI Assistant
- Prevents merge conflicts from backlog changes

**When to run:**
- After cloning the repository for the first time
- After updating `.bacignore` patterns
- When setting up BAC in a new environment

**Why use `.bacignore` instead of `.gitignore`?**
- Files in `.gitignore` are hidden from Replit's AI Assistant
- Backlog files need to be readable by AI for intelligent assistance
- `.bacignore` excludes files from git via `.git/info/exclude` instead
- This keeps your backlog local while maintaining AI context

**Example `.bacignore`:**
```
# BAC-specific ignore patterns
backlog.yaml
proposals.yaml
rejected.yaml
```

### `update` - Change Status

Updates the status of any ticket or epic.

**Usage:**
```bash
npx bac update <TICKET-ID> <new-status>
```

**Examples:**
```bash
# Mark a ticket as in-progress
npx bac update TICKET-003 in-progress

# Mark an epic as completed
npx bac update EPIC-001 completed

# Mark a ticket as done
npx bac update TICKET-005 done
```

**Valid Ticket Statuses:**
- `todo` - Not started
- `in-progress` - Currently being worked on
- `done` - Completed
- `blocked` - Waiting on dependencies

**Valid Epic Statuses:**
- `planned` - Not started
- `active` - Currently in progress
- `completed` - Finished
- `archived` - Archived for reference

### `ai-execute` - AI Task List

Shows all tickets assigned to "ai" with status "todo" - ready for AI execution.

**Usage:**
```bash
npx bac ai-execute
```

**Dry run mode (preview only):**
```bash
npx bac ai-execute --dry-run
```

**Output includes:**
- All AI-assigned tickets ready to work on
- Epic context for each ticket
- Priority levels
- Descriptions and next steps

## Git Integration

BAC uses a custom `.bacignore` file to keep backlog files out of version control while allowing AI to read them.

**Why not use `.gitignore`?**
- Files in `.gitignore` are hidden from Replit's AI Assistant
- Backlog files need to be readable by AI for intelligent assistance
- `.bacignore` excludes files from git via `.git/info/exclude` instead

**Setup:**
```bash
npx bac sync-git
```

This syncs `.bacignore` patterns to your local git exclude file. Run this once after cloning or when updating `.bacignore`.

## Backlog File Structure

Your `backlog.yaml` file should follow this format:

```yaml
name: "Your Project Name"
version: "1.0"
epics:
  - id: "EPIC-001"
    title: "Epic Title"
    status: "active"
    description: "What this epic achieves"
    owner: "human"
    tickets:
      - id: "TICKET-001"
        title: "Ticket Title"
        status: "todo"
        assignee: "ai"
        priority: "high"
        points: 5
        description: "Detailed description of the work"
```

### Field Reference

**Epic Fields:**
- `id` (required): Unique identifier (e.g., EPIC-001)
- `title` (required): Short, descriptive name
- `status` (required): planned | active | completed | archived
- `description` (optional): Detailed explanation
- `owner` (optional): Who owns this epic
- `tickets` (optional): Array of nested tickets

**Ticket Fields:**
- `id` (required): Unique identifier (e.g., TICKET-001)
- `title` (required): Short, descriptive name
- `status` (required): todo | in-progress | done | blocked
- `description` (optional): Detailed work description
- `assignee` (optional): Who's working on it (use "ai" for AI tasks)
- `priority` (optional): low | medium | high | critical
- `points` (optional): Story points (number)

## Workflows

### Human-AI Collaboration

1. **Planning Phase:**
   - Review backlog: `npx bac list`
   - Identify work to assign to AI
   - Set assignee to "ai" in backlog.yaml

2. **AI Execution:**
   - AI checks tasks: `npx bac ai-execute`
   - AI implements the work
   - AI updates status: `npx bac update TICKET-XXX done`

3. **Human Review:**
   - Review completed work
   - Update epic statuses as needed
   - Plan next iteration

### Proposal Review Workflow

1. **Proposal Creation:**
   - Propose new work: `npx bac propose-ticket EPIC-001 "Feature title" "Description"`
   - Or propose epic: `npx bac propose-epic "Epic title" "Description"`

2. **Review Proposals:**
   - View pending proposals: `npx bac list-proposals`
   - Review details, provenance, and context

3. **Decision:**
   - Approve: `npx bac approve-ticket TICKET-XXX` or `npx bac approve-epic EPIC-XXX`
   - Reject: `npx bac reject TICKET-XXX --reason "Duplicate work"`

4. **Historical Reference:**
   - Review rejected items: `npx bac list-rejected`
   - Learn from past decisions
   - Avoid duplicate proposals

### Dogfooding Pattern

Use BAC to manage its own development:

1. Create tickets for new features
2. Assign to "human" or "ai"
3. Update statuses as work progresses
4. Track progress with `list` command

## Tips & Best Practices

### Organize Your Backlog

- **Keep epics focused:** Each epic should represent a cohesive theme
- **Use descriptive IDs:** Follow patterns like EPIC-001, TICKET-001
- **Set priorities:** Use the priority field to guide execution order
- **Add story points:** Helps estimate effort and track velocity

### Version Control

Since your backlog is code:
- Commit backlog.yaml to git
- Review backlog changes in pull requests
- Track backlog evolution over time
- Branch for experimental planning

### AI Assignment

- Use `assignee: ai` for tasks suitable for AI execution
- Set status to `todo` to make them appear in `ai-execute`
- Provide detailed descriptions for better AI context
- Review AI-completed work before marking epics as done

### Status Management

- Update statuses frequently to keep backlog current
- Use `blocked` status when tickets have dependencies
- Archive completed epics to reduce clutter
- Mark tickets `in-progress` to show active work

### Filtering Views

- Use `--hide-completed` during sprint planning to focus on upcoming work
- Use `--hide-done` to see only pending and in-progress tickets
- Combine both filters for a clean view of active work items
- Run without filters occasionally to review completed work

## Common Patterns

### Weekly Planning
```bash
# Review only active work
npx bac list --hide-completed --hide-done

# Review the full backlog (including completed items)
npx bac list

# Check AI's task list
npx bac ai-execute

# Update priorities in backlog.yaml
# Assign new work to human/ai
```

### Feature Development
```bash
# Mark epic as active
npx bac update EPIC-002 active

# Mark ticket as in-progress
npx bac update TICKET-005 in-progress

# Complete the work...

# Mark as done
npx bac update TICKET-005 done
```

### Retrospective
```bash
# Review completed work
npx bac list

# Archive old epics in backlog.yaml
# Plan next sprint's tickets
```

## Troubleshooting

**File not found error:**
- Ensure `backlog.yaml` exists in current directory
- Or use `--file` flag to specify path

**Validation errors:**
- Check status values match allowed values
- Ensure all required fields are present
- Verify YAML syntax is correct

**ID not found:**
- Double-check the ticket/epic ID
- IDs are case-sensitive
- Check backlog.yaml for the correct ID

## Getting Help

Run any command with `--help`:
```bash
npx bac --help
npx bac list --help
npx bac update --help
```

---

**Happy planning! 🚀**