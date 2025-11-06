# Backlog as Code (BAC)

## Overview

BAC (Backlog as Code) is a TypeScript CLI tool that enables teams to manage product backlogs using version-controlled YAML files. The tool provides a type-safe, code-first approach to backlog management, allowing epics and tickets to be defined in simple YAML format and validated against strict schemas. This enables backlog changes to be tracked through git, reviewed through pull requests, and maintained alongside the codebase.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### CLI Framework
- **Technology**: Commander.js for command-line interface
- **Rationale**: Provides robust argument parsing, command structure, and help text generation out of the box
- **Entry Point**: `src/index.ts` serves as both the CLI entry point (with shebang) and the bin executable

### Data Validation Layer
- **Technology**: Zod for schema validation
- **Schema Definition**: Centralized in `src/schema.ts` with three core types:
  - `TicketSchema`: Individual work items with status, priority, assignee
  - `EpicSchema`: Groups of related tickets with ownership
  - `BacklogSchema`: Root container for entire backlog structure
- **Rationale**: Zod provides runtime type validation with TypeScript inference, ensuring YAML data integrity and catching errors early
- **Type Safety**: Schemas export TypeScript types (`Ticket`, `Epic`, `Backlog`) for compile-time safety throughout the application

### Data Parsing
- **Technology**: YAML parser (`yaml` package)
- **Parser Module**: `src/parser.ts` - `BacklogParser` class handles:
  - File system operations
  - YAML parsing
  - Schema validation with formatted error messages
  - Path resolution
- **Error Handling**: Multi-layered approach catching file not found, YAML syntax errors, and validation errors separately

### Output Formatting
- **Technology**: Chalk for terminal styling
- **Approach**: Status-based color coding for visual hierarchy
  - Different colors for epic vs ticket statuses
  - Bold text for headers and titles
  - Gray text for secondary information
- **Rationale**: Improves CLI usability and scannability of backlog information

### Project Structure
```
src/
├── index.ts              # CLI commands and presentation logic
├── parser.ts             # File loading and YAML parsing
├── schema.ts             # Type definitions and validation rules
├── proposal-generator.ts # AI proposal generation (future feature)
└── proposal-schema.ts    # Proposal validation schemas

app/
├── page.tsx              # Main React UI component (client-side)
├── layout.tsx            # Next.js app layout
├── globals.css           # Global styles
└── api/
    ├── backlog/route.ts  # GET endpoint for loading backlog
    └── update/route.ts   # POST endpoint for updating statuses

bin/
└── bac.js                # Executable entry point for CLI
```

**Design Pattern**: Clear separation of concerns
- Schema layer defines data structure
- Parser layer handles I/O and validation
- Index layer handles user interaction and formatting

### Build Configuration
- **TypeScript**: ES2020 target with CommonJS modules
- **Strict Mode**: Enabled for maximum type safety
- **Output**: Configured for `dist/` directory (though runtime uses ts-node)
- **Execution**: Uses ts-node for direct TypeScript execution without compilation step

## External Dependencies

### Runtime Dependencies
- **next** (v16.0.1): React framework for server-side rendering and routing
- **react** (v19.2.0): UI library for building interactive components
- **react-dom** (v19.2.0): React rendering for web browsers
- **commander** (v11.1.0): CLI framework for building the command-line interface
- **chalk** (v4.1.2): Terminal string styling for colored output (Note: v4 for CommonJS compatibility)
- **yaml** (v2.8.1): YAML parsing and stringification
- **zod** (v3.25.76): Schema declaration and validation library

### Development Dependencies
- **typescript** (v5.9.3): TypeScript compiler and type system
- **ts-node** (v10.9.2): TypeScript execution environment for Node.js
- **@types/node** (v20.19.24): TypeScript type definitions for Node.js APIs

### File System Dependencies
- **Backlog File**: Expects `backlog.yaml` in current directory (configurable via `--file` flag)
- **No Database**: Uses file-based storage exclusively
- **No External Services**: Fully offline tool with no API integrations or cloud dependencies

## Web UI Architecture

### Next.js Application
- **Framework**: Next.js 16 with React 19 and TypeScript
- **Structure**: App Router with API routes for server-side operations
- **Port Configuration**: Runs on port 5000, bound to 0.0.0.0 for Replit compatibility

### API Architecture
- **GET /api/backlog**: Server-side endpoint that uses BacklogParser to load and return backlog data
- **POST /api/update**: Server-side endpoint to update epic/ticket statuses with Zod validation
- **Validation**: All status updates are validated against Zod schemas before writing to YAML
- **Error Handling**: Returns appropriate HTTP status codes (400 for validation errors, 404 for not found, 500 for server errors)

### Client-Side Architecture
- **Polling**: UI refreshes every 2 seconds to sync with CLI changes
- **Loading Strategy**: Uses ref-based flag (isInitialLoad) to show loading spinner only on first load, preventing flicker during polling
- **Optimistic Updates**: UI updates immediately when user clicks status buttons, with rollback on error
- **Type Safety**: All status updates use typed unions (EpicStatus | TicketStatus) to prevent invalid values

### Server/Client Separation
- **BacklogParser**: Used only on server side (Node.js fs module)
- **Client Components**: Fetch data via API endpoints, no direct file system access
- **Shared Types**: Zod schemas export TypeScript types used by both client and server

## Recent Changes

### 2025-11-06: Web UI Implementation
- Created Next.js web application with interactive backlog viewer
- Implemented server-side API routes for loading and updating backlog
- Added real-time polling to sync UI with CLI changes
- Fixed loading flicker issue using ref-based initial load tracking
- Added comprehensive type safety and validation for status updates
- Configured Next.js to bind to 0.0.0.0:5000 for Replit webview compatibility

### 2025-11-06: Initial CLI Implementation
- Created modular TypeScript CLI structure with schema, parser, and CLI layers
- Implemented `list` command to display all epics and tickets with formatted output
- Added comprehensive error handling for file reading, YAML parsing, and schema validation
- Included sample `backlog.yaml` with 3 epics and 7 tickets demonstrating all features
- Fixed shebang positioning in bin/bac.js to enable proper executable execution

## Future Enhancements

Based on architect review, consider:
1. **Async File Operations**: Convert to async fs APIs for better performance with larger backlogs
2. **Compilation Target**: Build to `dist/` for npm package publishing
3. **Unit Tests**: Add test coverage for validation and error handling paths
4. **Additional Commands**: 
   - `update` - Modify ticket status or fields
   - `propose` - Suggest new tickets based on patterns
   - `sync` - Integrate with external tools
