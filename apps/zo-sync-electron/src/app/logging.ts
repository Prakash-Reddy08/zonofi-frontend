import * as fs from 'fs';
import * as path from 'path';

export class SimpleLogManager {
  private logsFolder: string;
  private currentLogFile: string;
  private lastDay: string = '';
  private logRotationDays: number = 15;

  constructor(userDataPath: string, logRotationDays?: number) {
    this.logsFolder = path.join(userDataPath, 'Logs');
    if (logRotationDays) {
      this.logRotationDays = logRotationDays;
    }
    this.ensureLogsFolder();
    this.currentLogFile = this.getCurrentLogFile();
  }

  private ensureLogsFolder(): void {
    if (!fs.existsSync(this.logsFolder)) {
      fs.mkdirSync(this.logsFolder, { recursive: true });
    }
  }

  private getCurrentDay(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  private getCurrentLogFile(): string {
    const currentDay = this.getCurrentDay();

    // If day has changed, create new log file
    if (this.lastDay !== currentDay) {
      this.lastDay = currentDay;
      this.cleanupOldLogs();
    }

    const fileName = `zosync_${currentDay}.log`;
    return path.join(this.logsFolder, fileName);
  }

  private cleanupOldLogs(): void {
    try {
      const files = fs
        .readdirSync(this.logsFolder)
        .filter((file) => file.match(/zosync_\d{4}-\d{2}-\d{2}\.log$/))
        .sort(); // Sort by oldest first

      // If we have reached the maximum number of log files, reuse the oldest one
      if (files.length >= this.logRotationDays) {
        const oldestFile = files[0]; // Get the oldest file
        const oldestFilePath = path.join(this.logsFolder, oldestFile);
        const newFilePath = path.join(
          this.logsFolder,
          `zosync_${this.lastDay}.log`,
        );

        try {
          // Remove the oldest file and create a new one with current date
          fs.unlinkSync(oldestFilePath);
          console.log(
            `Reused old log file: ${oldestFile} -> zosync_${this.lastDay}.log`,
          );
        } catch (error) {
          console.error(`Error reusing old log file ${oldestFile}:`, error);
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
      const header = `=== Log File Started: ${this.lastDay} ===\n`;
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
    currentDay: string;
    logRotationDays: number;
  } {
    const files = fs
      .readdirSync(this.logsFolder)
      .filter((file) => file.match(/zosync_\d{4}-\d{2}-\d{2}\.log$/)).length;

    return {
      currentFile: path.basename(this.currentLogFile),
      totalFiles: files,
      currentDay: this.lastDay,
      logRotationDays: this.logRotationDays,
    };
  }

  public updateLogRotationDays(days: number): void {
    this.logRotationDays = days;
    console.log(`Log rotation updated to ${days} days`);
  }
}

let logManager: SimpleLogManager | null = null;

export function initLogManager(
  userDataPath: string,
  logRotationDays?: number,
): SimpleLogManager {
  if (!logManager) {
    logManager = new SimpleLogManager(userDataPath, logRotationDays);
  } else if (logRotationDays !== undefined) {
    // Update existing log manager with new rotation days
    logManager.updateLogRotationDays(logRotationDays);
  }
  return logManager;
}

export function writeLog(message: string): void {
  if (logManager) {
    logManager.writeLog(message);
  }
}
