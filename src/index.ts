#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { BacklogParser } from './parser';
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

function getStatusColor(status: string): 'yellow' | 'green' | 'blue' | 'gray' {
  switch (status) {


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
