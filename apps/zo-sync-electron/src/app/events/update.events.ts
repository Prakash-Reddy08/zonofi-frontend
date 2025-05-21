import { autoUpdater } from 'electron-updater';
import { app, dialog, ipcMain } from 'electron';
import { environment } from '../../environments/environment';
import log from 'electron-log';
import axios from 'axios';
import * as fs from 'fs';
import * as path from 'path';
import { createHash } from 'crypto';
import App from '../app';
import * as extract from 'extract-zip';
import { rimraf } from 'rimraf';
import { rendererAppName } from '../constants';

interface UpdateInfo {
  version: string;
  reactBundle: {
    url: string;
    sha512: string;
    size: number;
  };
  electronCode?: {
    url: string;
    sha512: string;
    size: number;
  };
  releaseDate: string;
}

export default class UpdateEvents {
  private static updateInProgress = false;
  private static updateInfo: UpdateInfo | null = null;

  static async initAutoUpdateService() {
    try {
      console.log('Initializing auto update service');
      // Configure auto updater
      autoUpdater.autoDownload = false;
      autoUpdater.autoInstallOnAppQuit = true;
      autoUpdater.allowDowngrade = false;
      autoUpdater.allowPrerelease = false;

      // Set logging to true for debugging
      autoUpdater.logger = log;
      log.transports.file.level = 'debug';

      // Log current version
      const currentVersion = app.getVersion();
      log.info('Current app version:', currentVersion);

      // Check for pending updates
      const userDataPath = app.getPath('userData');
      log.info('User data path:', userDataPath);

      // Ensure user data directory exists
      if (!fs.existsSync(userDataPath)) {
        log.info('Creating user data directory...');
        fs.mkdirSync(userDataPath, { recursive: true });
      }

      const pendingUpdatePath = path.join(userDataPath, 'pending-update.json');
      log.info('Pending update path:', pendingUpdatePath);

      if (fs.existsSync(pendingUpdatePath)) {
        try {
          log.info('Found pending update, attempting to apply...');
          const updateInfo = JSON.parse(
            fs.readFileSync(pendingUpdatePath, 'utf8')
          );

          if (Date.now() - updateInfo.timestamp < 3600000) {
            log.info('Applying pending update...');
            try {
              // log.info('newBundlePath', updateInfo.newBundlePath);
              // // Verify the source directory exists
              // if (!fs.existsSync(updateInfo.newBundlePath)) {
              //   throw new Error('Update bundle directory not found');
              // }

              await this.applyUpdate(updateInfo.newBundlePath);

              dialog
                .showMessageBox({
                  type: 'info',
                  title: 'Update Applied',
                  message:
                    'The update has been successfully applied. The application will now restart.',
                  buttons: ['OK'],
                })
                .then(() => {
                  app.relaunch();
                  app.exit(0);
                });
            } catch (error) {
              log.error('Error applying pending update:', error);
              dialog.showErrorBox(
                'Update Error',
                'Failed to apply the pending update. Please try updating again.'
              );
            }
          } else {
            log.info('Pending update is too old, removing...');
            if (fs.existsSync(updateInfo.newBundlePath)) {
              await rimraf(updateInfo.newBundlePath);
            }
          }

          // Clean up the pending update file
          fs.unlinkSync(pendingUpdatePath);
        } catch (error) {
          log.error('Error processing pending update:', error);
        }
      }

      // Start periodic update checks
      this.startPeriodicUpdateCheck();
    } catch (error) {
      log.error('Error in initAutoUpdateService:', error);
    }
  }

  private static async startPeriodicUpdateCheck() {
    // Check for updates every 30 minutes
    setInterval(async () => {
      if (!this.updateInProgress) {
        await this.checkForUpdates();
      }
    }, 30 * 60 * 1000);

    // Initial check
    await this.checkForUpdates();
  }

