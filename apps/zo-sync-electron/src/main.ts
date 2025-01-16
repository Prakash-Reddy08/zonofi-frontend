import * as path from 'path';
import SquirrelEvents from './app/events/squirrel.events';
import ElectronEvents from './app/events/electron.events';
import UpdateEvents from './app/events/update.events';
import { app, BrowserWindow } from 'electron';
import App from './app/app';
import AutoLaunch from 'auto-launch';

export default class Main {
  static initialize() {
    if (SquirrelEvents.handleEvents()) {
      // Squirrel event handled (except first run event) and app will exit in 1000ms
      app.quit();
    }
  }

  static setupAutoLaunch() {
    const zosyncAutoLauncher = new AutoLaunch({
      name: 'Zosync',
      path: app.getPath('exe'),
    });

    zosyncAutoLauncher.isEnabled().then((isEnabled) => {
      if (!isEnabled) {
        zosyncAutoLauncher.enable().catch((error) => {
          console.error('Failed to enable auto-launch:', error);
        });
      }
    });
  }

  static bootstrapApp() {
    App.main(app, BrowserWindow);

    App.application.on('ready', () => {
      App.application.on('window-all-closed', () => {
        if (process.platform !== 'darwin') {
          // Do nothing and keep the app running in the background
        }
      });

      App.application.on('activate', () => {
        if (!App.mainWindow) {
          App.main(app, BrowserWindow);
        } else {
          App.mainWindow.show();
        }
      });
    });
  }

  static bootstrapAppEvents() {
    ElectronEvents.bootstrapElectronEvents();

    // Initialize auto updater service
    if (!App.isDevelopmentMode()) {
      // UpdateEvents.initAutoUpdateService();
    }
  }
}

// Handle setup events as quickly as possible
Main.initialize();

// Enable auto-launch
Main.setupAutoLaunch();

// Bootstrap the app
Main.bootstrapApp();
Main.bootstrapAppEvents();
