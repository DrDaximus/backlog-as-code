#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { BacklogParser } from './parser';
import { ProposalGenerator } from './proposal-generator';
import type { Epic, Ticket } from './schema';

const program = new Command();

program
  .name('bac')
  .description('Backlog as Code - Manage your product backlog in YAML')
  .version('1.0.0');

program
  .command('list')
  .description('List all epics and tickets from the backlog')
  .option('-f, --file <path>', 'Path to backlog YAML file', 'backlog.yaml')
  .action(async (options) => {
    try {
      const backlog = await BacklogParser.loadBacklog(options.file);
      
      console.log(chalk.bold.cyan(`\n📋 ${backlog.name}`));
      console.log(chalk.gray(`Version: ${backlog.version}\n`));
      
      if (backlog.epics.length === 0) {
        console.log(chalk.yellow('No epics found in backlog.'));
        return;
      }

      backlog.epics.forEach((epic: Epic, index: number) => {
        const statusColor = getStatusColor(epic.status);
        const statusBadge = chalk[statusColor](` ${epic.status.toUpperCase()} `);
        
        console.log(chalk.bold(`${index + 1}. Epic: ${epic.title}`));
        console.log(`   ID: ${chalk.cyan(epic.id)} ${statusBadge}`);
        
        if (epic.description) {
          console.log(`   ${chalk.gray(epic.description)}`);
        }
        
        if (epic.owner) {
          console.log(`   Owner: ${chalk.blue(epic.owner)}`);
        }

        if (epic.tickets && epic.tickets.length > 0) {
          console.log(chalk.gray(`   Tickets (${epic.tickets.length}):`));
          epic.tickets.forEach((ticket: Ticket, ticketIndex: number) => {
            const ticketStatusColor = getTicketStatusColor(ticket.status);
            const ticketBadge = chalk[ticketStatusColor](` ${ticket.status} `);
            const priorityBadge = ticket.priority 
              ? chalk.gray(` [${ticket.priority}]`) 
              : '';
            const points = ticket.points ? chalk.gray(` (${ticket.points}pts)`) : '';
            
            console.log(`     ${ticketIndex + 1}. ${ticket.title} ${ticketBadge}${priorityBadge}${points}`);
            console.log(`        ID: ${chalk.cyan(ticket.id)}`);
            
            if (ticket.assignee) {
              console.log(`        Assignee: ${chalk.blue(ticket.assignee)}`);
            }
          });
        } else {
          console.log(chalk.gray('   No tickets'));
        }
        
        console.log('');
      });

      const totalTickets = backlog.epics.reduce((sum, epic) => sum + (epic.tickets?.length || 0), 0);
      console.log(chalk.bold.green(`✓ Total: ${backlog.epics.length} epics, ${totalTickets} tickets\n`));
      
    } catch (error) {
      console.error(chalk.bold.red('\n✗ Error loading backlog:'));
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
      process.exit(1);
    }
  });

program
  .command('ai-execute')
  .description('Execute tickets assigned to AI')
  .option('-f, --file <path>', 'Path to backlog YAML file', 'backlog.yaml')
  .option('-d, --dry-run', 'Show what would be executed without making changes')
  .action(async (options) => {
    try {
      const backlog = await BacklogParser.loadBacklog(options.file);
      
      const aiTickets: Array<{ epic: Epic; ticket: Ticket }> = [];
      
      // Find all tickets assigned to 'ai' with status 'todo'
      backlog.epics.forEach((epic: Epic) => {
        epic.tickets?.forEach((ticket: Ticket) => {
          if (ticket.assignee === 'ai' && ticket.status === 'todo') {
            aiTickets.push({ epic, ticket });
          }
        });
      });
      
      if (aiTickets.length === 0) {
        console.log(chalk.yellow('\n📋 No AI tickets found with status "todo"\n'));
        return;
      }
      
      console.log(chalk.bold.cyan(`\n🤖 Found ${aiTickets.length} AI ticket(s) to execute:\n`));
      
      aiTickets.forEach(({ epic, ticket }, index) => {
        console.log(`${index + 1}. ${chalk.bold(ticket.title)}`);
        console.log(`   ID: ${chalk.cyan(ticket.id)}`);
        console.log(`   Epic: ${epic.title}`);
        console.log(`   Priority: ${chalk.yellow(ticket.priority || 'none')}`);
        if (ticket.description) {
          console.log(`   Description: ${chalk.gray(ticket.description)}`);
        }
        console.log('');
      });
      
      if (options.dryRun) {
        console.log(chalk.yellow('🔍 Dry run mode - no changes will be made\n'));
        return;
      }
      
      console.log(chalk.bold.green('💡 Next steps:'));
      console.log('1. Review the ticket descriptions above');
      console.log('2. Implement the required changes');
      console.log('3. Use `npx bac update <TICKET-ID> done` to mark tickets complete\n');
      
    } catch (error) {
      console.error(chalk.bold.red('\n✗ Error executing AI tickets:'));
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
      process.exit(1);
    }
  });