  private static async checkForUpdates() {
    try {
      const response = await axios.get(
        'https://zono-digital-zosync.s3.ap-south-1.amazonaws.com/auto-update/latest.yml'
      );
      const updateInfo: UpdateInfo = response.data;
      const currentVersion = app.getVersion();

      // Compare versions
      const compareVersions = (v1: string, v2: string): number => {
        const v1Parts = v1.split('.').map(Number);
        const v2Parts = v2.split('.').map(Number);

        for (let i = 0; i < 3; i++) {
          if (v1Parts[i] > v2Parts[i]) return 1;
          if (v1Parts[i] < v2Parts[i]) return -1;
        }
        return 0;
      };

      // Only show update dialog if the new version is greater than current version
      if (compareVersions(updateInfo.version, currentVersion) > 0) {
        this.updateInfo = updateInfo;
        this.notifyUpdateAvailable(updateInfo);
      } else {
        log.info(
          `No update needed. Current version (${currentVersion}) is up to date.`
        );
      }
    } catch (error) {
      log.error('Error checking for updates:', error);
    }
  }

  private static async notifyUpdateAvailable(updateInfo: UpdateInfo) {
    const result = await dialog.showMessageBox({
      type: 'info',
      title: 'Update Available',
      message: `A new version (${updateInfo.version}) is available. Would you like to download it now?`,
      detail: `Current version: ${app.getVersion()}\nNew version: ${
        updateInfo.version
      }`,
      buttons: ['Yes', 'No'],
      defaultId: 0,
      cancelId: 1,
    });

    if (result.response === 0) {
      this.startUpdate(updateInfo);
    }
  }

