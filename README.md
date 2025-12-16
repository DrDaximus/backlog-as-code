
# bacli

A TypeScript CLI tool for managing product backlogs directly in code using YAML files.

**Backlog as Code** (BAC) allows you to version-control your product backlog alongside your code, making it easy to track changes, collaborate with your team, and maintain a single source of truth for your project planning.

## Installation

```bash
npm install -g bacli
```

Or use with npx (no installation required):

```bash
npx bacli <command>
```

## Quick Start

Initialize a new backlog in your current directory:

```bash
npx bacli init
```

This creates a `backlog.yaml` file that you can start using.

## Common Commands

```bash
# View your backlog
npx bacli list

# Filter completed work
npx bacli list --hide-completed --hide-done

# Propose new work
npx bacli propose-ticket EPIC-001 "Feature title" "Description"

# Review and approve proposals
npx bacli list-proposals
npx bacli approve-ticket TICKET-XXX

# Update status
npx bacli update TICKET-001 done
```

## AI Integration

BAC is designed for human-AI collaboration. Configure your AI assistant with the instructions in [SETUP.md](./SETUP.md) to enable intelligent backlog management.

Key features:
- **Proposal workflow**: AI suggests work, humans approve
- **Schema validation**: Ensures backlog integrity
- **Provenance tracking**: Know who created what and when
- **Git integration**: Keep backlog files readable by AI while excluded from version control

## Documentation

- **[Setup Guide](./SETUP.md)** - Configure AI assistant integration
- **[User Guide](./docs/USER_GUIDE.md)** - Complete command reference and workflows
- **[Detailed Documentation](./docs/README.md)** - Architecture and best practices

## Backlog File Format

```yaml
name: "Your Project Name"
version: "1.0"
epics:
  - id: "EPIC-001"
    title: "Epic Title"
    status: "active"
    owner: "Owner Name"
    tickets:
      - id: "TICKET-001"
        title: "Ticket Title"
        status: "todo"
        assignee: "Assignee Name"
        priority: "high"
        points: 5
```

## Features

- 📝 YAML-based backlog management
- ✅ Type-safe validation with Zod schemas
- 🤖 AI-friendly proposal workflow
- 🔄 Git integration without cluttering version control
- 📊 Status filtering and visualization
- 🔍 Provenance tracking for all changes

## License

MIT

## Contributing

Issues and pull requests welcome at [github.com/drdaximus/backlog-as-code](https://github.com/drdaximus/backlog-as-code)
