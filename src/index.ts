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

      if (fs.existsSync(backlogPath)) {
        console.log(chalk.yellow('⚠ backlog.yaml already exists'));
        return;
      }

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
      console.log(chalk.gray('Run "npx bac list" to view your backlog'));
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