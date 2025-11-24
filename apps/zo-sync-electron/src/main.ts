import * as path from 'path';
import { app, BrowserWindow, Tray, Menu, dialog, Notification } from 'electron';
import AutoLaunch from 'auto-launch';
import SquirrelEvents from './app/events/squirrel.events';
import ElectronEvents from './app/events/electron.events';
import UpdateEvents from './app/events/update.events';
import App from './app/app';

export default class Main {
  static tray: Tray | null = null;

  static initialize() {
    if (SquirrelEvents.handleEvents()) {
      app.quit();
    }

    const gotTheLock = app.requestSingleInstanceLock();
    if (!gotTheLock) {
      app.quit();
    } else {
      app.on('second-instance', () => {
        if (App.mainWindow) {
          App.mainWindow.show();
        }
      });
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
    console.log('Application initialized');

    App.application.on('ready', () => {
      // Setup tray after the app is ready
      Main.setupTray();

      App.mainWindow.on('close', (event) => {
        event.preventDefault();
        App.mainWindow.hide(); // Hide the window instead of closing
        console.log('App window hidden to tray.');
      });

      App.mainWindow.once('ready-to-show', () => {
        App.mainWindow.show();
        Main.bootstrapAppEvents(true);
      });

      App.application.on('activate', () => {
        if (App.mainWindow) {
          App.mainWindow.show();
          console.log('App window activated.');
        } else {
          App.main(app, BrowserWindow);
        }

        if (!Main.tray || Main.tray.isDestroyed()) {
          Main.setupTray();
        }
      });

      // App.application.on('window-all-closed', () => {
      //   // Prevent quitting the app
      // });
    });
  }

  static setupTray() {
    if (this.tray && !this.tray.isDestroyed()) return;

    const trayIconPath = path.join(__dirname, 'assets', 'favicon.ico');
    console.log('iconpath', trayIconPath);
    console.log('Setting up tray');

    this.tray = new Tray(trayIconPath);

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
          Main.confirmQuit();
        },
      },
    ]);

    this.tray.setToolTip('Zosync');
    this.tray.setContextMenu(contextMenu);

    this.tray.on('click', () => {
      if (App.mainWindow) {
        if (App.mainWindow.isVisible()) {
          App.mainWindow.hide();
        } else {
          App.mainWindow.show();
          UpdateEvents.checkForUpdateInBackground();
        }
      }
    });

    console.log('Tray setup complete');
  }

  static confirmQuit() {
    const options = {
      type: 'question' as const,
      buttons: ['Yes', 'No'],
      title: 'Confirm Quit',
      message: 'Are you sure you want to quit the app?',
    };

    dialog.showMessageBox(options).then((result) => {
      console.log('result', result);
      if (result.response === 0) {
        app.exit();
      }
    });
  }

  static runBackgroundOperations() {
    console.log('Background operations have started.');

    setInterval(
      () => {
        if (App.mainWindow && App.mainWindow.isVisible()) {
          console.log(
            'Periodic update check (every 5 minutes) - app is open...'
          );
          UpdateEvents.initAutoUpdateService(true);
        } else {
          console.log(
            'Periodic update check (every 5 minutes) - app is in tray...'
          );
          UpdateEvents.checkForUpdateInBackground();
        }
      },
      5 * 60 * 1000
    );

    const executeBackgroundTasks = async () => {
      while (true) {
        try {
          await Main.performBackgroundTask();
        } catch (error) {
          console.error('Error in background operations:', error);
        }
      }
    };

    executeBackgroundTasks().catch((error) => {
      console.error('Failed to start continuous background tasks:', error);
    });
  }

  static async performBackgroundTask() {
    await new Promise((resolve) => setTimeout(resolve, 5000));
  }

  static bootstrapAppEvents(afterWindowReady = false) {
    ElectronEvents.bootstrapElectronEvents();
    UpdateEvents.initUpdateEvents();
    UpdateEvents.initAutoUpdateService(afterWindowReady);
  }
}

// Handle setup events as quickly as possible
Main.initialize();
Main.runBackgroundOperations();
Main.setupAutoLaunch();
Main.bootstrapApp();
