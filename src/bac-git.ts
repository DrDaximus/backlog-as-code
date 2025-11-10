
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

/**
 * BAC Git Integration
 * Manages git operations while respecting .bacignore patterns
 */
export class BacGit {
  /**
   * Read .bacignore patterns
   */
  static getBacIgnorePatterns(): string[] {
    const bacIgnorePath = path.resolve('.bacignore');
    
    if (!fs.existsSync(bacIgnorePath)) {
      return [];
    }

    const content = fs.readFileSync(bacIgnorePath, 'utf-8');
    return content
      .split('\n')
      .map(line => line.trim())
      .filter(line => line && !line.startsWith('#'));
  }

  /**
   * Ensure .bacignore patterns are in git's exclude file
   * This keeps files out of git without adding them to .gitignore
   */
  static syncGitExclude(): void {
    const patterns = this.getBacIgnorePatterns();
    
    if (patterns.length === 0) {
      return;
    }

    const gitExcludePath = path.resolve('.git/info/exclude');
    
    // Ensure .git/info directory exists
    const gitInfoDir = path.dirname(gitExcludePath);
    if (!fs.existsSync(gitInfoDir)) {
      fs.mkdirSync(gitInfoDir, { recursive: true });
    }

    // Read existing exclude file
    let existingContent = '';
    if (fs.existsSync(gitExcludePath)) {
      existingContent = fs.readFileSync(gitExcludePath, 'utf-8');
    }

    // Add BAC section marker
    const bacMarker = '# BAC-managed excludes (auto-generated from .bacignore)';
    const bacEndMarker = '# End BAC-managed excludes';

    // Remove old BAC section if it exists
    const markerRegex = new RegExp(`${bacMarker}[\\s\\S]*?${bacEndMarker}\\n?`, 'g');
    const cleanedContent = existingContent.replace(markerRegex, '');

    // Build new BAC section
    const bacSection = [
      bacMarker,
      ...patterns,
      bacEndMarker,
      ''
    ].join('\n');

    // Write updated exclude file
    const newContent = cleanedContent.trim() + '\n\n' + bacSection;
    fs.writeFileSync(gitExcludePath, newContent, 'utf-8');
  }

  /**
   * Check if a file is excluded by BAC rules
   */
  static isBacExcluded(filePath: string): boolean {
    const patterns = this.getBacIgnorePatterns();
    const fileName = path.basename(filePath);
    
    return patterns.some(pattern => {
      // Simple glob matching for now
      if (pattern.includes('*')) {
        const regex = new RegExp('^' + pattern.replace(/\*/g, '.*') + '$');
        return regex.test(fileName);
      }
      return fileName === pattern;
    });
  }
}