  private static async startUpdate(updateInfo: UpdateInfo) {
    try {
      this.updateInProgress = true;
      log.info('Starting update process...');

      // Use a separate update directory approach
      const updateDir = path.join(app.getPath('userData'), 'app-updates');
      if (!fs.existsSync(updateDir)) {
        fs.mkdirSync(updateDir, { recursive: true });
      }

      try {
        // Create a versioned directory for the update
        const versionedDir = path.join(updateDir, `v${updateInfo.version}`);

        // Ensure the directory is clean before starting
        if (fs.existsSync(versionedDir)) {
          try {
            await rimraf(versionedDir);
          } catch (error) {
            log.error('Error cleaning versioned directory:', error);
            // Wait a bit and try again
            await new Promise((resolve) => setTimeout(resolve, 1000));
            await rimraf(versionedDir);
          }
        }

        fs.mkdirSync(versionedDir, { recursive: true });
        log.info('Created versioned update directory:', versionedDir);

        // Download and copy the new bundle to the versioned directory
        const reactBundlePath = path.join(versionedDir, 'react-bundle.zip');
        const electronCodePath = updateInfo.electronCode
          ? path.join(versionedDir, 'electron-code.zip')
          : null;

        // Download React bundle with retry mechanism
        let retryCount = 0;
        const maxRetries = 3;
        while (retryCount < maxRetries) {
          try {
            await this.downloadFile(
              updateInfo.reactBundle.url,
              reactBundlePath
            );
            // Verify the file exists and is accessible
            if (fs.existsSync(reactBundlePath)) {
              const stats = fs.statSync(reactBundlePath);
              if (stats.size > 0) {
                log.info('Downloaded React bundle successfully');
                break;
              }
            }
            throw new Error('File verification failed');
          } catch (error) {
            retryCount++;
            if (retryCount === maxRetries) {
              throw error;
            }
            log.warn(`Download attempt ${retryCount} failed, retrying...`);
            await new Promise((resolve) => setTimeout(resolve, 1000));
          }
        }

        // Download Electron code if available
        if (updateInfo.electronCode) {
          retryCount = 0;
          while (retryCount < maxRetries) {
            try {
              await this.downloadFile(
                updateInfo.electronCode.url,
                electronCodePath
              );
              if (fs.existsSync(electronCodePath)) {
                const stats = fs.statSync(electronCodePath);
                if (stats.size > 0) {
                  log.info('Downloaded Electron code successfully');
                  break;
                }
              }
              throw new Error('File verification failed');
            } catch (error) {
              retryCount++;
              if (retryCount === maxRetries) {
                throw error;
              }
              log.warn(`Download attempt ${retryCount} failed, retrying...`);
              await new Promise((resolve) => setTimeout(resolve, 1000));
            }
          }
        }

        // Verify files exist before proceeding
        if (!fs.existsSync(reactBundlePath)) {
          throw new Error('React bundle not found after download');
        }

        // Create a symlink to the current version
        const currentLink = path.join(updateDir, 'current');
        if (fs.existsSync(currentLink)) {
          try {
            fs.unlinkSync(currentLink);
          } catch (error) {
            log.error('Error removing existing symlink:', error);
            await new Promise((resolve) => setTimeout(resolve, 1000));
            fs.unlinkSync(currentLink);
          }
        }
        fs.symlinkSync(versionedDir, currentLink, 'junction');
        log.info('Created symlink to current version');

        // Store the update information
        const updateInfoPath = path.join(updateDir, 'update-info.json');
        fs.writeFileSync(
          updateInfoPath,
          JSON.stringify({
            version: updateInfo.version,
            timestamp: Date.now(),
            path: versionedDir,
            reactBundlePath,
            electronCodePath,
          })
        );
        log.info('Stored update information');

        // Clean up old versions (keep last 3)
        const versions = fs
          .readdirSync(updateDir)
          .filter((dir) => dir.startsWith('v'))
          .sort()
          .reverse();

        if (versions.length > 3) {
          for (const oldVersion of versions.slice(3)) {
            try {
              await rimraf(path.join(updateDir, oldVersion));
            } catch (error) {
              log.error(`Error cleaning up old version ${oldVersion}:`, error);
            }
          }
        }
        log.info('Cleaned up old versions');

        // Notify renderer that update is ready
        if (App.mainWindow) {
          log.info('Sending update-ready event to renderer');
          log.info('Update data being sent:', {
            version: updateInfo.version,
            reactBundlePath,
            electronCodePath,
          });
          App.mainWindow.webContents.send('update-ready', {
            version: updateInfo.version,
            reactBundlePath,
            electronCodePath,
          });
          log.info('update-ready event sent to renderer');

          // Directly trigger the update application
          log.info('Directly triggering update application...');
          try {
            log.info('Starting to apply update...');

            // Verify files exist before applying
            if (!fs.existsSync(reactBundlePath)) {
              throw new Error('React bundle not found before applying update');
            }

            // Extract and apply React bundle
            log.info('Applying React bundle update...');
            await this.extractAndApplyReactBundle(reactBundlePath);

            // Extract and apply Electron code if available
            if (electronCodePath && fs.existsSync(electronCodePath)) {
              log.info('Applying Electron code update...');
              await this.extractAndApplyElectronCode(electronCodePath);
            }

            log.info(
              'Update applied successfully, preparing to restart app...'
            );
            app.relaunch();
            app.exit(0);
          } catch (error) {
            if (error.message === 'Update will be applied on next app launch') {
              log.info('Update scheduled for next launch');
            } else {
              log.error('Error applying update:', error);
              dialog.showErrorBox(
                'Update Error',
                `An error occurred while applying the update: ${error.message}`
              );
            }
          }
        } else {
          log.error('Main window not found, cannot send update-ready event');
        }

        this.updateInProgress = false;
        log.info('Update process completed successfully');

        // Initialize update events after update process completes
        log.info('Initializing update events after update process...');
        this.initUpdateEvents();
      } catch (error) {
        log.error('Error during update:', error);
        throw error;
      }
    } catch (error) {
      log.error('Error during update:', error);
      dialog.showErrorBox(
        'Update Error',
        `An error occurred while downloading the update: ${error.message}`
      );
      this.updateInProgress = false;
    }
  }

