import fs from 'fs';
import path from 'path';
import YAML from 'yaml';
import { BacklogSchema, type Backlog } from './schema';
import { ZodError } from 'zod';

export class BacklogParser {
  static async loadBacklog(filePath: string): Promise<Backlog> {
    try {
      const absolutePath = path.resolve(filePath);
      
      if (!fs.existsSync(absolutePath)) {
        throw new Error(`Backlog file not found: ${filePath}`);
      }

      const fileContent = fs.readFileSync(absolutePath, 'utf-8');
      
      let parsedYaml;
      try {
        parsedYaml = YAML.parse(fileContent);
      } catch (error) {
        throw new Error(`Invalid YAML syntax: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }

      try {
        const backlog = BacklogSchema.parse(parsedYaml);
        return backlog;
      } catch (error) {
        if (error instanceof ZodError) {
          const formattedErrors = error.errors.map(err => 
            `  - ${err.path.join('.')}: ${err.message}`
          ).join('\n');
          throw new Error(`Validation failed:\n${formattedErrors}`);
        }
        throw error;
      }
    } catch (error) {
      throw error;
    }
  }
}