program
  .command('propose-ticket')
  .description('Propose a new ticket for review')
  .argument('<title>', 'Ticket title')
  .argument('<description>', 'Ticket description')
  .option('-e, --epic <id>', 'Target epic ID')
  .option('-a, --assignee <name>', 'Assignee name')
  .option('-p, --priority <level>', 'Priority: low, medium, high, critical')
  .option('--points <number>', 'Story points', parseInt)
  .option('-s, --source <context>', 'Source context (e.g., chat session, commit hash)')
  .option('--created-by <who>', 'Creator: ai or human', 'ai')
  .action(async (title: string, description: string, options) => {
    try {
      console.log(chalk.cyan('\n💡 Proposing new ticket...\n'));
      
      const proposedTicket = await ProposalGenerator.proposeTicket(title, description, {
        targetEpicId: options.epic,
        assignee: options.assignee,
        priority: options.priority,
        points: options.points,
        source: options.source,
        createdBy: options.createdBy,
      });
      
      console.log(chalk.green(`✓ Proposed ticket ${proposedTicket.id}`));
      console.log(`  Title: ${proposedTicket.title}`);
      console.log(`  Status: ${chalk.yellow(proposedTicket.provenance.validationStatus)}`);
      if (proposedTicket.targetEpicId) {
        console.log(`  Target Epic: ${proposedTicket.targetEpicId}`);
      }
      console.log(`  Created by: ${proposedTicket.provenance.createdBy}`);
      console.log(chalk.gray(`\n💾 Saved to proposals.yaml\n`));
      
    } catch (error) {
      console.error(chalk.bold.red('\n✗ Error proposing ticket:'));
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
      process.exit(1);
    }
  });

program
  .command('propose-epic')
  .description('Propose a new epic for review')
  .argument('<title>', 'Epic title')
  .argument('<description>', 'Epic description')
  .option('-o, --owner <name>', 'Owner name')
  .option('-s, --source <context>', 'Source context (e.g., chat session, commit hash)')
  .option('--created-by <who>', 'Creator: ai or human', 'ai')
  .action(async (title: string, description: string, options) => {
    try {
      console.log(chalk.cyan('\n💡 Proposing new epic...\n'));
      
      const proposedEpic = await ProposalGenerator.proposeEpic(title, description, {
        owner: options.owner,
        source: options.source,
        createdBy: options.createdBy,
      });
      
      console.log(chalk.green(`✓ Proposed epic ${proposedEpic.id}`));
      console.log(`  Title: ${proposedEpic.title}`);
      console.log(`  Status: ${chalk.yellow(proposedEpic.provenance.validationStatus)}`);
      console.log(`  Created by: ${proposedEpic.provenance.createdBy}`);
      console.log(chalk.gray(`\n💾 Saved to proposals.yaml\n`));
      
    } catch (error) {
      console.error(chalk.bold.red('\n✗ Error proposing epic:'));
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
      process.exit(1);
    }
  });

