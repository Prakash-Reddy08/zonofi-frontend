import { autoUpdater } from 'electron-updater';
import { app, dialog, BrowserWindow, ipcMain, Notification } from 'electron';
import { environment } from '../../environments/environment';
import log from 'electron-log';
import * as path from 'path';
import * as fs from 'fs';
import App from '../../app/app';
import * as semver from 'semver';

export default class UpdateEvents {
  private static progressWindow: BrowserWindow | null = null;
  private static updateDialog: BrowserWindow | null = null;
  private static isAutoDownloading: boolean = false;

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
        movable: false,
        show: false,
        modal: true,
        parent: mainWindow,
        skipTaskbar: false,
        webPreferences: {
          nodeIntegration: true,
          contextIsolation: false,
          preload: path.join(__dirname, '..', 'preload.js'),
        },
        icon: path.join(__dirname, '..', 'assets', 'icon.png'),
        title: 'Update Available',
      });

      this.updateDialog.loadFile(
        path.join(__dirname, 'assets', 'update-dialog.html')
      );

      // Handle minimize
      const minimizeHandler = () => {
        if (this.updateDialog) {
          this.updateDialog.minimize();
        }
        if (mainWindow) {
          mainWindow.minimize();
        }
      };

      // Handle close
      const closeHandler = () => {
        if (this.updateDialog) {
          this.updateDialog.destroy();
        }
        if (mainWindow) {
          mainWindow.destroy();
        }
        app.exit(0);
      };

      // Handle download
      const downloadHandler = () => {
        if (this.updateDialog) {
          this.updateDialog.close();
        }
        resolve(true);
      };

      // IPC listeners
      ipcMain.on('minimize-update-dialog', minimizeHandler);
      ipcMain.on('close-update-dialog', closeHandler);
      ipcMain.on('start-download', downloadHandler);

      // Restore syncing
      this.updateDialog.on('restore', () => {
        mainWindow?.restore();
      });

      mainWindow.on('restore', () => {
        this.updateDialog?.restore();
      });

      this.updateDialog.once('ready-to-show', () => {
        if (this.updateDialog) {
          // Center dialog relative to main window
          const bounds = mainWindow.getBounds();
          const dialogBounds = this.updateDialog.getBounds();
          this.updateDialog.setPosition(
            bounds.x + (bounds.width - dialogBounds.width) / 2,
            bounds.y + (bounds.height - dialogBounds.height) / 2
          );
          this.updateDialog.show();
        }
      });

      this.updateDialog.on('closed', () => {
        ipcMain.removeListener('minimize-update-dialog', minimizeHandler);
        ipcMain.removeListener('close-update-dialog', closeHandler);
        ipcMain.removeListener('start-download', downloadHandler);
        this.updateDialog = null;
      });
    });
  }

  private static showProgressDialog(percent: number): void {
    const mainWindow = App.mainWindow;
    if (!mainWindow) {
      log.error('Main window not found when trying to show progress dialog');
      return;
    }

    if (this.progressWindow) {
      this.progressWindow.webContents.send('update-progress', percent);
      return;
    }

    this.progressWindow = new BrowserWindow({
      width: 400,
      height: 200,
      frame: false,
      resizable: false,
      movable: false,
      modal: true,
      parent: mainWindow,
      skipTaskbar: false,
      webPreferences: {
        nodeIntegration: true,
        contextIsolation: false,
        preload: path.join(__dirname, '..', 'preload.js'),
      },
      icon: path.join(__dirname, '..', 'assets', 'icon.png'),
      title: 'ZoSync',
    });

    // Apply additional window restrictions AFTER creation
    this.progressWindow.setMinimizable(false);
    this.progressWindow.setMaximizable(false);
    this.progressWindow.setFullScreenable(false);

    this.progressWindow.loadFile(
      path.join(__dirname, 'assets', 'update-progress.html')
    );

    this.progressWindow.once('ready-to-show', () => {
      if (this.progressWindow && mainWindow) {
        const parentBounds = mainWindow.getBounds();
        const dialogBounds = this.progressWindow.getBounds();
        this.progressWindow.setPosition(
          parentBounds.x + (parentBounds.width - dialogBounds.width) / 2,
          parentBounds.y + (parentBounds.height - dialogBounds.height) / 2
        );
        this.progressWindow.show();
      }
    });

    this.progressWindow.webContents.on('did-finish-load', () => {
      this.progressWindow?.webContents.send('update-progress', percent);
    });

    this.progressWindow.on('closed', () => {
      this.progressWindow = null;
    });
  }

  private static closeProgressWindow(): void {
    if (this.progressWindow) {
      this.progressWindow.close();
      this.progressWindow = null;
    }
  }

  private static isMajorUpdate(
    currentVersion: string,
    newVersion: string
  ): boolean {
    return semver.major(newVersion) > semver.major(currentVersion);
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

      // Create directories if they don't exist
      if (!fs.existsSync(localUpdaterDir)) {
        fs.mkdirSync(localUpdaterDir, { recursive: true });
      }
      if (!fs.existsSync(localPendingCacheDir)) {
        fs.mkdirSync(localPendingCacheDir, { recursive: true });
      }

      // Clear existing files in pending directory
      if (fs.existsSync(localPendingCacheDir)) {
        const files = fs.readdirSync(localPendingCacheDir);
        for (const file of files) {
          const filePath = path.join(localPendingCacheDir, file);
          try {
            fs.unlinkSync(filePath);
          } catch (err) {
            log.error(`Error deleting file ${filePath}:`, err);
          }
        }
        log.info('Successfully cleared local pending update cache.');
      }
    } catch (error) {
      log.error('Failed to clear update cache:', error);
    }
  }

  static async initAutoUpdateService(triggerNow = false) {
    try {
      // Clear and prepare cache directories
      await this.clearPendingUpdateCacheIfPresent();

      autoUpdater.autoDownload = false;
      autoUpdater.autoInstallOnAppQuit = true;
      autoUpdater.allowDowngrade = false;
      autoUpdater.allowPrerelease = false;
      autoUpdater.logger = log;
      log.transports.file.level = 'debug';

      const currentVersion = app.getVersion();
      log.info('Current app version:', currentVersion);
      log.info('Update URL:', autoUpdater.getFeedURL());

      if (triggerNow) {
        log.info('Triggering update check immediately after app is shown');

        try {
          const updateCheckResult = await autoUpdater.checkForUpdates();

          if (updateCheckResult?.updateInfo) {
            const newVersion = updateCheckResult.updateInfo.version;
            log.info('Update check result:', updateCheckResult.updateInfo);

            if (semver.gt(newVersion, currentVersion)) {
              const isMajor = this.isMajorUpdate(currentVersion, newVersion);

              if (isMajor) {
                // Major update: show dialog and ask for user confirmation
                log.info('Major update detected, showing download dialog');
                const shouldDownload = await this.showUpdateDialog();

                if (shouldDownload) {
                  log.info('User chose to download update');
                  this.isAutoDownloading = false; // User-initiated, show progress
                  await this.clearPendingUpdateCacheIfPresent();
                  try {
                    await autoUpdater.downloadUpdate();
                  } catch (error) {
                    log.error('Error downloading update:', error);
                    log.info('Continuing with normal app operations');
                  }
                } else {
                  log.info('User cancelled update');
                  if (App.mainWindow && App.mainWindow.isVisible()) {
                    App.mainWindow.show();
                  }
                }
              } else {
                // Minor/Patch update: automatically download
                log.info('Minor/Patch update detected, auto-downloading');
                this.isAutoDownloading = true;
                await this.clearPendingUpdateCacheIfPresent();
                try {
                  await autoUpdater.downloadUpdate();
                } catch (error) {
                  log.error('Error downloading update:', error);
                  this.isAutoDownloading = false;
                  log.info('Continuing with normal app operations');
                }
              }
            } else {
              log.info(
                'No updates available (manual trigger) - version check failed'
              );
            }
          }
        } catch (error) {
          if (error.message?.includes('downgrade is disallowed')) {
            log.info('Downgrade detected and prevented');
            return;
          }
          log.error('Update check failed:', error);
          log.info('Continuing with normal app operations');
          return;
        }
      }
    } catch (error) {
      log.error('Error in initAutoUpdateService:', error);
      log.info('Continuing with normal app operations');
    }
  }

  static initUpdateEvents() {
    try {
      log.info('Initializing update events');

      autoUpdater.on('checking-for-update', () => {
        log.info('Checking for updates...');
      });

      autoUpdater.on('update-available', async (info) => {
        log.info('Update available:', info);
        const currentVersion = app.getVersion();

        try {
          // Only show update dialog if the new version is greater than current version
          if (semver.gt(info.version, currentVersion)) {
            const isMajor = this.isMajorUpdate(currentVersion, info.version);

            if (isMajor) {
              // Major update: show dialog and ask for user confirmation
              log.info('Major update detected');
              if (App.mainWindow && App.mainWindow.isVisible()) {
                const shouldDownload = await this.showUpdateDialog();

                if (shouldDownload) {
                  log.info('User chose to download update');
                  this.isAutoDownloading = false; // User-initiated, show progress
                  await this.clearPendingUpdateCacheIfPresent();
                  autoUpdater.downloadUpdate();
                } else {
                  log.info('User cancelled update');
                  if (App.mainWindow && App.mainWindow.isVisible()) {
                    App.mainWindow.show();
                  }
                }
              } else {
                log.info(
                  'Major update available but app is in tray, notification will be shown by background check'
                );
              }
            } else {
              // Minor/Patch update: automatically download
              log.info('Minor/Patch update detected, auto-downloading');
              this.isAutoDownloading = true;
              await this.clearPendingUpdateCacheIfPresent();
              autoUpdater.downloadUpdate();
            }
          } else {
            log.info(
              'Update version is not greater than current version, skipping update'
            );
          }
        } catch (error) {
          log.error('Error in update-available handler:', error);
          // Don't show error dialog here as it might be a downgrade
        }
      });

      autoUpdater.on('update-not-available', (info) => {
        log.info('No updates available:', info);
      });

      autoUpdater.on('download-progress', (progressObj) => {
        log.info(`Download progress: ${progressObj.percent}%`);
        // Only show progress dialog for user-initiated downloads (major updates)
        if (!this.isAutoDownloading) {
          this.showProgressDialog(progressObj.percent);
        }
      });

      autoUpdater.on('update-downloaded', async (info) => {
        log.info('Update downloaded:', info);
        this.closeProgressWindow();
        this.isAutoDownloading = false;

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
          log.info('Continuing with normal app operations');

          // Don't show main window if app was in tray - let it stay hidden
          // Only show if the app was already visible
          if (App.mainWindow && App.mainWindow.isVisible()) {
            App.mainWindow.show();
          }
        }
      });

      autoUpdater.on('error', (err) => {
        log.error('Error in auto-updater:', err);
        this.closeProgressWindow();
        this.isAutoDownloading = false;

        log.info('Continuing with normal app operations');

        // Don't show main window if app was in tray - let it stay hidden
        // Only show if the app was already visible
        if (App.mainWindow && App.mainWindow.isVisible()) {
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

  static async checkForUpdateInBackground() {
    try {
      log.info('Checking for updates in background (app in tray)');

      const currentVersion = app.getVersion();
      const updateCheckResult = await autoUpdater.checkForUpdates();

      if (updateCheckResult?.updateInfo) {
        const newVersion = updateCheckResult.updateInfo.version;

        if (semver.gt(newVersion, currentVersion)) {
          const isMajor = this.isMajorUpdate(currentVersion, newVersion);

          if (isMajor) {
            // Major update: show notification
            log.info(
              'Major update available in background, showing notification'
            );
            if (Notification.isSupported()) {
              const notification = new Notification({
                title: 'ZoSync',
                body: 'A new version is available for ZoSync.',
                icon: path.join(__dirname, '..', 'assets', 'icon.png'),
                silent: false,
              });
              notification.show();
            }
          } else {
            // Minor/Patch update: automatically download
            log.info(
              'Minor/Patch update detected in background, auto-downloading'
            );
            this.isAutoDownloading = true;
            await this.clearPendingUpdateCacheIfPresent();
            autoUpdater.downloadUpdate();
          }
        }
      }
    } catch (error) {
      if (error.message?.includes('downgrade is disallowed')) {
        log.info('Downgrade detected and prevented in background check');
        return;
      }
      log.error('Background update check failed:', error);
    }
  }
}
