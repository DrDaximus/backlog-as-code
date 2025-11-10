# Backlog as Code (BAC)

A TypeScript CLI tool for managing product backlogs directly in code using YAML files.

## Overview

BAC allows you to version-control your product backlog alongside your code, making it easy to track changes, collaborate with your team, and maintain a single source of truth for your project planning.

## Features

- **YAML-based backlog management**: Define epics and tickets in a simple, readable format
- **Type-safe validation**: Uses Zod schemas to ensure your backlog structure is always valid
- **CLI interface**: Easy-to-use command-line tools for viewing and managing your backlog
- **Modular design**: Built to be extended with additional commands

## Installation

```bash
npm install -g backlog-as-code
```

Or use with npx (no installation required):

```bash
npx backlog-as-code <command>
```

## Quick Start

### Initialize a new backlog

Create a new backlog in your current directory:

```bash
npx bac init
```

This creates an empty `backlog.yaml` file that you can start using.

## Usage

### List all epics and tickets

```bash
npm run list
```

Or using ts-node directly:

```bash
npx ts-node src/index.ts list
```

Or using the `bac` command:

```bash
npx bac list
```

### Specify a custom backlog file

```bash
npx ts-node src/index.ts list --file path/to/your/backlog.yaml
```

### Reject proposals

Reject proposed epics or tickets:
```bash
npx bac reject EPIC-007 --reason "Out of scope"
```

### View rejected proposals

See all rejected proposals with their reasons:
```bash
npx bac list-rejected
```

### Sync git exclusions

Set up `.bacignore` patterns in your local git exclude file:
```bash
npx bac sync-git
```

This is a one-time setup step that makes git ignore your backlog files locally while keeping them readable by AI.

### Filter the backlog view

Hide completed epics:
```bash
npx bac list --hide-completed
```

Hide done tickets:
```bash
npx bac list --hide-done
```

Combine filters to show only active work:
```bash
npx bac list --hide-completed --hide-done
```

## Backlog File Format

Your `backlog.yaml` file should follow this structure:

```yaml
name: "Your Project Name"
version: "1.0"
epics:
  - id: "EPIC-001"
    title: "Epic Title"
    status: "active"  # planned, active, completed, archived
    description: "Epic description"
    owner: "Owner Name"
    tickets:
      - id: "TICKET-001"
        title: "Ticket Title"
        status: "todo"  # todo, in-progress, done, blocked
        assignee: "Assignee Name"
        priority: "high"  # low, medium, high, critical
        points: 5
        description: "Optional ticket description"
```

## Project Structure

```
backlog-as-code/
├── src/
│   ├── index.ts       # CLI entry point with commander
│   ├── parser.ts      # YAML parsing and file reading
│   └── schema.ts      # Zod schemas for validation
├── backlog.yaml       # Your backlog file
├── proposals.yaml     # Pending epic and ticket proposals
├── rejected.yaml      # Rejected proposals with reasons
├── .bacignore         # Git exclusion patterns for backlog files
├── package.json
├── tsconfig.json
└── README.md
```

## Validation

The CLI automatically validates your backlog file against predefined schemas:

- **Epic statuses**: `planned`, `active`, `completed`, `archived`
- **Ticket statuses**: `todo`, `in-progress`, `done`, `blocked`
- **Priorities**: `low`, `medium`, `high`, `critical`

If validation fails, you'll receive clear error messages indicating what needs to be fixed.

## Git Integration

BAC uses a custom `.bacignore` file to keep backlog files out of version control while allowing AI to read them.

### Why not use `.gitignore`?
- Files in `.gitignore` are hidden from Replit's AI Assistant
- Backlog files need to be readable by AI for intelligent assistance
- `.bacignore` excludes files from git via `.git/info/exclude` instead

### Setup
Run this command once after cloning or when updating `.bacignore`:
```bash
npx bac sync-git
```

This syncs your `.bacignore` patterns to `.git/info/exclude`, keeping backlog files local without affecting `.gitignore`.

## Available Commands

The modular design supports various workflow commands:

- `bac list` - View backlog with filtering options (`--hide-completed`, `--hide-done`, `--current-branch`)
- `bac propose-epic` - Propose a new epic for review
- `bac propose-ticket` - Propose a new ticket for review
- `bac list-proposals` - View all pending proposals
- `bac approve-epic` - Approve a proposed epic
- `bac approve-ticket` - Approve a proposed ticket
- `bac reject` - Reject a proposal with optional reason
- `bac list-rejected` - View all rejected proposals
- `bac update` - Update ticket or epic status
- `bac ai-execute` - View AI-assigned tasks
- `bac sync` - Sync branch backlog to master backlog

## AI Integration

To get the most out of BAC when working with AI assistants (like Replit's AI), add these custom instructions to your AI configuration:

```
## CRITICAL: File Modification Rules
⚠️  NEVER propose direct edits to these files:
- backlog.yaml
- proposals.yaml
- rejected.yaml

These files have warning headers and are ONLY modified via CLI commands:
- Use 'npx bac propose-ticket' to suggest new work
- Use 'npx bac propose-epic' to suggest new epics
- Use 'npx bac update' to change statuses
- Use 'npx bac approve-ticket' or 'npx bac approve-epic' to merge proposals
- Use 'npx bac reject' to reject proposals
- Guide users to use CLI commands for all backlog modifications

If you propose edits to these files, they will fail due to the warning headers.
```

This ensures the AI:
- Uses proper validation and provenance tracking
- Maintains data integrity through CLI commands
- Follows the proposal workflow instead of direct edits

## Development

Run the CLI in development mode:

```bash
npm start list
```

## License

MIT
