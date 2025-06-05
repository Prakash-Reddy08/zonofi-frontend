import { autoUpdater } from 'electron-updater';
import { app, dialog } from 'electron';
import { environment } from '../../environments/environment';
import log from 'electron-log';
import * as path from 'path';
import * as fs from 'fs';

export default class UpdateEvents {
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
      console.log('inside the autoUpdate');

      // Clear update cache if exists and wait for it to complete
      await this.clearPendingUpdateCacheIfPresent();

      // Configure auto updater
      autoUpdater.autoDownload = false;
      autoUpdater.autoInstallOnAppQuit = true;
      autoUpdater.allowDowngrade = true;
      autoUpdater.allowPrerelease = false;

      // Set logging to true for debugging
      autoUpdater.logger = log;
      log.transports.file.level = 'debug';

      // Log current version and update URL
      const currentVersion = app.getVersion();
      console.log('currentVersion', currentVersion);
      log.info('Current app version:', currentVersion);
      log.info('Update URL:', autoUpdater.getFeedURL());

      // Check for updates when the app starts
      log.info('Starting update check...');
      try {
        log.info('Starting update check...');
        console.log('checking for updates');
        const feedURL = autoUpdater.getFeedURL();
        console.log('feedURL', feedURL);
        log.info('Checking updates from:', feedURL);
        console.log('checking updates from:', feedURL);

        await autoUpdater.checkForUpdates().catch((err) => {
          console.log('inside the update check error');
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

  static initUpdateEvents() {
    console.log('');
    try {
      autoUpdater.on('checking-for-update', () => {
        log.info('Checking for updates...');
      });
      console.log('Inside the dialog');

      autoUpdater.on('update-available', (info) => {
        log.info('Update available:', info);
        dialog
          .showMessageBox({
            type: 'info',
            title: 'Update Available',
            message: 'A new version of ZoSync is available.',
            detail: `Version ${info.version} is ready to download. Would you like to download it now?`,
            buttons: ['Download', 'Later'],
            defaultId: 0,
            cancelId: 1,
          })
          .then((result) => {
            if (result.response === 0) {
              log.info('User chose to download update');
              autoUpdater.downloadUpdate();
            } else {
              log.info('User chose to download later');
            }
          });
      });

      autoUpdater.on('update-not-available', (info) => {
        log.info('No updates available:', info);
        console.log('No updates available:');
      });

      autoUpdater.on('download-progress', (progressObj) => {
        log.info(`Download progress: ${progressObj.percent}%`);
        console.log('Download in progress:');
      });

      autoUpdater.on('update-downloaded', (info) => {
        log.info('Update downloaded:', info);
        dialog
          .showMessageBox({
            type: 'info',
            title: 'Update Ready',
            message:
              'A new version has been downloaded. Click Restart to install the update.',
            detail: `New version: ${info.version}`,
            buttons: ['Restart'],
            defaultId: 0,
            cancelId: 0,
          })
          .then(() => {
            log.info('User clicked Restart to install update');
            autoUpdater.quitAndInstall(true, true);
          });
      });

      autoUpdater.on('error', (err) => {
        log.error('Error in auto-updater:', err);
        dialog.showErrorBox(
          'Update Error',
          `An error occurred while checking for updates: ${err.message}`
        );
      });
    } catch (error) {
      log.error('Error in initUpdateEvents:', error);
    }
  }

  static getUpdateFlagPath() {
    return path.join(app.getPath('userData'), 'update-installed.json');
  }
}