program
  .command('list-proposals')
  .description('List all proposed epics and tickets')
  .option('-f, --file <path>', 'Path to proposals YAML file', 'proposals.yaml')
  .action(async (options) => {
    try {
      const proposals = await ProposalGenerator.loadProposals(options.file);
      
      console.log(chalk.bold.cyan('\n📝 Proposals'));
      console.log(chalk.gray(`Last updated: ${proposals.lastUpdated}\n`));
      
      if (proposals.proposedEpics.length === 0 && proposals.proposedTickets.length === 0) {
        console.log(chalk.yellow('No proposals found.\n'));
        return;
      }

      if (proposals.proposedEpics.length > 0) {
        console.log(chalk.bold('Proposed Epics:'));
        proposals.proposedEpics.forEach((epic, index) => {
          const statusColor = epic.provenance.validationStatus === 'valid' ? 'green' : 'red';
          console.log(`\n${index + 1}. ${chalk.bold(epic.title)}`);
          console.log(`   ID: ${chalk.cyan(epic.id)}`);
          console.log(`   Validation: ${chalk[statusColor](epic.provenance.validationStatus)}`);
          console.log(`   Created by: ${epic.provenance.createdBy} at ${epic.provenance.createdAt}`);
          if (epic.provenance.source) {
            console.log(`   Source: ${epic.provenance.source}`);
          }
          if (epic.provenance.validationErrors) {
            console.log(chalk.red(`   Errors: ${epic.provenance.validationErrors.join(', ')}`));
          }
        });
        console.log('');
      }

      if (proposals.proposedTickets.length > 0) {
        console.log(chalk.bold('Proposed Tickets:'));
        proposals.proposedTickets.forEach((ticket, index) => {
          const statusColor = ticket.provenance.validationStatus === 'valid' ? 'green' : 'red';
          console.log(`\n${index + 1}. ${chalk.bold(ticket.title)}`);
          console.log(`   ID: ${chalk.cyan(ticket.id)}`);
          console.log(`   Validation: ${chalk[statusColor](ticket.provenance.validationStatus)}`);
          if (ticket.targetEpicId) {
            console.log(`   Target Epic: ${ticket.targetEpicId}`);
          }
          console.log(`   Created by: ${ticket.provenance.createdBy} at ${ticket.provenance.createdAt}`);
          if (ticket.provenance.source) {
            console.log(`   Source: ${ticket.provenance.source}`);
          }
          if (ticket.provenance.validationErrors) {
            console.log(chalk.red(`   Errors: ${ticket.provenance.validationErrors.join(', ')}`));
          }
        });
        console.log('');
      }
      
    } catch (error) {
      console.error(chalk.bold.red('\n✗ Error loading proposals:'));
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
      process.exit(1);
    }
  });

program
  .command('update')
  .description('Update a ticket or epic status')
  .argument('<id>', 'Ticket or Epic ID to update')
  .argument('<status>', 'New status')
  .option('-f, --file <path>', 'Path to backlog YAML file', 'backlog.yaml')
  .action(async (id: string, status: string, options) => {
    try {
      const backlog = await BacklogParser.loadBacklog(options.file);
      
      let found = false;
      
      // Update epic status
      backlog.epics.forEach((epic: Epic) => {
        if (epic.id === id) {
          epic.status = status as any;
          found = true;
          console.log(chalk.green(`✓ Updated ${id} status to ${status}`));
        }
        
        // Update ticket status
        epic.tickets?.forEach((ticket: Ticket) => {
          if (ticket.id === id) {
            ticket.status = status as any;
            found = true;
            console.log(chalk.green(`✓ Updated ${id} status to ${status}`));
          }
        });
      });
      
      if (!found) {
        console.error(chalk.red(`✗ ID not found: ${id}`));
        process.exit(1);
      }
      
      // Write back to file
      const fs = require('fs');
      const YAML = require('yaml');
      const updatedYaml = YAML.stringify(backlog);
      fs.writeFileSync(options.file, updatedYaml, 'utf-8');
      
    } catch (error) {
      console.error(chalk.bold.red('\n✗ Error updating backlog:'));
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
      process.exit(1);
    }
  });

function getStatusColor(status: string): 'yellow' | 'green' | 'blue' | 'gray' {
  switch (status) {
    case 'planned': return 'yellow';
    case 'active': return 'blue';
    case 'completed': return 'green';
    case 'archived': return 'gray';
    default: return 'gray';
  }
}

function getTicketStatusColor(status: string): 'gray' | 'blue' | 'green' | 'red' {
  switch (status) {
    case 'todo': return 'gray';
    case 'in-progress': return 'blue';
    case 'done': return 'green';
    case 'blocked': return 'red';
    default: return 'gray';
  }
}

program.parse();
