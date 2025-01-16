import SquirrelEvents from './app/events/squirrel.events';
import ElectronEvents from './app/events/electron.events';
import UpdateEvents from './app/events/update.events';
import { app, BrowserWindow, Tray, Menu } from 'electron';
import App from './app/app';
import AutoLaunch from 'auto-launch';

let tray: Tray;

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

  static createTray() {
    tray = new Tray('../assets/favicon.png'); 
    const contextMenu = Menu.buildFromTemplate([
      {
        label: 'Show App',
        click: () => {
          if (App.mainWindow) {
            App.mainWindow.show();
          }
        },
      },
      {
        label: 'Quit',
        click: () => {
          app.quit();
        },
      },
    ]);

    tray.setToolTip('Zosync App');
    tray.setContextMenu(contextMenu);

    tray.on('click', () => {
      if (App.mainWindow) {
        App.mainWindow.show();
      }
    });
  }

  static bootstrapApp() {
    App.main(app, BrowserWindow);

    App.application.on('ready', () => {
      this.createTray();

      // Prevent quitting on non-macOS platforms when all windows are closed
      App.application.on('window-all-closed', () => {
        if (process.platform !== 'darwin') {
          // Do nothing and keep the app running in the background
        }
      });

      App.application.on('activate', () => {
        if (!App.mainWindow) {
          App.main(app, BrowserWindow); // Recreate the main window if necessary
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