  private static async downloadFile(
    url: string,
    destination: string
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      const response = axios({
        method: 'GET',
        url: url,
        responseType: 'stream',
      });

      const writer = fs.createWriteStream(destination, { flags: 'w' });

      response
        .then((res) => {
          res.data.pipe(writer);

          writer.on('finish', () => {
            writer.close();
            resolve();
          });

          writer.on('error', (err) => {
            writer.close();
            reject(err);
          });
        })
        .catch(reject);
    });
  }

  private static async calculateFileHash(
    filePath: string,
    algorithm: string = 'sha256'
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      const hash = createHash(algorithm);
      const stream = fs.createReadStream(filePath);

      stream.on('data', (data) => hash.update(data));
      stream.on('end', () => {
        const hashValue = hash.digest('hex');
        log.info(`Calculated ${algorithm} hash for ${filePath}:`, hashValue);
        resolve(hashValue);
      });
      stream.on('error', reject);
    });
  }

  static initUpdateEvents() {
    try {
      log.info('Initializing update events...');

      // Remove existing handlers first
      log.info('Removing existing handlers...');
      ipcMain.removeHandler('check-for-updates');
      ipcMain.removeAllListeners('apply-update');
      log.info('Existing handlers removed');

      // Handle update ready event from renderer
      log.info('Setting up apply-update event handler...');
      ipcMain.on(
        'apply-update',
        async (event, { reactBundlePath, electronCodePath }) => {
          log.info('Received apply-update event from renderer with paths:', {
            reactBundlePath,
            electronCodePath,
          });
          try {
            log.info('Starting to apply update...');

            // Extract and apply React bundle
            log.info('Applying React bundle update...');
            await this.extractAndApplyReactBundle(reactBundlePath);

            // Extract and apply Electron code if available
            if (electronCodePath) {
              log.info('Applying Electron code update...');
              await this.extractAndApplyElectronCode(electronCodePath);
            }

            log.info(
              'Update applied successfully, preparing to restart app...'
            );
            app.relaunch();
            app.exit(0);
          } catch (error) {
            log.error('Error applying update:', error);
            dialog.showErrorBox(
              'Update Error',
              `An error occurred while applying the update: ${error.message}`
            );
          }
        }
      );
      log.info('apply-update event handler set up');

      // Handle update check request from renderer
      log.info('Setting up check-for-updates handler...');
      ipcMain.handle('check-for-updates', async () => {
        log.info('Received check-for-updates request from renderer');
        if (!this.updateInProgress) {
          await this.checkForUpdates();
        }
      });
      log.info('check-for-updates handler set up');

      log.info('Update events initialized successfully');
    } catch (error) {
      log.error('Error in initUpdateEvents:', error);
    }
  }

  private static async extractAndApplyReactBundle(bundlePath: string) {
    try {
      log.info('Starting React bundle extraction from:', bundlePath);

      // Create a persistent directory for the update
      const appPath = app.getPath('userData');
      const updateDir = path.join(appPath, 'app-updates');
      if (!fs.existsSync(updateDir)) {
        fs.mkdirSync(updateDir, { recursive: true });
      }

      // Create a versioned directory for this update
      const versionedDir = path.join(updateDir, `v${Date.now()}`);
      if (fs.existsSync(versionedDir)) {
        await rimraf(versionedDir);
      }
      fs.mkdirSync(versionedDir, { recursive: true });

      // Extract the bundle to the versioned directory
      await extract(bundlePath, { dir: versionedDir });
      log.info('Extracted React bundle to:', versionedDir);

      // Get the resources path instead of app.asar path
      const resourcesPath = process.resourcesPath;
      log.info('Resources path:', resourcesPath);

      // Helper function to ensure directory exists
      const ensureDirectoryExists = (dirPath: string) => {
        if (fs.existsSync(dirPath)) {
          const stats = fs.statSync(dirPath);
          if (!stats.isDirectory()) {
            // If it's a file, remove it
            fs.unlinkSync(dirPath);
            fs.mkdirSync(dirPath, { recursive: true });
          }
        } else {
          fs.mkdirSync(dirPath, { recursive: true });
        }
      };

      // Create the target directory structure in resources
      const targetDir = path.join(resourcesPath, 'app');
      ensureDirectoryExists(targetDir);

      // Create the dist directory path
      const distDir = path.join(targetDir, 'dist');
      ensureDirectoryExists(distDir);

      // Create the apps directory path
      const appsDir = path.join(distDir, 'apps');
      ensureDirectoryExists(appsDir);

      // Create the renderer app directory path
      const targetDistDir = path.join(appsDir, rendererAppName);
      ensureDirectoryExists(targetDistDir);
      log.info('Target dist directory:', targetDistDir);

      // Create backup of current files
      const backupDir = path.join(appPath, 'backup', `react-${Date.now()}`);
      if (fs.existsSync(targetDistDir)) {
        ensureDirectoryExists(backupDir);
        fs.cpSync(targetDistDir, backupDir, { recursive: true });
        log.info('Created backup at:', backupDir);
      }

      // Copy new files to target directory
      const extractedFiles = fs.readdirSync(versionedDir);
      for (const file of extractedFiles) {
        const sourcePath = path.join(versionedDir, file);
        const targetPath = path.join(targetDistDir, file);

        // Check if source is a directory
        const isDirectory = fs.statSync(sourcePath).isDirectory();

        if (fs.existsSync(targetPath)) {
          if (isDirectory) {
            await rimraf(targetPath);
          } else {
            fs.unlinkSync(targetPath);
          }
        }

        if (isDirectory) {
          fs.cpSync(sourcePath, targetPath, { recursive: true });
        } else {
          fs.copyFileSync(sourcePath, targetPath);
        }
      }
      log.info('Copied new files to target directory');

      // Clean up
      await rimraf(versionedDir);
      log.info('Cleaned up temporary files');

      // Store update info for next launch
      const updateInfo = {
        timestamp: Date.now(),
        version: app.getVersion(),
        backupDir,
        targetDir: targetDistDir,
        resourcesPath,
      };

      const updateInfoPath = path.join(appPath, 'pending-update.json');
      fs.writeFileSync(updateInfoPath, JSON.stringify(updateInfo));
      log.info('Stored update information');

      return true;
    } catch (error) {
      log.error('Error applying React bundle update:', error);
      throw error;
    }
  }

  private static async extractAndApplyElectronCode(codePath: string) {
    try {
      log.info('Starting Electron code extraction from:', codePath);

      // Create a temporary directory for extraction
      const tempDir = path.join(app.getPath('temp'), 'zosync-electron-update');
      if (fs.existsSync(tempDir)) {
        await rimraf(tempDir);
      }
      fs.mkdirSync(tempDir, { recursive: true });

      // Extract the new Electron code
      await extract(codePath, { dir: tempDir });
      log.info('Extracted Electron code to:', tempDir);

      // Get the app's executable directory
      const appPath = app.getPath('exe');
      const appDir = path.dirname(appPath);

      // Backup the current Electron files
      const backupDir = path.join(app.getPath('userData'), 'backup');
      if (!fs.existsSync(backupDir)) {
        fs.mkdirSync(backupDir, { recursive: true });
      }

      const backupPath = path.join(backupDir, `electron-backup-${Date.now()}`);
      fs.mkdirSync(backupPath);

      // Backup and replace each file in the app directory
      const filesToUpdate = fs.readdirSync(tempDir);
      for (const file of filesToUpdate) {
        const sourcePath = path.join(tempDir, file);
        const targetPath = path.join(appDir, file);
        const backupFilePath = path.join(backupPath, file);

        if (fs.existsSync(targetPath)) {
          // Backup existing file
          fs.copyFileSync(targetPath, backupFilePath);
          // Replace with new file
          fs.copyFileSync(sourcePath, targetPath);
        }
      }

      // Clean up temporary directory
      await rimraf(tempDir);

      log.info('Electron code update completed successfully');
    } catch (error) {
      log.error('Error applying Electron code update:', error);
      throw error;
    }
  }

  private static async applyUpdate(newBundlePath: string) {
    try {
      // Get the resources path and main app path
      const resourcesPath = process.resourcesPath;
      const appPath = path.join(resourcesPath, 'app');
      const mainAppPath = path.dirname(app.getPath('exe')); // Get main app directory

      // Get the new version from latest.yml
      const response = await axios.get(
        'https://zono-digital-zosync.s3.ap-south-1.amazonaws.com/auto-update/latest.yml'
      );
      const updateInfo: UpdateInfo = response.data;
      log.info('New version from latest.yml:', updateInfo.version);

      // Update version in the app's main package.json (where app.getVersion() reads from)
      const appPackageJsonPath = path.join(
        mainAppPath,
        'app.asar',
        'package.json'
      );
      log.info('App package.json path:', appPackageJsonPath);
      if (fs.existsSync(appPackageJsonPath)) {
        const appPackageJson = JSON.parse(
          fs.readFileSync(appPackageJsonPath, 'utf8')
        );
        appPackageJson.version = updateInfo.version;
        fs.writeFileSync(
          appPackageJsonPath,
          JSON.stringify(appPackageJson, null, 2)
        );
        log.info(`Updated app package.json version to ${updateInfo.version}`);
      } else {
        log.warn('App package.json not found at:', appPackageJsonPath);
      }

      // Store the new version in app's user data
      const versionInfoPath = path.join(
        app.getPath('userData'),
        'version-info.json'
      );
      fs.writeFileSync(
        versionInfoPath,
        JSON.stringify(
          {
            version: updateInfo.version,
            updatedAt: new Date().toISOString(),
          },
          null,
          2
        )
      );
      log.info(`Stored new version info: ${updateInfo.version}`);

      // Create a backup directory if it doesn't exist
      const backupDir = path.join(app.getPath('userData'), 'backup');
      if (!fs.existsSync(backupDir)) {
        fs.mkdirSync(backupDir, { recursive: true });
      }

      // Create a backup of the current app directory
      const backupPath = path.join(backupDir, `app-backup-${Date.now()}`);
      if (fs.existsSync(appPath)) {
        fs.cpSync(appPath, backupPath, { recursive: true });
        log.info('Created backup of current app directory');
      }

      // Create a temporary directory for the update
      const tempDir = path.join(app.getPath('temp'), 'zosync-update');
      if (fs.existsSync(tempDir)) {
        await rimraf(tempDir);
      }
      fs.mkdirSync(tempDir, { recursive: true });

      try {
        // Copy the new bundle to the temporary directory
        fs.cpSync(newBundlePath, tempDir, { recursive: true });
        log.info('Copied new bundle to temporary location');

        // Remove the old app directory
        if (fs.existsSync(appPath)) {
          await rimraf(appPath);
        }

        // Create the new app directory
        fs.mkdirSync(appPath, { recursive: true });

        // Move the new files to the app directory
        const files = fs.readdirSync(tempDir);
        for (const file of files) {
          const sourcePath = path.join(tempDir, file);
          const targetPath = path.join(appPath, file);
          fs.renameSync(sourcePath, targetPath);
        }

        log.info('Update applied successfully');
        return true;
      } catch (error) {
        log.error('Error during update:', error);
        // Restore from backup if available
        if (fs.existsSync(backupPath)) {
          await rimraf(appPath);
          fs.cpSync(backupPath, appPath, { recursive: true });
          log.info('Restored from backup after error');
        }
        throw error;
      } finally {
        // Clean up temporary directory
        await rimraf(tempDir);
      }
    } catch (error) {
      log.error('Error applying update:', error);
      throw error;
    }
  }

  static async startUpdateProcess(): Promise<void> {
    try {
      // Initialize the auto update service
      await this.initAutoUpdateService();

      // Start periodic update checks
      await this.startPeriodicUpdateCheck();

      log.info('Update process initialized successfully');
    } catch (error) {
      log.error('Error starting update process:', error);
      throw error;
    }
  }
}
