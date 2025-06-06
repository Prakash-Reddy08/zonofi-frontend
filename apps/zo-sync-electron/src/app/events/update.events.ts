import { autoUpdater } from 'electron-updater';
import { app, dialog, BrowserWindow, ipcMain } from 'electron';
import { environment } from '../../environments/environment';
import log from 'electron-log';
import * as path from 'path';
import * as fs from 'fs';
import App from '../../app/app';

export default class UpdateEvents {
  private static progressWindow: BrowserWindow | null = null;
  private static updateDialog: BrowserWindow | null = null;

  static setMainWindow(window: BrowserWindow) {
    log.info('Setting main window in UpdateEvents');
    App.mainWindow = window;
    log.info(
      'Main window set:',
      App.mainWindow ? 'Window exists' : 'Window is null'
    );
  }

  private static showUpdateDialog(): Promise<boolean> {
    return new Promise((resolve) => {
      // Get main window from App instance
      const mainWindow = App.mainWindow;
      if (!mainWindow) {
        log.error('Main window not found when trying to show update dialog');
        resolve(false);
        return;
      }

      this.updateDialog = new BrowserWindow({
        width: 400,
        height: 200,
        frame: false,
        resizable: false,
        show: false,
        webPreferences: {
          nodeIntegration: true,
          contextIsolation: false,
        },
        icon: path.join(__dirname, '..', 'assets', 'icon.png'),
        title: 'Update Available',
      });

      this.updateDialog.loadFile(
        path.join(__dirname, 'assets', 'update-dialog.html')
      );

      // Handle minimize button
      const minimizeHandler = () => {
        // Minimize both windows
        if (this.updateDialog) {
          this.updateDialog.minimize();
        }
        if (mainWindow) {
          mainWindow.minimize();
        }
      };

      // Handle close button
      const closeHandler = () => {
        // Destroy both windows
        if (this.updateDialog) {
          this.updateDialog.destroy();
        }
        if (mainWindow) {
          mainWindow.destroy();
        }
        // Quit the app completely
        app.exit(0);
      };

      // Handle download button
      const downloadHandler = () => {
        if (this.updateDialog) {
          this.updateDialog.close();
        }
        resolve(true);
      };

      // Set up IPC listeners
      ipcMain.on('minimize-update-dialog', minimizeHandler);
      ipcMain.on('close-update-dialog', closeHandler);
      ipcMain.on('start-download', downloadHandler);

      // Make dialog stay on top
      this.updateDialog.setAlwaysOnTop(true);

      // Handle window restore events
      this.updateDialog.on('restore', () => {
        if (mainWindow) {
          mainWindow.restore();
          // Ensure dialog stays on top after restore
          this.updateDialog?.setAlwaysOnTop(true);
        }
      });

      mainWindow.on('restore', () => {
        if (this.updateDialog) {
          this.updateDialog.restore();
          // Ensure dialog stays on top after restore
          this.updateDialog.setAlwaysOnTop(true);
        }
      });

      // Prevent closing when clicking outside
      this.updateDialog.on('blur', (event) => {
        event.preventDefault();
        if (this.updateDialog) {
          this.updateDialog.focus();
        }
      });

      this.updateDialog.once('ready-to-show', () => {
        if (this.updateDialog) {
          this.updateDialog.show();
          // Center the dialog relative to the main window
          const bounds = mainWindow.getBounds();
          const dialogBounds = this.updateDialog.getBounds();
          this.updateDialog.setPosition(
            bounds.x + (bounds.width - dialogBounds.width) / 2,
            bounds.y + (bounds.height - dialogBounds.height) / 2
          );
        }
      });

      this.updateDialog.on('closed', () => {
        // Clean up IPC listeners when dialog is closed
        ipcMain.removeListener('minimize-update-dialog', minimizeHandler);
        ipcMain.removeListener('close-update-dialog', closeHandler);
        ipcMain.removeListener('start-download', downloadHandler);
        this.updateDialog = null;
      });
    });
  }

  private static showProgressDialog(percent: number): void {
    if (this.progressWindow) {
      this.progressWindow.webContents.send('update-progress', percent);
      return;
    }

    this.progressWindow = new BrowserWindow({
      width: 400,
      height: 200,
      frame: false,
      resizable: false,
      show: false,
      skipTaskbar: true,
      webPreferences: {
        nodeIntegration: true,
        contextIsolation: false,
      },
      icon: path.join(__dirname, '..', 'assets', 'icon.png'),
      title: 'ZoSync',
    });

    this.progressWindow.loadFile(
      path.join(__dirname, 'assets', 'update-progress.html')
    );

    this.progressWindow.once('ready-to-show', () => {
      if (this.progressWindow) {
        this.progressWindow.show();
      }
    });
  }

  private static closeProgressWindow(): void {
    if (this.progressWindow) {
      this.progressWindow.close();
      this.progressWindow = null;
    }
  }

  static async clearPendingUpdateCacheIfPresent() {
    try {
      const appDataLocalPath = path.join(app.getPath('appData'), '..', 'Local');

      const localUpdaterDir = path.join(appDataLocalPath, 'zonofi-updater');
      const localPendingCacheDir = path.join(localUpdaterDir, 'pending');

      log.info('Attempting to clear AppData\\Local cache directories...');
      log.info(
        'Calculated local pending cache directory:',
        localPendingCacheDir
      );

      if (fs.existsSync(localPendingCacheDir)) {
        log.info(
          'Clearing local pending update cache at:',
          localPendingCacheDir
        );
        await fs.promises.rm(localPendingCacheDir, {
          recursive: true,
          force: true,
        });
        log.info('Successfully cleared local pending update cache.');
      } else {
        log.info(
          'Local pending update cache directory does not exist:',
          localPendingCacheDir
        );
      }

      if (fs.existsSync(localUpdaterDir)) {
        log.info('Clearing main local update cache at:', localUpdaterDir);
        await fs.promises.rm(localUpdaterDir, { recursive: true, force: true });
        log.info('Successfully cleared main local update cache.');
      } else {
        log.info(
          'Main local update cache directory does not exist:',
          localUpdaterDir
        );
      }
    } catch (error) {
      log.error('Failed to clear update cache:', error);
    }
  }

