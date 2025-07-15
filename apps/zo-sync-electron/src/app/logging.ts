import * as fs from 'fs';
import * as path from 'path';

export class SimpleLogManager {
  private static readonly MAX_FILES = 10; // Maximum number of log files to keep
  private logsFolder: string;
  private currentLogFile: string;
  private lastMinute: string = '';

  constructor(userDataPath: string) {
    // Use the app's installation directory for logs
    const appPath = path.dirname(process.execPath);
    this.logsFolder = path.join(appPath, 'Logs');
    this.ensureLogsFolder();
    this.currentLogFile = this.getCurrentLogFile();
  }

  private ensureLogsFolder(): void {
    if (!fs.existsSync(this.logsFolder)) {
      fs.mkdirSync(this.logsFolder, { recursive: true });
    }
  }

  private getCurrentMinute(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hour = String(now.getHours()).padStart(2, '0');
    const minute = String(now.getMinutes()).padStart(2, '0');

    return `${year}-${month}-${day}-${hour}-${minute}`;
  }

  private getCurrentLogFile(): string {
    const currentMinute = this.getCurrentMinute();

    // If minute has changed, create new log file
    if (this.lastMinute !== currentMinute) {
      this.lastMinute = currentMinute;
      this.cleanupOldLogs();
    }

    const fileName = `app-log-${currentMinute}.log`;
    return path.join(this.logsFolder, fileName);
  }

  private cleanupOldLogs(): void {
    try {
      const files = fs
        .readdirSync(this.logsFolder)
        .filter((file) =>
          file.match(/app-log-\d{4}-\d{2}-\d{2}-\d{2}-\d{2}\.log$/)
        )
        .sort()
        .reverse(); // Sort by newest first

      // Keep only the latest MAX_FILES
      if (files.length >= SimpleLogManager.MAX_FILES) {
        const filesToDelete = files.slice(SimpleLogManager.MAX_FILES);

        for (const file of filesToDelete) {
          const filePath = path.join(this.logsFolder, file);
          try {
            fs.unlinkSync(filePath);
            console.log(`Removed old log: ${file}`);
          } catch (error) {
            console.error(`Error removing old log ${file}:`, error);
          }
        }
      }
    } catch (error) {
      console.error('Error during log cleanup:', error);
    }
  }

  public writeLog(message: string): void {
    const newLogFile = this.getCurrentLogFile();

    if (this.currentLogFile !== newLogFile) {
      this.currentLogFile = newLogFile;

      // Add header to new log file
      const header = `=== Log File Started: ${this.lastMinute} ===\n`;
      try {
        fs.writeFileSync(this.currentLogFile, header);
      } catch (error) {
        console.error('Error creating log file header:', error);
      }
    }

    try {
      fs.appendFileSync(this.currentLogFile, message);
    } catch (error) {
      console.error('Error writing to log:', error);
    }
  }

  public getLogsFolder(): string {
    return this.logsFolder;
  }

  public getCurrentLogFilePath(): string {
    return this.currentLogFile;
  }

  public getLogFileInfo(): {
    currentFile: string;
    totalFiles: number;
    currentMinute: string;
  } {
    const files = fs
      .readdirSync(this.logsFolder)
      .filter((file) =>
        file.match(/app-log-\d{4}-\d{2}-\d{2}-\d{2}-\d{2}\.log$/)
      ).length;

    return {
      currentFile: path.basename(this.currentLogFile),
      totalFiles: files,
      currentMinute: this.lastMinute,
    };
  }
}

let logManager: SimpleLogManager | null = null;

export function initLogManager(userDataPath: string): SimpleLogManager {
  if (!logManager) {
    logManager = new SimpleLogManager(userDataPath);
  }
  return logManager;
}

export function writeLog(message: string): void {
  if (logManager) {
    logManager.writeLog(message);
  }
}
