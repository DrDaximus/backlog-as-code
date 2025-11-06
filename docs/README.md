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
npm install
```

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

## Future Commands

The modular design allows for easy addition of new commands:

- `bac update` - Update ticket status or fields
- `bac propose` - Suggest new tickets based on patterns
- `bac sync` - Sync with external project management tools

## Development

Run the CLI in development mode:

```bash
npm start list
```

## License

MIT