  static async initAutoUpdateService() {
    try {
      // Configure auto updater
      autoUpdater.autoDownload = false; // We'll handle download manually
      autoUpdater.autoInstallOnAppQuit = true;
      autoUpdater.allowDowngrade = true;
      autoUpdater.allowPrerelease = false;
      autoUpdater.forceDevUpdateConfig = true; // Force update in development
      autoUpdater.logger = log;
      log.transports.file.level = 'debug';

      // Log current version and update URL
      const currentVersion = app.getVersion();
      log.info('Current app version:', currentVersion);
      log.info('Update URL:', autoUpdater.getFeedURL());

      // Check for updates when the app starts
      log.info('Starting update check...');
      try {
        await autoUpdater.checkForUpdates().catch((err) => {
          log.error('Error checking for updates:', err);
          dialog.showErrorBox(
            'Update Error',
            `Failed to check for updates: ${err.message}`
          );
        });
      } catch (error) {
        log.error('Error in checkForUpdates:', error);
      }
    } catch (error) {
      log.error('Error in initAutoUpdateService:', error);
    }
  }

  private static showSuccessDialog(): Promise<void> {
    return new Promise((resolve) => {
      const successWindow = new BrowserWindow({
        width: 400,
        height: 200,
        frame: false,
        resizable: false,
        show: false,
        webPreferences: {
          nodeIntegration: true,
          contextIsolation: false,
        },
        icon: path.join(__dirname, '..', 'assets', 'icon.png'),
        title: 'Update Success',
      });

      successWindow.loadFile(
        path.join(__dirname, 'assets', 'update-success.html')
      );

      successWindow.once('ready-to-show', () => {
        successWindow.show();
        // Center the window
        successWindow.center();
      });

      // Don't close the window automatically
      // It will be closed when the app restarts
      resolve();
    });
  }

  static initUpdateEvents() {
    try {
      log.info('Initializing update events');

      autoUpdater.on('checking-for-update', () => {
        log.info('Checking for updates...');
      });

      autoUpdater.on('update-available', async (info) => {
        log.info('Update available:', info);

        // Add a delay to ensure app is fully loaded
        await new Promise((resolve) => setTimeout(resolve, 5000));

        const shouldDownload = await this.showUpdateDialog();

        if (shouldDownload) {
          log.info('User chose to download update');
          await this.clearPendingUpdateCacheIfPresent();
          // Clear any pending update cache before starting download
          autoUpdater.downloadUpdate();
        } else {
          log.info('User cancelled update');
          // Show main window if update was cancelled
          if (App.mainWindow) {
            App.mainWindow.show();
          }
        }
      });

      autoUpdater.on('update-not-available', (info) => {
        log.info('No updates available:', info);
      });

      autoUpdater.on('download-progress', (progressObj) => {
        log.info(`Download progress: ${progressObj.percent}%`);
        this.showProgressDialog(progressObj.percent);
      });

      autoUpdater.on('update-downloaded', async (info) => {
        log.info('Update downloaded:', info);
        this.closeProgressWindow();

        // Add a small delay before installation
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Close all windows before installation
        if (this.updateDialog) {
          this.updateDialog.destroy();
        }
        if (this.progressWindow) {
          this.progressWindow.destroy();
        }

        // Don't destroy main window, just hide it
        if (App.mainWindow) {
          App.mainWindow.hide();
        }

        // Create and show success dialog
        const successWindow = new BrowserWindow({
          width: 400,
          height: 200,
          frame: false,
          resizable: false,
          show: false,
          webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
          },
          icon: path.join(__dirname, '..', 'assets', 'icon.png'),
          title: 'Update Success',
        });

        // Wait for the window to be ready
        await new Promise<void>((resolve) => {
          successWindow.loadFile(
            path.join(__dirname, 'assets', 'update-success.html')
          );

          successWindow.once('ready-to-show', () => {
            successWindow.show();
            successWindow.center();
            // Add a small delay to ensure the window is visible
            setTimeout(resolve, 500);
          });
        });

        // Automatically quit and install
        log.info('Installing update...');
        try {
          // Use quitAndInstall with silent=true and force=true
          autoUpdater.quitAndInstall(true, true);
        } catch (error) {
          log.error('Error during installation:', error);
          dialog.showErrorBox(
            'Installation Error',
            'Failed to install update. Please try running the installer again.'
          );
          app.exit(1);
        }
      });

      autoUpdater.on('error', (err) => {
        log.error('Error in auto-updater:', err);
        this.closeProgressWindow();
        dialog.showErrorBox(
          'Update Error',
          `An error occurred while checking for updates: ${err.message}`
        );
        // Show main window if update fails
        if (App.mainWindow) {
          App.mainWindow.show();
        }
      });
    } catch (error) {
      log.error('Error in initUpdateEvents:', error);
    }
  }

  static getUpdateFlagPath() {
    return path.join(app.getPath('userData'), 'update-installed.json');
  }
}
