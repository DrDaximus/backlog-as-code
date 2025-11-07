
import fs from 'fs';
import path from 'path';
import YAML from 'yaml';
import { BacklogSchema, type Backlog } from './schema';
import { execSync } from 'child_process';

export class MasterBacklogManager {
  private static MASTER_PATH = path.join(process.env.HOME || '~', '.bac', 'master-backlog.yaml');

  static ensureMasterBacklogExists(): void {
    const dir = path.dirname(this.MASTER_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    if (!fs.existsSync(this.MASTER_PATH)) {
      const emptyBacklog: Backlog = {
        name: 'BAC - Master View',
        version: '0.1',
        epics: [],
        unassignedTickets: []
      };
      fs.writeFileSync(this.MASTER_PATH, YAML.stringify(emptyBacklog), 'utf-8');
    }
  }

  static loadMasterBacklog(): Backlog {
    this.ensureMasterBacklogExists();
    const content = fs.readFileSync(this.MASTER_PATH, 'utf-8');
    return BacklogSchema.parse(YAML.parse(content));
  }

  static saveMasterBacklog(backlog: Backlog): void {
    this.ensureMasterBacklogExists();
    fs.writeFileSync(this.MASTER_PATH, YAML.stringify(backlog), 'utf-8');
  }

  static getCurrentBranch(): string {
    try {
      return execSync('git rev-parse --abbrev-ref HEAD', { encoding: 'utf-8' }).trim();
    } catch {
      return 'main';
    }
  }

  static syncToMaster(branchBacklog: Backlog): void {
    const master = this.loadMasterBacklog();
    const currentBranch = this.getCurrentBranch();

    // Remove existing items from this branch
    master.epics = master.epics.filter(e => e.branch !== currentBranch);
    if (master.unassignedTickets) {
      master.unassignedTickets = master.unassignedTickets.filter(t => t.branch !== currentBranch);
    }

    // Add current branch items with metadata
    branchBacklog.epics.forEach(epic => {
      const epicCopy = { 
        ...epic, 
        branch: currentBranch,
        branchStatus: 'active' as const
      };
      
      if (epicCopy.tickets) {
        epicCopy.tickets = epicCopy.tickets.map(ticket => ({
          ...ticket,
          branch: currentBranch,
          branchStatus: 'active' as const
        }));
      }
      
      master.epics.push(epicCopy);
    });

    if (branchBacklog.unassignedTickets) {
      if (!master.unassignedTickets) master.unassignedTickets = [];
      branchBacklog.unassignedTickets.forEach(ticket => {
        master.unassignedTickets!.push({
          ...ticket,
          branch: currentBranch,
          branchStatus: 'active' as const
        });
      });
    }

    this.saveMasterBacklog(master);
  }

  static getMasterPath(): string {
    return this.MASTER_PATH;
  }
}
