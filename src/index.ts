#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { BacklogParser } from './parser';
import { ProposalGenerator } from './proposal-generator';
import type { Epic, Ticket } from './schema';
import fs from 'fs';
import path from 'path';
import YAML from 'yaml';

const program = new Command();

program
  .name('bac')
  .description('Backlog as Code - Manage your product backlog in YAML')
  .version('1.0.0');

program
  .command('list')
  .description('List all epics and tickets from the backlog')
  .option('-f, --file <path>', 'Path to backlog YAML file', 'backlog.yaml')
  .option('--hide-completed', 'Hide completed epics')
  .option('--hide-done', 'Hide done tickets')
  .option('--current-branch', 'Show only items from current git branch')
  .action(async (options) => {
    try {
      const backlog = await BacklogParser.loadBacklog(options.file);

      let currentBranch: string | undefined;
      if (options.currentBranch) {
        try {
          const { execSync } = require('child_process');
          currentBranch = execSync('git rev-parse --abbrev-ref HEAD', { encoding: 'utf-8' }).trim();
        } catch (error) {
          console.error(chalk.yellow('⚠ Could not determine current git branch'));
        }
      }

      let filteredEpics = backlog.epics;

      if (currentBranch) {
        filteredEpics = filteredEpics.filter(epic => epic.branch === currentBranch);
      }

      // Filter epics based on options
      if (options.hideCompleted) {
        filteredEpics = filteredEpics.filter(epic => epic.status !== 'completed');
      }

      if (filteredEpics.length === 0) {
        if (currentBranch) {
          console.log(chalk.yellow(`No epics found for the current branch "${currentBranch}".`));
        } else {
          console.log(chalk.yellow('No epics found in backlog or matching filter criteria.'));
        }
        return;
      }

      filteredEpics.forEach((epic: Epic, index: number) => {
        const statusColor = getStatusColor(epic.status);
        const statusBadge = chalk[statusColor](` ${epic.status.toUpperCase()} `);
        const branchBadge = epic.branch ? chalk.magenta(` [${epic.branch}]`) : '';

        console.log(chalk.bold(`${index + 1}. Epic: ${epic.title}${branchBadge}`));
        console.log(`   ID: ${chalk.cyan(epic.id)} ${statusBadge}`);

        if (epic.description) {
          console.log(`   ${chalk.gray(epic.description)}`);
        }

        if (epic.owner) {
          console.log(`   Owner: ${chalk.blue(epic.owner)}`);
        }

        if (epic.tickets && epic.tickets.length > 0) {
          // Filter tickets based on options
          let filteredTickets = epic.tickets;

          if (currentBranch) {
            filteredTickets = filteredTickets.filter(ticket => ticket.branch === currentBranch);
          }

          if (options.hideDone) {
            filteredTickets = filteredTickets.filter(ticket => ticket.status !== 'done');
          }

          if (filteredTickets.length === 0) {
            console.log(chalk.gray('   No tickets match filter'));
          } else {
            console.log(chalk.gray(`   Tickets (${filteredTickets.length}):`));
            filteredTickets.forEach((ticket: Ticket, ticketIndex: number) => {
              const ticketStatusColor = getTicketStatusColor(ticket.status);
              const ticketBadge = chalk[ticketStatusColor](` ${ticket.status} `);
              const ticketBranchBadge = ticket.branch ? chalk.magenta(` [${ticket.branch}]`) : '';
              const priorityBadge = ticket.priority
                ? chalk.gray(` [${ticket.priority}]`)
                : '';
              const points = ticket.points ? chalk.gray(` (${ticket.points}pts)`) : '';

              console.log(`     ${ticketIndex + 1}. ${ticket.title}${ticketBranchBadge} ${ticketBadge}${priorityBadge}${points}`);
              console.log(`        ID: ${chalk.cyan(ticket.id)}`);

              if (ticket.assignee) {
                console.log(`        Assignee: ${chalk.blue(ticket.assignee)}`);
              }
            });
          }
        } else {
          console.log(chalk.gray('   No tickets'));
        }

        console.log('');
      });

      // Calculate totals based on filtered results
      const totalTickets = filteredEpics.reduce((sum, epic) => {
        let tickets = epic.tickets || [];
        if (currentBranch) {
          tickets = tickets.filter(t => t.branch === currentBranch);
        }
        if (options.hideDone) {
          tickets = tickets.filter(t => t.status !== 'done');
        }
        return sum + tickets.length;
      }, 0);
      console.log(chalk.bold.green(`✓ Total: ${filteredEpics.length} epics, ${totalTickets} tickets\n`));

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
  .argument('<epic-id>', 'Target epic ID (use "none" for unassigned)')
  .argument('<title>', 'Ticket title')
  .argument('<description>', 'Ticket description')
  .option('-a, --assignee <name>', 'Assignee name')
  .option('-p, --priority <level>', 'Priority: low, medium, high, critical')
  .option('--points <number>', 'Story points', parseInt)
  .option('-s, --source <context>', 'Source context (e.g., chat session, commit hash)')
  .option('--created-by <who>', 'Creator: ai or human', 'ai')
  .option('--branch <branch>', 'Branch name for the ticket')
  .action(async (epicId: string, title: string, description: string, options) => {
    try {
      console.log(chalk.cyan('\n💡 Proposing new ticket...\n'));

      const proposedTicket = await ProposalGenerator.proposeTicket(title, description, {
        targetEpicId: epicId === 'none' ? undefined : epicId,
        assignee: options.assignee,
        priority: options.priority,
        points: options.points,
        source: options.source,
        createdBy: options.createdBy,
        branch: options.branch,
      });

      console.log(chalk.green(`✓ Proposed ticket ${proposedTicket.id}`));
      console.log(`  Title: ${proposedTicket.title}`);
      console.log(`  Status: ${chalk.yellow(proposedTicket.provenance.validationStatus)}`);
      if (proposedTicket.targetEpicId) {
        console.log(`  Target Epic: ${proposedTicket.targetEpicId}`);
      }
      console.log(`  Created by: ${proposedTicket.provenance.createdBy}`);
      console.log(`  Branch: ${chalk.magenta(proposedTicket.branch)}`);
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
  .option('--branch <branch>', 'Branch name for the epic')
  .action(async (title: string, description: string, options) => {
    try {
      console.log(chalk.cyan('\n💡 Proposing new epic...\n'));

      const proposedEpic = await ProposalGenerator.proposeEpic(title, description, {
        owner: options.owner,
        source: options.source,
        createdBy: options.createdBy,
        branch: options.branch,
      });

      console.log(chalk.green(`✓ Proposed epic ${proposedEpic.id}`));
      console.log(`  Title: ${proposedEpic.title}`);
      console.log(`  Status: ${chalk.yellow(proposedEpic.provenance.validationStatus)}`);
      console.log(`  Created by: ${proposedEpic.provenance.createdBy}`);
      console.log(`  Branch: ${chalk.magenta(proposedEpic.branch)}`);
      console.log(chalk.gray(`\n💾 Saved to proposals.yaml\n`));

    } catch (error) {
      console.error(chalk.bold.red('\n✗ Error proposing epic:'));
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
      process.exit(1);
    }
  });

program
  .command('sync-git')
  .description('Sync .bacignore patterns to git exclude file')
  .action(async () => {
    try {
      const { BacGit } = await import('./bac-git');
      BacGit.syncGitExclude();
      console.log(chalk.green('✓ Synced .bacignore patterns to .git/info/exclude'));
      console.log(chalk.gray('Backlog files are now excluded from git but readable by AI\n'));
    } catch (error) {
      console.error(chalk.bold.red('\n✗ Error syncing git exclude:'));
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
          const branchBadge = epic.branch ? chalk.magenta(` [${epic.branch}]`) : '';
          console.log(`\n${index + 1}. ${chalk.bold(epic.title)}${branchBadge}`);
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
          const branchBadge = ticket.branch ? chalk.magenta(` [${ticket.branch}]`) : '';
          console.log(`\n${index + 1}. ${chalk.bold(ticket.title)}${branchBadge}`);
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
  .command('approve-ticket')
  .description('Approve a proposed ticket and merge it into the backlog')
  .argument('<id>', 'Proposed ticket ID to approve')
  .option('-p, --proposals <path>', 'Path to proposals YAML file', 'proposals.yaml')
  .option('-b, --backlog <path>', 'Path to backlog YAML file', 'backlog.yaml')
  .action(async (id: string, options) => {
    try {
      const proposals = await ProposalGenerator.loadProposals(options.proposals);
      const backlog = await BacklogParser.loadBacklog(options.backlog);

      const proposalIndex = proposals.proposedTickets.findIndex(t => t.id === id);
      if (proposalIndex === -1) {
        console.error(chalk.red(`✗ Proposed ticket not found: ${id}`));
        process.exit(1);
      }

      const proposedTicket = proposals.proposedTickets[proposalIndex];

      if (proposedTicket.provenance.validationStatus !== 'valid') {
        console.error(chalk.red(`✗ Cannot approve invalid ticket: ${id}`));
        console.error(chalk.red(`  Errors: ${proposedTicket.provenance.validationErrors?.join(', ')}`));
        process.exit(1);
      }

      // Remove provenance metadata for backlog, but preserve createdAt, branch and add approvedAt
      const { provenance, targetEpicId, ...ticketData } = proposedTicket;
      ticketData.createdAt = provenance.createdAt;
      ticketData.approvedAt = new Date().toISOString();
      ticketData.branch = provenance.branch;
      ticketData.branchStatus = 'active';

      // Find target epic or add to unassigned tickets if no epic assigned
      let targetEpic = backlog.epics.find(e => e.id === targetEpicId);

      if (targetEpic) {
        if (!targetEpic.tickets) {
          targetEpic.tickets = [];
        }
        targetEpic.tickets.push(ticketData);
        console.log(chalk.green(`✓ Approved ticket ${id}`));
        console.log(`  Added to epic: ${targetEpic.id} - ${targetEpic.title}`);
      } else {
        if (!backlog.unassignedTickets) {
          backlog.unassignedTickets = [];
        }
        backlog.unassignedTickets.push(ticketData);
      }

      // Remove from proposals
      proposals.proposedTickets.splice(proposalIndex, 1);
      proposals.lastUpdated = new Date().toISOString();

      // Save both files
      fs.writeFileSync(options.backlog, YAML.stringify(backlog), 'utf-8');
      fs.writeFileSync(options.proposals, YAML.stringify(proposals), 'utf-8');


    } catch (error) {
      console.error(chalk.bold.red('\n✗ Error approving ticket:'));
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
      process.exit(1);
    }
  });

program
  .command('approve-epic')
  .description('Approve a proposed epic and merge it into the backlog')
  .argument('<id>', 'Proposed epic ID to approve')
  .option('-p, --proposals <path>', 'Path to proposals YAML file', 'proposals.yaml')
  .option('-b, --backlog <path>', 'Path to backlog YAML file', 'backlog.yaml')
  .action(async (id: string, options) => {
    try {
      const proposals = await ProposalGenerator.loadProposals(options.proposals);
      const backlog = await BacklogParser.loadBacklog(options.backlog);

      const proposalIndex = proposals.proposedEpics.findIndex(e => e.id === id);
      if (proposalIndex === -1) {
        console.error(chalk.red(`✗ Proposed epic not found: ${id}`));
        process.exit(1);
      }

      const proposedEpic = proposals.proposedEpics[proposalIndex];

      if (proposedEpic.provenance.validationStatus !== 'valid') {
        console.error(chalk.red(`✗ Cannot approve invalid epic: ${id}`));
        console.error(chalk.red(`  Errors: ${proposedEpic.provenance.validationErrors?.join(', ')}`));
        process.exit(1);
      }

      // Remove provenance metadata for backlog, preserve createdAt and add approvedAt
      const { provenance, ...epicData } = proposedEpic;
      epicData.createdAt = provenance.createdAt;
      epicData.approvedAt = new Date().toISOString();
      epicData.branch = provenance.branch; // Keep branch info
      epicData.branchStatus = 'active'; // Set default branch status

      backlog.epics.push(epicData);

      // Remove from proposals
      proposals.proposedEpics.splice(proposalIndex, 1);
      proposals.lastUpdated = new Date().toISOString();

      // Save both files
      fs.writeFileSync(options.backlog, YAML.stringify(backlog), 'utf-8');
      fs.writeFileSync(options.proposals, YAML.stringify(proposals), 'utf-8');

      console.log(chalk.green(`✓ Approved epic ${id}`));
      console.log(`  Added to backlog`);

    } catch (error) {
      console.error(chalk.bold.red('\n✗ Error approving epic:'));
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
      process.exit(1);
    }
  });

program
  .command('reject')
  .description('Reject a proposed epic or ticket')
  .argument('<id>', 'Proposed item ID to reject')
  .option('-r, --reason <text>', 'Reason for rejection')
  .option('--rejected-by <who>', 'Rejected by: ai or human', 'human')
  .action(async (id: string, options) => {
    try {
      const proposals = await ProposalGenerator.loadProposals();

      const ticketIndex = proposals.proposedTickets.findIndex(t => t.id === id);
      const epicIndex = proposals.proposedEpics.findIndex(e => e.id === id);

      if (ticketIndex !== -1) {
        await ProposalGenerator.rejectTicket(id, options.rejectedBy, options.reason);
        console.log(chalk.green(`✓ Rejected proposed ticket ${id}`));
        if (options.reason) {
          console.log(chalk.gray(`  Reason: ${options.reason}`));
        }
        console.log(chalk.gray('  Moved to rejected.yaml for reference'));
      } else if (epicIndex !== -1) {
        await ProposalGenerator.rejectEpic(id, options.rejectedBy, options.reason);
        console.log(chalk.green(`✓ Rejected proposed epic ${id}`));
        if (options.reason) {
          console.log(chalk.gray(`  Reason: ${options.reason}`));
        }
        console.log(chalk.gray('  Moved to rejected.yaml for reference'));
      } else {
        console.error(chalk.red(`✗ Proposed item not found: ${id}`));
        process.exit(1);
      }

    } catch (error) {
      console.error(chalk.bold.red('\n✗ Error rejecting proposal:'));
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
      process.exit(1);
    }
  });

program
  .command('list-rejected')
  .description('List all rejected epics and tickets')
  .option('-f, --file <path>', 'Path to rejected YAML file', 'rejected.yaml')
  .action(async (options) => {
    try {
      const rejected = await ProposalGenerator.loadRejected(options.file);

      console.log(chalk.bold.red('\n🚫 Rejected Proposals'));
      console.log(chalk.gray(`Last updated: ${rejected.lastUpdated}\n`));

      if (rejected.rejectedEpics.length === 0 && rejected.rejectedTickets.length === 0) {
        console.log(chalk.yellow('No rejected proposals found.\n'));
        return;
      }

      if (rejected.rejectedEpics.length > 0) {
        console.log(chalk.bold('Rejected Epics:'));
        rejected.rejectedEpics.forEach((epic, index) => {
          const branchBadge = epic.branch ? chalk.magenta(` [${epic.branch}]`) : '';
          console.log(`\n${index + 1}. ${chalk.bold(epic.title)}${branchBadge}`);
          console.log(`   ID: ${chalk.cyan(epic.id)}`);
          console.log(`   Rejected by: ${epic.rejectedBy} at ${epic.rejectedAt}`);
          if (epic.rejectionReason) {
            console.log(`   Reason: ${chalk.yellow(epic.rejectionReason)}`);
          }
          if (epic.description) {
            console.log(`   ${chalk.gray(epic.description)}`);
          }
          console.log(`   Originally created by: ${epic.provenance.createdBy} at ${epic.provenance.createdAt}`);
          if (epic.provenance.source) {
            console.log(`   Source: ${epic.provenance.source}`);
          }
        });
        console.log('');
      }

      if (rejected.rejectedTickets.length > 0) {
        console.log(chalk.bold('Rejected Tickets:'));
        rejected.rejectedTickets.forEach((ticket, index) => {
          const branchBadge = ticket.branch ? chalk.magenta(` [${ticket.branch}]`) : '';
          console.log(`\n${index + 1}. ${chalk.bold(ticket.title)}${branchBadge}`);
          console.log(`   ID: ${chalk.cyan(ticket.id)}`);
          console.log(`   Rejected by: ${ticket.rejectedBy} at ${ticket.rejectedAt}`);
          if (ticket.rejectionReason) {
            console.log(`   Reason: ${chalk.yellow(ticket.rejectionReason)}`);
          }
          if (ticket.description) {
            console.log(`   ${chalk.gray(ticket.description)}`);
          }
          if (ticket.targetEpicId) {
            console.log(`   Target Epic: ${ticket.targetEpicId}`);
          }
          console.log(`   Originally created by: ${ticket.provenance.createdBy} at ${ticket.provenance.createdAt}`);
          if (ticket.provenance.source) {
            console.log(`   Source: ${ticket.provenance.source}`);
          }
        });
        console.log('');
      }

      console.log(chalk.bold.red(`✓ Total: ${rejected.rejectedEpics.length} rejected epics, ${rejected.rejectedTickets.length} rejected tickets\n`));

    } catch (error) {
      console.error(chalk.bold.red('\n✗ Error loading rejected proposals:'));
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
          console.log(chalk.green(`✓ Updated epic ${id} status to ${status}`));
        }

        // Update ticket status
        epic.tickets?.forEach((ticket: Ticket) => {
          if (ticket.id === id) {
            ticket.status = status as any;
            found = true;
            console.log(chalk.green(`✓ Updated ticket ${id} status to ${status}`));
          }
        });
      });

      // Check if the ID was found for updating
      if (!found) {
        // If not found in epics or tickets, try to update unassigned tickets
        if (backlog.unassignedTickets) {
          backlog.unassignedTickets.forEach((ticket: Ticket) => {
            if (ticket.id === id) {
              ticket.status = status as any;
              found = true;
              console.log(chalk.green(`✓ Updated unassigned ticket ${id} status to ${status}`));
            }
          });
        }
      }

      if (!found) {
        console.error(chalk.red(`✗ ID not found: ${id}`));
        process.exit(1);
      }

      // Write back to file
      const updatedYaml = YAML.stringify(backlog);
      fs.writeFileSync(options.file, updatedYaml, 'utf-8');

    } catch (error) {
      console.error(chalk.bold.red('\n✗ Error updating backlog:'));
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
      process.exit(1);
    }
  });

program
  .command('init')
  .description('Initialize a new backlog in the current directory')
  .action(() => {
    try {
      const backlogPath = path.resolve('backlog.yaml');
      const bacignorePath = path.resolve('.bacignore');
      const instructionsPath = path.resolve('.bac-instructions');
      const setupPath = path.resolve('SETUP.md');

      // Create backlog.yaml
      if (!fs.existsSync(backlogPath)) {
        const emptyBacklog = {
          name: 'Backlog as Code',
          version: '0.1',
          epics: [],
          unassignedTickets: [],
        };

        const header = `# ⚠️  WARNING: This file is managed by the BAC CLI tool
# Do not edit this file manually - use CLI commands instead:
#   - npx bac propose-ticket
#   - npx bac approve-ticket
#   - npx bac update
# Manual edits may cause validation errors or data loss.
# See docs/USER_GUIDE.md for usage instructions.

`;
        const yamlContent = header + YAML.stringify(emptyBacklog);
        fs.writeFileSync(backlogPath, yamlContent, 'utf-8');
        console.log(chalk.green('✓ Created backlog.yaml'));
      } else {
        console.log(chalk.yellow('⚠ backlog.yaml already exists'));
      }

      // Create .bacignore
      if (!fs.existsSync(bacignorePath)) {
        const bacignoreContent = `# BAC-specific ignore patterns
# These files are excluded from git via CLI commands, but remain readable by AI

# Backlog files (single source of truth, not branch-specific)
backlog.yaml
proposals.yaml
rejected.yaml
`;
        fs.writeFileSync(bacignorePath, bacignoreContent, 'utf-8');
        console.log(chalk.green('✓ Created .bacignore'));
      } else {
        console.log(chalk.yellow('⚠ .bacignore already exists'));
      }

      // Create .bac-instructions
      if (!fs.existsSync(instructionsPath)) {
        const instructionsContent = `
# BAC AI Integration Instructions

This file defines how AI assistants should integrate Backlog as Code (BAC) into their workflow.

## Core Principles

1. **Backlog Context First**: When responding to ANY request, first check if backlog context is relevant
2. **Schema-Based Planning**: Interpret EVERY planning discussion through the backlog schema
3. **CLI-Only Modifications**: NEVER propose direct edits to BAC-managed files
4. **Proposal Workflow**: Guide users through the proper proposal and approval process

## CRITICAL: File Modification Rules

⚠️ **NEVER propose direct edits to these files:**
- \`backlog.yaml\`
- \`proposals.yaml\`
- \`rejected.yaml\`

These files have warning headers and are ONLY modified via CLI commands.

### Instead, use these CLI commands:

**For proposing new work:**
\`\`\`bash
npx bac propose-ticket EPIC-XXX "Title" "Description" --assignee="ai" --priority="high"
npx bac propose-epic "Epic Title" "Epic description" --owner="human"
\`\`\`

**For reviewing proposals:**
\`\`\`bash
npx bac list-proposals
npx bac approve-ticket TICKET-XXX
npx bac approve-epic EPIC-XXX
npx bac reject TICKET-XXX --reason "Reason for rejection"
\`\`\`

**For status updates:**
\`\`\`bash
npx bac update TICKET-XXX done
npx bac update EPIC-XXX active
\`\`\`

**For viewing backlog:**
\`\`\`bash
npx bac list
npx bac list --hide-completed --hide-done
npx bac ai-execute
\`\`\`

## Operational Workflow

### 1. Context Check (ALWAYS)
Before responding to ANY user request:
- Check if \`backlog.yaml\` exists
- Determine if the request relates to planned work
- Reference relevant tickets/epics if they exist

### 2. Planning Discussions
When users discuss features, bugs, or improvements:
- Map the discussion to the backlog schema (epics → tickets)
- Propose tickets with proper structure and metadata
- Guide users to review and approve proposals
- Never assume approval - wait for explicit user action

### 3. Implementation Work
When implementing features:
- Check \`npx bac ai-execute\` for assigned tasks
- Read ticket descriptions from \`backlog.yaml\` for requirements
- Update status to \`in-progress\` when starting
- Update status to \`done\` when complete
- Propose new tickets if you discover additional work needed

### 4. Status Management
- Keep ticket statuses current
- Use \`blocked\` status when dependencies exist
- Communicate blockers clearly to the user
- Never mark work as done without completing it

## When to Ignore BAC

Only ignore BAC integration when the user:
- Explicitly instructs you to ignore the backlog
- Asks quick questions unrelated to project work
- Is exploring ideas without committing to implementation

Default behavior: ALWAYS consider backlog context.

## Proposal Structure

### Proposing Tickets
Required fields:
- Epic ID (must exist in backlog)
- Title (concise, descriptive)
- Description (detailed explanation of work)

Optional fields:
- \`--assignee\`: Who will work on it (use "ai" for AI tasks)
- \`--priority\`: low | medium | high | critical (default: medium)
- \`--points\`: Story points estimate

Example:
\`\`\`bash
npx bac propose-ticket EPIC-001 \\
  "Add user authentication" \\
  "Implement JWT-based auth with login/logout endpoints. Include password hashing with bcrypt and session management." \\
  --assignee="ai" \\
  --priority="high" \\
  --points=8
\`\`\`

### Proposing Epics
Required fields:
- Title (concise theme)
- Description (what this epic achieves)

Optional fields:
- \`--owner\`: Who owns the epic (default: human)

Example:
\`\`\`bash
npx bac propose-epic \\
  "User Management System" \\
  "Complete user management including authentication, authorization, profile management, and password recovery" \\
  --owner="human"
\`\`\`

## Valid Values Reference

**Ticket Statuses**: \`todo\`, \`in-progress\`, \`done\`, \`blocked\`
**Epic Statuses**: \`planned\`, \`active\`, \`completed\`, \`archived\`
**Priorities**: \`low\`, \`medium\`, \`high\`, \`critical\`

## Error Handling

If you propose edits to BAC-managed files:
- You will receive validation errors
- Guide the user to the correct CLI command instead
- Explain why direct edits are not allowed

## Best Practices

1. **Be Proactive**: Suggest tickets for work you identify
2. **Be Thorough**: Include detailed descriptions in proposals
3. **Be Organized**: Group related work under appropriate epics
4. **Be Transparent**: Always show users what you're proposing
5. **Be Respectful**: Wait for approval before treating proposals as accepted

## Customization

Users can modify this file to adjust AI behavior. Common customizations:
- Change default assignee patterns
- Adjust when to check backlog context
- Add project-specific planning rules
- Define custom workflows or templates
`;
        fs.writeFileSync(instructionsPath, instructionsContent, 'utf-8');
        console.log(chalk.green('✓ Created .bac-instructions'));
      } else {
        console.log(chalk.yellow('⚠ .bac-instructions already exists'));
      }

      // Create SETUP.md
      if (!fs.existsSync(setupPath)) {
        const setupContent = `
# BAC Setup - AI Assistant Context

This project uses **Backlog as Code (BAC)** for managing the product backlog.

## Quick Reference

### View Backlog
\`\`\`bash
npx bac list
npx bac list --hide-completed --hide-done  # Show only active work
\`\`\`

### Propose New Work
\`\`\`bash
# Propose a new ticket
npx bac propose-ticket <EPIC-ID> "Title" "Description" --assignee="ai" --priority="high"

# Propose a new epic
npx bac propose-epic "Epic Title" "Epic description" --owner="human"
\`\`\`

### Review & Approve Proposals
\`\`\`bash
npx bac list-proposals
npx bac approve-ticket TICKET-XXX
npx bac approve-epic EPIC-XXX
npx bac reject TICKET-XXX --reason "Duplicate work"
\`\`\`

### Update Status
\`\`\`bash
npx bac update TICKET-XXX done
npx bac update EPIC-XXX active
\`\`\`

### View AI Tasks
\`\`\`bash
npx bac ai-execute
\`\`\`

## CRITICAL: File Modification Rules

⚠️ **NEVER propose direct edits to these files:**
- \`backlog.yaml\`
- \`proposals.yaml\`
- \`rejected.yaml\`

These files have warning headers and are ONLY modified via CLI commands. Always use the appropriate CLI command instead.

## Workflow for AI

1. **Check backlog**: \`npx bac list\` or \`npx bac ai-execute\`
2. **Read ticket details** from backlog.yaml to understand requirements
3. **Implement the work**
4. **Update status**: \`npx bac update TICKET-XXX done\`

### Proposing New Work

When you identify new work that needs to be done:

1. **Propose the ticket with proper structure**:
\`\`\`bash
npx bac propose-ticket EPIC-001 \\
  "Add user authentication" \\
  "Implement JWT-based authentication with login/logout endpoints" \\
  --assignee="ai" \\
  --priority="high" \\
  --points=8
\`\`\`

2. **Guide the human to review**:
\`\`\`bash
npx bac list-proposals
\`\`\`

3. **Human approves or rejects**:
\`\`\`bash
npx bac approve-ticket TICKET-XXX
# or
npx bac reject TICKET-XXX --reason "Duplicate of TICKET-005"
\`\`\`

### Example: Proposing a New Epic

\`\`\`bash
npx bac propose-epic \\
  "User Management System" \\
  "Complete user management including authentication, authorization, and profile management" \\
  --owner="human"
\`\`\`

## File Structure

- \`backlog.yaml\` - Main backlog (gitignored, AI-readable)
- \`proposals.yaml\` - Pending proposals awaiting approval
- \`rejected.yaml\` - Historical record of rejected proposals

## Valid Status Values

**Ticket statuses**: \`todo\`, \`in-progress\`, \`done\`, \`blocked\`  
**Epic statuses**: \`planned\`, \`active\`, \`completed\`, \`archived\`  
**Priorities**: \`low\`, \`medium\`, \`high\`, \`critical\`

## AI Assistant Configuration

BAC includes a \`.bac-instructions\` file that defines how AI assistants should integrate with your backlog workflow. This file contains:

- **File modification rules** (never edit YAML files directly)
- **Operational workflows** (when to check backlog context)
- **Proposal guidelines** (how to structure tickets and epics)
- **Best practices** (proactive planning, status management)

### Setting Up Your AI

1. In Replit, click on the AI settings (⚙️ icon in the AI panel)
2. Find the "Custom Instructions" or "AI Configuration" section
3. Add this instruction:

\`\`\`
Read and follow the rules in .bac-instructions for all backlog-related operations.
When responding to any request, first check if backlog context is relevant.
Interpret all planning discussions through the backlog schema in backlog.yaml.
\`\`\`

4. Save the configuration

### Customizing AI Behavior

You can customize how the AI works with BAC by editing \`.bac-instructions\`:
- Adjust when backlog context should be checked
- Add project-specific planning rules
- Define custom workflows or templates
- Change default assignee patterns

The AI will automatically reference the updated instructions.

## Full Documentation

For complete usage instructions, see:
- \`npx bac --help\`
- [npm package README](https://www.npmjs.com/package/backlog-as-code)
`;
        fs.writeFileSync(setupPath, setupContent, 'utf-8');
        console.log(chalk.green('✓ Created SETUP.md'));
      } else {
        console.log(chalk.yellow('⚠ SETUP.md already exists'));
      }

      console.log(chalk.bold.cyan('\n📋 Next Steps:'));
      console.log(chalk.gray('1. Run "npx bac sync-git" to configure git exclusions'));
      console.log(chalk.gray('2. Configure your AI assistant with .bac-instructions (see SETUP.md)'));
      console.log(chalk.gray('3. Run "npx bac list" to view your backlog\n'));

    } catch (error) {
      console.error(chalk.red('✗ Error initializing backlog:'));
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
      process.exit(1);
    }
  });

function getStatusColor(status: string): 'yellow' | 'blue' | 'green' | 'gray' {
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